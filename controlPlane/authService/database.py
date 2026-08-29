from sqlalchemy import Column, String, DateTime, create_engine, Integer, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker
import os
from dotenv import load_dotenv
load_dotenv()
from datetime import datetime
DATABASE_URL = os.getenv("DATABASE_URL")
engine = create_engine(DATABASE_URL)
sessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
class Users(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String)
    username = Column(String)
    password = Column(String)
    isactive = Column(Boolean, default=False)
    created_at = Column(DateTime, default = datetime.utcnow)
    company = Column(String)

Base.metadata.create_all(bind=engine)
