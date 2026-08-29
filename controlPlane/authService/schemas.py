from pydantic import BaseModel
class CreateSchema(BaseModel):
    name:str
    email:str
    password:str
    company:str
    username:str

class VerifySchema(BaseModel):
    email:str
    verify_otp:str

class LoginSchema(BaseModel):
    username:str
    password:str
