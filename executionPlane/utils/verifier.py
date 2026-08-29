import os, time
from fastapi import HTTPException
# use package-relative import
from .crypto import load_public, verify_envelo
from dotenv import load_dotenv
load_dotenv()
# provide sensible default for clock skew if env missing
EP_ID = os.getenv("EP_ID")
MAX_CLOCK_SKEW = int(os.getenv("MAX_CLOCK_SKEW") or "60")
def verify_authorization(envelope:dict, control_plane_public_key):
    if envelope["EP_ID"] != EP_ID:
        raise HTTPException(status_code=403, detail="invalid auth sign")
    now = int(time.time())
    if now > envelope["expires_at"]:
        raise HTTPException(status_code=403, detail="auth sign expired")
    if envelope["issued_at"] > now+MAX_CLOCK_SKEW:
        raise HTTPException(status_code=403, detail="timestamp mismatch")
    return True

