import base64, json, os
from cryptography.hazmat.primitives import serialization
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey,  Ed25519PublicKey
from cryptography.exceptions import InvalidSignature
from dotenv import load_dotenv
load_dotenv()
# fix env var name typo and provide defaults
PRIVATE_KEY_PATH = os.getenv("PRIVATE_PATH", os.getenv("PRVIATE_PATH", "./ep_private_key"))
PUBLIC_KEY_PATH = os.getenv("PUBLIC_KEY", "./ep_public_key")
def generate_keypair():
    private_key= Ed25519PrivateKey.generate()
    public_key = private_key.public_key()
    private_bytes = private_key.private_bytes(encoding=serialization.Encoding.PEM, format=serialization.PrivateFormat.PKCS8, encryption_algorithm=serialization.NoEncryption())
    public_bytes = public_key.public_bytes(encoding=serialization.Encoding.PEM, format=serialization.PublicFormat.SubjectPublicKeyInfo)
    os.makedirs(os.path.dirname(PRIVATE_KEY_PATH) or ".", exist_ok=True)
    with open(PRIVATE_KEY_PATH, "wb") as f:
        f.write(private_bytes)
    with open(PUBLIC_KEY_PATH, "wb") as f:
        f.write(public_bytes)
    return private_bytes, public_bytes

def load_private():
    with open(PRIVATE_KEY_PATH, "rb") as f:
        return serialization.load_pem_private_key(f.read(), password=None)

def load_public(path=None):
    path = path or PUBLIC_KEY_PATH
    with open(path, "rb") as f:
        return serialization.load_pem_public_key(f.read())

def canonical(envelope:dict):
    unsigned = {key: value  for key, value in envelope.items() if key != "signature"}
    canonical = json.dumps(unsigned, sort_keys=True,  separators=(",", ":"))
    return canonical.encode("utf-8")

def sign_envelo(envelope:dict, private_key=None):
    if not private_key:
        private_key=load_private()
    payl = canonical(envelope)
    signature = private_key.sign(payl)
    return base64.b64encode(signature).decode("utf-8")

def verify_envelo(envelope:dict, control_plane_public_key):
    signature = envelope.get("signature")
    if not signature:
        return False
    try:
        signature_bytes, payl = base64.b64decode(signature), canonical(envelope)
        control_plane_public_key.verify(signature_bytes, payl)
        return True
    except (ValueError, InvalidSignature, TypeError):
        return False


