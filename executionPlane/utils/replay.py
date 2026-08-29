import time
class ReplayProtect:
    def __init__(self):
        self.used_nonces={}
    def check_and_consume(self, nonce:str, expires_at:int):
        now = int(time.time())
        expired = [n for n, expiry in self.used_nonces.items() if expiry<now]
        for n in expired:
            del self.used_nonces[n]
        if nonce in self.used_nonces:
            return False
        self.used_nonces[nonce] = expires_at
        return True

replay_protection = ReplayProtect()
