"""Club content CRUD. Reads are public, writes require the admin session.
One factory builds the same 4 routes per resource (list / create / update / delete)."""

from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from pymongo import ASCENDING, DESCENDING

from lib.dates import today_iso
from lib.db import db
from models.content import (
    Competition, CompetitionIn, Event, EventIn, Message, MessageIn, News, NewsIn,
    Photo, PhotoIn, Schedule, ScheduleIn, Teacher, TeacherIn,
)
from routers.auth import require_admin

router = APIRouter(tags=["content"])
admin = [Depends(require_admin)]


def register_crud(path: str, coll: str, model_in: type[BaseModel], model: type[BaseModel], sort: list[tuple[str, int]]):
    async def list_items():
        return await db[coll].find({}, {"_id": 0}).sort(sort).to_list(1000)

    async def create_item(body: model_in):  # type: ignore[valid-type]
        obj = model(**body.model_dump())
        await db[coll].insert_one(obj.model_dump())
        return obj

    async def update_item(item_id: str, body: model_in):  # type: ignore[valid-type]
        res = await db[coll].update_one({"id": item_id}, {"$set": body.model_dump()})
        if res.matched_count == 0:
            raise HTTPException(status_code=404, detail="Introuvable")
        return model(id=item_id, **body.model_dump())

    async def delete_item(item_id: str):
        res = await db[coll].delete_one({"id": item_id})
        if res.deleted_count == 0:
            raise HTTPException(status_code=404, detail="Introuvable")
        return {"ok": True}

    router.add_api_route(f"/{path}", list_items, methods=["GET"], response_model=list[model], name=f"list_{coll}")
    router.add_api_route(f"/{path}", create_item, methods=["POST"], response_model=model, dependencies=admin, name=f"create_{coll}")
    router.add_api_route(f"/{path}/{{item_id}}", update_item, methods=["PUT"], response_model=model, dependencies=admin, name=f"update_{coll}")
    router.add_api_route(f"/{path}/{{item_id}}", delete_item, methods=["DELETE"], dependencies=admin, name=f"delete_{coll}")


# Upcoming events, anchored on the server's Paris "today" — declared before the CRUD routes.
@router.get("/events/upcoming", response_model=list[Event])
async def upcoming_events():
    today = today_iso("Europe/Paris")
    return await db.events.find({"date": {"$gte": today}}, {"_id": 0}).sort("date", ASCENDING).to_list(200)


register_crud("news", "news", NewsIn, News, [("date", DESCENDING)])
register_crud("schedules", "schedules", ScheduleIn, Schedule, [("start", ASCENDING)])
register_crud("events", "events", EventIn, Event, [("date", ASCENDING)])
register_crud("competitions", "competitions", CompetitionIn, Competition, [("date", DESCENDING)])
register_crud("teachers", "teachers", TeacherIn, Teacher, [("order", ASCENDING)])
register_crud("gallery", "gallery", PhotoIn, Photo, [("_id", DESCENDING)])


# Messages: anyone may send (logged alongside the WhatsApp dispatch), only admin reads.
@router.post("/messages", response_model=Message)
async def create_message(body: MessageIn):
    msg = Message(**body.model_dump())
    await db.messages.insert_one(msg.model_dump())
    return msg


@router.get("/messages", response_model=list[Message], dependencies=admin)
async def list_messages():
    return await db.messages.find({}, {"_id": 0}).sort("created_at", DESCENDING).to_list(1000)


@router.delete("/messages/{item_id}", dependencies=admin)
async def delete_message(item_id: str):
    res = await db.messages.delete_one({"id": item_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Introuvable")
    return {"ok": True}
