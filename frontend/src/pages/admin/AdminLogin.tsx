import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { ArrowLeft, Lock, LogIn } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Toaster } from "@/components/ui/sonner";
import { LogoBadge } from "@/components/Logo";
import { Seigaiha } from "@/components/Seigaiha";
import { apiPost, ApiError } from "@/lib/api";
import { useMe } from "@/lib/data";
import { beginSession } from "@/lib/session";
import { IMAGES } from "@/lib/site";
import type { AdminUser } from "@/lib/types";

export default function AdminLogin() {
  const navigate = useNavigate();
  const me = useMe();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const login = useMutation({
    mutationFn: () => apiPost<AdminUser>("/auth/login", { email, password }),
    onSuccess: () => { beginSession(); navigate("/admin", { replace: true }); },
    onError: (e) => toast.error(e instanceof ApiError && e.status === 401 ? "Identifiants incorrects" : "Connexion impossible"),
  });


const BASE = "/api";

export class ApiError extends Error {
  status: number;
  body: unknown;

  constructor(status: number, body: unknown) {
    super(`API error: ${status}`);
    this.name = "ApiError";
    this.status = status;
    this.body = body;
  }
}

type JsonBody = unknown;

async function request<T>(
  method: string,
  path: string,
  body?: JsonBody
): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    method,
    credentials: "include",
    headers:
      body === undefined
        ? undefined
        : {
            "Content-Type": "application/json",
          },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => null);
    throw new ApiError(res.status, errBody);
  }

  if (res.status === 204) {
    return undefined as T;
  }

  return (await res.json()) as T;
}

export const apiGet = <T>(path: string) =>
  request<T>("GET", path);

export const apiPost = <T>(path: string, body?: JsonBody) =>
  request<T>("POST", path, body);

export const apiPut = <T>(path: string, body?: JsonBody) =>
  request<T>("PUT", path, body);

export const apiDelete = <T>(path: string) =>
  request<T>("DELETE", path);

