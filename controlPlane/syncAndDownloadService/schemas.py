from pydantic import BaseModel
class RegisterSchema(BaseModel):
    enrollment_token:str
    public_key:str
    ep_id:str

class HeartSchema(BaseModel):
    version: str|None = None
