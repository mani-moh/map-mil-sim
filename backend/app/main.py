from fastapi import FastAPI, WebSocket
from fastapi.middleware.cors import CORSMiddleware
import asyncio
import json
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health")
async def health():
    return {"status": "ok"}


async def generate_entities():
    # produce synthetic entities for the simulator
    while True:
        entities = []
        for i in range(6):
            ent = {
                "id": i,
                "type": random.choice(["uav", "drone", "troop"]),
                "side": random.choice(["friendly", "hostile"]),
                "lat": 37.0 + random.uniform(-0.02, 0.02),
                "lng": -122.0 + random.uniform(-0.02, 0.02),
                "bearing": random.uniform(0, 360),
            }
            entities.append(ent)
        yield entities
        await asyncio.sleep(1.0)


@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    gen = generate_entities()
    try:
        async for entities in gen:
            await websocket.send_text(json.dumps({"entities": entities}))
    except Exception:
        await websocket.close()
