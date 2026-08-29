from sqlalchemy import create_engine,Boolean, Column, String, DateTime, Integer, Uuid
from sqlalchemy.orm import declarative_base, sessionmaker
import os, json, uuid
from datetime import datetime
from dotenv import load_dotenv
load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)
sessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
class Enrollment(Base):
    __tablename__ = "enrollment"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    token_hash = Column(String, unique=True, nullable=False)
    owner_id = Column(Integer, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    expires_at = Column(DateTime, nullable=False)
    used = Column(Boolean, default=False)

class Execution(Base):
    __tablename__ = "execution"
    id =Column(Integer, primary_key=True, index=True, autoincrement=True)
    ep_id = Column(String, nullable=False, unique=True)
    owner_id = Column(String, nullable=False)
    public_key =Column(String, nullable=False)
    status = Column(String, default="active")
    config_version=Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
    last_seen = Column(DateTime, default=datetime.utcnow)

Base.metadata.create_all(bind=engine)
