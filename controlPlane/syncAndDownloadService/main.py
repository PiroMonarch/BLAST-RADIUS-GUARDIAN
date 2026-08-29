from fastapi import FastAPI, HTTPException, Depends, Request
from fastapi.responses import JSONResponse
from datetime import datetime
from sqlalchemy.orm import Session
from sqlalchemy.sql import text
import time, os, json, jwt, uuid, hashlib
from database import sessionLocal, Enrollment, Execution
from dotenv import load_dotenv
load_dotenv()
app = FastAPI()

def get_db():
    db = sessionLocal()
    try:
        yield db
    finally:
        db.close()

EXCLUDED_PATHS= ["/metrics", "/", "/dbcheck"]
@app.middleware("http")
async def middle(request: Request, call_next):
    if request.url.path in EXCLUDED_PATHS:
        resp = await call_next(request)
        return resp
    auth = request.cookies.get("session_token")
    if not auth:
        return JSONResponse(status_code=401, content={"message":"Auth token missing"})
    payl = jwt.decode(auth, os.getenv("JWT_SECRET"), algorithms=["HS256"])
    request.state.username, request.state.email=payl.get("sub"), payl.get("email")
    start= time.time()
    respon = await call_next(request)
    process_time = time.time() - start
    return respon

@app.get("/")
def chek():
    return {"status": "Running"}

@app.get("/dbcheck")
def dbch(db:Session=Depends(get_db)):
    db_status = "up"
    try:
        db.execute(text('SELECT 1'))
    except Exception:
        db_status = "down"
    return {"db_status": db_status}

@app.post("/register")
def reg(payload: RegisterSchema, db:Session=Depends(get_db)):
    token_hash = hashlib.sha256(payload.enrollment_token.encode()).hexdigest()
    enroll = db.query(Enrollment).filter(Enrollment.token_hash==token_hash, Enrollment.used ==False).first()
    if not enroll:
        raise HTTPException(status_code=401, detail="invalid enrollment token")
    if enroll.expires_at < datetime.utcnow():
        raise HTTPException(status_code=401, detail="enroll token expired")
    exist = db.query(Execution).filter(Execution.ep_id==payload.ep_id).first()
    if exist:
        raise HTTPException(status_code=409, detail="already registered")
    ep = Execution(ep_id=payload.ep_id, owner_id=enroll.owner_id, public_key=payload.public_key, status="active", config_version=1, created_at=datetime.utcnow(), last_seen=datetime.utcnow())
    db.add(ep)
    enroll.used = True
    try:
        db.commit()
    except Exception:
        db.rollback()
    db.refresh(ep)
    return {"status": "registered", "ep_id": str(ep.ep_id), "config_version": ep.config_version}

@app.get("/download/{ep_id}")
def downl(ep_id:str, db:Session=Depends(get_db)):
    ep = db.query(Execution).filter(Execution.ep_id==ep_id).first()
    if not ep:
        raise HTTPException(status_code=404, detail="execution plane not registered")
    if ep.status != "active":
        raise HTTPException(status_code=403, detail="execution plane not active")
    return {"ep_id": str(ep.ep_id), "config_version": ep.config_version, "control_plane": {"decision_engine": os.getenv("HELM_URL")}, "approval": {"enabled": True, "algorithm": "HMAC-SHA256", "step_seconds": 30}, "armor_iq": {"enabled": True}}

@app.post("/heartbeat/{ep_id}")
def heart(ep_id:str, payload: HeartSchema, db:Session=Depends(get_db)):
    ep = db.query(Execution).filter(Execution.ep_id==ep_id).first()
    if not ep:
        raise HTTPException(status_code=404, detail="execution plane not found")
    if ep.status != "active":
        raise HTTPException(status_code=403, detail="not active")
    ep.last_seen = datetime.utcnow()
    db.add(ep)
    try:
        db.commit()
    except Exception:
        db.rollback()
    return {"status": "ok", "ep_id": str(ep.ep_id), "config_version": ep.config_version}

