from fastapi import FastAPI, HTTPException, Depends, Request
import os, json, jwt
from database import sessionLocal, History
from sqlalchemy.orm import Session
from sqlalchemy.sql import text
from dotenv import load_dotenv
load_dotenv()
from fastapi.responses import Response
def get_db():
    db=sessionLocal()
    try:
        yield db
    finally:
        db.close()

app = FastAPI()
@app.get("/")
def chek():
    return {"status": "Running"}

@app.get("/dbcheck")
def dbchek(db:Session=Depends(get_db)):
    db_status = "up"
    try:
        db.execute(text('SELECT 1'))
    except Exception as e:
        db_status = "down"
    return {"db_status": db_status }


@app.get("/history")
def histo(request: Request, db:Session=Depends(get_db)):
    token = request.cookies.get("session_token")
    if not token:
        raise HTTPException(status_code=401, detail="not authorized")
    payl = jwt.decode(token, os.getenv("JWT_SECRET"), algorithms=["HS256"])
    username = payl.get("sub")
    history = db.query(History).filter(History.username==username).all()
    res = []
    for his in history:
        hi = {"username": his.username, "timestamp": his.timestamp, "tool_name": his.tool_name, "action": his.action, "target": his.target, "status": his.status, "auth_status": his.auth_status, "metadata": his.metadata, "completed_at": his.completed_at}
        res.append(hi)
    return {"histories": res}

