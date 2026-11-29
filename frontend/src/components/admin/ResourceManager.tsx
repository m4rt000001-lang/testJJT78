import { useState, type FormEvent, type ReactNode } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useList, useRemove, useSave } from "@/lib/data";
import type { Resource, ResourceMap } from "@/lib/types";

export interface Field {
  key: string;
  label: string;
  type: "text" | "textarea" | "date" | "time" | "number" | "select" | "list" | "image";
  options?: { value: string; label: string }[];
  required?: boolean;
}

export interface ResourceConfig<R extends Resource> {
  resource: R;
  title: string;
  singular: string;
  fields: Field[];
  columns: { label: string; render: (row: ResourceMap[R]) => ReactNode }[];
  defaults: Record<string, string>;
}

type FormState = Record<string, string>;

function toForm(row: Record<string, unknown>, fields: Field[]): FormState {
  const out: FormState = {};
  for (const f of fields) {
    const v = row[f.key];
    out[f.key] = Array.isArray(v) ? v.join("\n") : v === undefined || v === null ? "" : String(v);
  }
  return out;
}

function fromForm(form: FormState, fields: Field[]): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const f of fields) {
    const v = form[f.key] ?? "";
    out[f.key] = f.type === "number" ? Number(v) || 0 : f.type === "list" ? v.split("\n").map((s) => s.trim()).filter(Boolean) : v.trim();
  }
  return out;
}

export default function ResourceManager<R extends Resource>({ config }: { config: ResourceConfig<R> }) {
  const { resource, fields } = config;
  const { data, isLoading, isError } = useList(resource);
  const save = useSave(resource);
  const remove = useRemove(resource);
  const [editing, setEditing] = useState<{ id?: string; form: FormState } | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const rows = isError ? [] : data ?? [];

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    const missing = fields.find((f) => f.required && !editing.form[f.key]?.trim());
    if (missing) {
      toast.error(`Le champ « ${missing.label} » est obligatoire.`);
      return;
    }
    const payload = fromForm(editing.form, fields) as Omit<ResourceMap[R], "id">;
    save.mutate(
      { id: editing.id, data: payload },
      {
        onSuccess: () => { toast.success(editing.id ? "Modifications enregistrées" : `${config.singular} ajouté(e)`); setEditing(null); },
        onError: () => toast.error("Échec de l'enregistrement"),
      },
    );
  }

  function doDelete() {
    if (!confirmId) return;
    remove.mutate(confirmId, {
      onSuccess: () => { toast.success("Élément supprimé"); setConfirmId(null); },
      onError: () => toast.error("Échec de la suppression"),
    });
  }

  const setField = (k: string, v: string) => setEditing((p) => (p ? { ...p, form: { ...p.form, [k]: v } } : p));

  return (
    <div data-testid={`admin-panel-${resource}`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="display-title text-2xl text-ink">{config.title}</h2>
          <p className="text-sm text-steel" data-testid={`admin-${resource}-count`}>{rows.length} élément(s)</p>
        </div>
        <Button className="bg-bordeaux hover:bg-bordeaux-dark" onClick={() => setEditing({ form: { ...config.defaults } })} data-testid={`admin-${resource}-add-button`}>
          <Plus className="size-4" /> Ajouter
        </Button>
      </div>

      <div className="mt-5 overflow-hidden rounded-lg border border-black/10 bg-white">
        <Table>
          <TableHeader>
            <TableRow className="bg-paper">
              {config.columns.map((c) => <TableHead key={c.label} className="font-bold text-ink">{c.label}</TableHead>)}
              <TableHead className="w-28 text-right font-bold text-ink">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={config.columns.length + 1} className="h-24 animate-pulse text-steel">Chargement…</TableCell></TableRow>}
            {!isLoading && rows.length === 0 && (
              <TableRow><TableCell colSpan={config.columns.length + 1} className="h-24 text-center text-steel">Aucun élément.</TableCell></TableRow>
            )}
            {rows.map((row) => (
              <TableRow key={row.id} data-testid={`admin-${resource}-row-${row.id}`}>
                {config.columns.map((c) => <TableCell key={c.label} className="max-w-[320px] truncate">{c.render(row)}</TableCell>)}
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon-sm" aria-label="Modifier" data-testid={`admin-${resource}-edit-${row.id}`}
                    onClick={() => setEditing({ id: row.id, form: toForm(row as unknown as Record<string, unknown>, fields) })}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button variant="ghost" size="icon-sm" aria-label="Supprimer" className="text-destructive" data-testid={`admin-${resource}-delete-${row.id}`}
                    onClick={() => setConfirmId(row.id)}>
                    <Trash2 className="size-4" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl" data-testid={`admin-${resource}-dialog`}>
          <DialogHeader><DialogTitle>{editing?.id ? "Modifier" : "Ajouter"} — {config.singular}</DialogTitle></DialogHeader>
          {editing && (
            <form onSubmit={submit} className="space-y-4" id={`form-${resource}`}>
              {fields.map((f) => (
                <div key={f.key} className="space-y-1.5">
                  <Label htmlFor={`${resource}-${f.key}`}>{f.label}{f.required && " *"}</Label>
                  {f.type === "textarea" || f.type === "list" ? (
                    <Textarea id={`${resource}-${f.key}`} rows={f.type === "list" ? 4 : 3} value={editing.form[f.key] ?? ""}
                      placeholder={f.type === "list" ? "Une ligne par élément" : undefined}
                      onChange={(e) => setField(f.key, e.target.value)} data-testid={`admin-field-${f.key}`} />
                  ) : f.type === "select" ? (
                    <Select value={editing.form[f.key] ?? ""} onValueChange={(v) => setField(f.key, v)}>
                      <SelectTrigger className="w-full" data-testid={`admin-field-${f.key}`}>
                        <SelectValue>{(v) => f.options?.find((o) => o.value === v)?.label ?? "Choisir…"}</SelectValue>
                      </SelectTrigger>
                      <SelectContent>
                        {f.options?.map((o) => <SelectItem key={o.value} value={o.value} data-testid={`admin-field-${f.key}-option-${o.value}`}>{o.label}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  ) : (
                    <Input id={`${resource}-${f.key}`} type={f.type === "image" ? "url" : f.type} value={editing.form[f.key] ?? ""}
                      placeholder={f.type === "image" ? "https://… (URL de l'image)" : undefined}
                      onChange={(e) => setField(f.key, e.target.value)} data-testid={`admin-field-${f.key}`} />
                  )}
                  {f.type === "image" && editing.form[f.key] && (
                    <img src={editing.form[f.key]} alt="" className="mt-2 h-24 rounded object-cover" />
                  )}
                </div>
              ))}
            </form>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditing(null)} data-testid={`admin-${resource}-cancel`}>Annuler</Button>
            <Button type="submit" form={`form-${resource}`} disabled={save.isPending} className="bg-bordeaux hover:bg-bordeaux-dark" data-testid={`admin-${resource}-save`}>
              {save.isPending ? "Enregistrement…" : "Enregistrer"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!confirmId} onOpenChange={(o) => !o && setConfirmId(null)}>
        <DialogContent className="sm:max-w-sm" data-testid={`admin-${resource}-confirm-dialog`}>
          <DialogHeader><DialogTitle>Supprimer cet élément ?</DialogTitle></DialogHeader>
          <p className="text-sm text-steel">Cette action est définitive.</p>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmId(null)}>Annuler</Button>
            <Button variant="destructive" onClick={doDelete} disabled={remove.isPending} data-testid={`admin-${resource}-confirm-delete`}>Supprimer</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
