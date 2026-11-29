"""Pydantic models for the JJT78 club content. Each *In model is the write body; the
full model adds the server-owned `id`. Mirror: frontend/src/lib/types.ts."""

import uuid
from datetime import datetime, timezone
from typing import Literal

from pydantic import BaseModel, Field

Discipline = Literal["judo", "jjb"]
Day = Literal["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi", "Dimanche"]


def _id() -> str:
    return str(uuid.uuid4())


class NewsIn(BaseModel):
    title: str = Field(min_length=1)
    summary: str = ""
    content: str = ""
    image: str = ""
    date: str  # YYYY-MM-DD
    category: str = "Club"


class News(NewsIn):
    id: str = Field(default_factory=_id)


class ScheduleIn(BaseModel):
    discipline: Discipline
    day: Day
    start: str  # HH:MM
    end: str
    level: str = Field(min_length=1)
    location: str = "Trappes"


class Schedule(ScheduleIn):
    id: str = Field(default_factory=_id)


class EventIn(BaseModel):
    title: str = Field(min_length=1)
    date: str
    location: str = "Trappes"
    description: str = ""
    kind: str = "Stage"


class Event(EventIn):
    id: str = Field(default_factory=_id)


class CompetitionIn(BaseModel):
    name: str = Field(min_length=1)
    date: str
    location: str = ""
    gold: int = Field(default=0, ge=0)
    silver: int = Field(default=0, ge=0)
    bronze: int = Field(default=0, ge=0)
    podiums: list[str] = []


class Competition(CompetitionIn):
    id: str = Field(default_factory=_id)


class TeacherIn(BaseModel):
    name: str = Field(min_length=1)
    discipline: str
    grade: str = ""
    photo: str = ""
    bio: str = ""
    order: int = 0


class Teacher(TeacherIn):
    id: str = Field(default_factory=_id)


class PhotoIn(BaseModel):
    url: str = Field(min_length=1)
    caption: str = ""
    category: Literal["judo", "jjb", "evenements"]


class Photo(PhotoIn):
    id: str = Field(default_factory=_id)


class MessageIn(BaseModel):
    kind: Literal["contact", "inscription"]
    name: str = Field(min_length=1)
    phone: str = ""
    email: str = ""
    discipline: str = ""
    message: str = ""


class Message(MessageIn):
    id: str = Field(default_factory=_id)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class LoginIn(BaseModel):
    email: str
    password: str


class AdminUser(BaseModel):
    email: str
    role: str = "admin"
