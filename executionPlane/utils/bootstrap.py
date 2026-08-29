import os,json
from dotenv import load_dotenv
load_dotenv()
from utils.crypto import generate_keypair
def main():
    private_bytes, public_bytes= generate_keypair()

if __name__=="__main__":
    main()
