from fastapi import FastAPI, HTTPException, Request, Depends
import os, json, uuid, jwt
from schemas import InputSchema
from dotenv import load_dotenv
load_dotenv()
from kafka import KafkaProducer
producer = KafkaProducer(bootstrap_servers= os.getenv("BOOTSTRAP_SERVER"), value_serializer = lambda x: json.dumps(x).encode("utf-8"))
app = FastAPI()

@app.get("/")
def chek():
    return {"status": "Running"}


@app.post("/start")
def inpu(payload: InputSchema, request: Request):
    token = request.cookies.get("session_token")
    if not token:
        raise HTTPException(status_code=401, detail="unauthorized")
    #todo: input sanitization
    clean = payload.text #for now, baad mein change karunga
    request_id = str(uuid.uuid4())
    payl = jwt.decode(token, os.getenv("JWT_SECRET"), algorithms=["HS256"])
    event = {"event_id": str(uuid.uuid4()), "username": payl.get("sub"), "email": payl.get("email"), "query": clean}
    producer.send("inp-val", key=request_id, value=event}
    producer.flush()
    return {"message": "Queued"}
