from pydantic import BaseModel, Field
from typing import Optional
class AuthorizationEnv(BaseModel):
    request_id:str
    ep_id:str
    agent_id:str
    action:str
    target:str
    armoriq_token: Optional[str]=None
    human_approval:bool= False
    issued_at:int
    expires_at:int
    nonce:str
    signature:str

