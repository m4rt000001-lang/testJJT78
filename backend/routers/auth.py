"""Demo admin auth: credentials from .env, session = signed JWT in an httpOnly cookie.
Swap point for Supabase Auth later: only `require_admin` and these three routes change."""

import hmac
import os
from datetime import datetime, timedelta, timezone

import jwt
from fastapi import APIRouter, HTTPException, Request, Response

from models.content import AdminUser, LoginIn

router = APIRouter(prefix="/auth", tags=["auth"])

COOKIE = "jjt78_session"
ALGO = "HS256"


def _secret() -> str:
    return os.environ["JWT_SECRET"]


def require_admin(request: Request) -> AdminUser:
    token = request.cookies.get(COOKIE)
    if not token:
        raise HTTPException(status_code=401, detail="Non authentifié")
    try:
        payload = jwt.decode(token, _secret(), algorithms=[ALGO])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Session invalide")
    return AdminUser(email=payload["sub"])


@router.post("/login", response_model=AdminUser)
async def login(body: LoginIn, response: Response):
    ok_email = hmac.compare_digest(body.email.strip().lower(), os.environ["ADMIN_EMAIL"].lower())
    ok_pwd = hmac.compare_digest(body.password, os.environ["ADMIN_PASSWORD"])
    if not (ok_email and ok_pwd):
        raise HTTPException(status_code=401, detail="Identifiants incorrects")
    exp = datetime.now(timezone.utc) + timedelta(days=7)
    token = jwt.encode({"sub": os.environ["ADMIN_EMAIL"], "exp": exp}, _secret(), algorithm=ALGO)
    response.set_cookie(COOKIE, token, httponly=True, secure=True, samesite="lax", max_age=7 * 24 * 3600, path="/")
    return AdminUser(email=os.environ["ADMIN_EMAIL"])


@router.get("/me", response_model=AdminUser)
async def me(request: Request):
    return require_admin(request)


@router.post("/logout")
async def logout(response: Response):
    response.delete_cookie(COOKIE, path="/")
    return {"ok": True}
