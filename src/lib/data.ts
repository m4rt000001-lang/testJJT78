// Data access layer: every page reads/writes club content through these hooks only.
// To move to Supabase, re-implement these functions (same signatures) with supabase-js.
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiDelete, apiGet, apiPost, apiPut } from "./api";
import type { AdminUser, ClubEvent, Message, MessageIn, Resource, ResourceMap } from "./types";

export function useList<R extends Resource>(resource: R) {
  return useQuery({ queryKey: [resource], queryFn: () => apiGet<ResourceMap[R][]>(`/${resource}`) });
}

export function useUpcomingEvents() {
  return useQuery({ queryKey: ["events", "upcoming"], queryFn: () => apiGet<ClubEvent[]>("/events/upcoming") });
}

type Input<R extends Resource> = Omit<ResourceMap[R], "id">;

export function useSave<R extends Resource>(resource: R) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id?: string; data: Input<R> }) =>
      id ? apiPut<ResourceMap[R]>(`/${resource}/${id}`, data) : apiPost<ResourceMap[R]>(`/${resource}`, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: [resource] }),
  });
}

export function useRemove(resource: Resource | "messages") {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => apiDelete<{ ok: boolean }>(`/${resource}/${id}`),
    onSuccess: () => qc.invalidateQueries({ queryKey: [resource] }),
  });
}

export function useMessages(enabled: boolean) {
  return useQuery({ queryKey: ["messages"], queryFn: () => apiGet<Message[]>("/messages"), enabled });
}

// Logged copy of a form submission (the real dispatch is WhatsApp). Failures are silent.
export function logMessage(msg: MessageIn): void {
  apiPost<Message>("/messages", msg).catch(() => undefined);
}

export function useMe() {
  return useQuery({ queryKey: ["me"], queryFn: () => apiGet<AdminUser>("/auth/me"), retry: false });
}
