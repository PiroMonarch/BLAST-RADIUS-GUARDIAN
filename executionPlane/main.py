from fastapi import FastAPI, HTTPException
import os, time, json
from dotenv import load_dotenv
load_dotenv()
# Use package-relative imports to work when running under uvicorn
from . import schemas
from .utils.crypto import load_public
from .utils.verifier import verify_authorization
from .utils.replay import replay_protection
from .utils.executor import execute_plan
app = FastAPI()
EP_ID, CONTROL_PUBLIC_KEY_PATH = os.getenv("EP_ID"), os.getenv("CONTROL_PUBLIC_PATH", "./control_public.key")
try:
    control_plane_public_key= load_public(CONTROL_PUBLIC_KEY_PATH)
except Exception:
    control_plane_public_key = None

@app.get("/")
def chek():
    return {"status": "Running"}

@app.post("/execute")
async def exec(payload: schemas.AuthorizationEnv):
    if not EP_ID:
        raise HTTPException(status_code=500, detail="ep id not set")
    if not control_plane_public_key:
        raise HTTPException(status_code=500, detail="public key not set")
    envelope = payload.model_dump()
    verify_authorization(envelope, control_plane_public_key)
    consumed = replay_protection.check_and_consume(envelope.nonce, envelope.expires_at)
    if not consumed:
        raise HTTPException(status_code=400, detail="auth already consumed")
    if envelope.requires_human_approval:
        raise HTTPException(status_code=202, detail="human hand required bruther")
    result = None
    try:
        result = await execute_plan(envelope.action, envelope.taget, None)
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
    return {"request_id": envelope.request_id, "status": "completed", "message": str(result)}
