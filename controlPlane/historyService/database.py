from sqlalchemy import Column,Uuid, String, create_engine, Integer, JSON, DateTime
from sqlalchemy.orm import declarative_base, sessionmaker
import os
from datetime import datetime
from dotenv import load_dotenv
load_dotenv()
engine = create_engine(os.getenv("DATBASE_URL"))
sessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()
class History(Base):
    __tablename__ = "history"
    id = Column(Integer, primary_key=True, autoincrement=True, index=True)
    username = Column(String)
    request_id = Column(Uuid, nullable=False)
    execution_plane = Column(Uuid, nullable=False)
    plan_id = Column(String)
    tool_name = Column(String)
    action = Column(String)
    target = Column(String)
    status = Column(String)
    auth_status = Column(String)
    metadata= Column(JSON)
    timestamp = Column(DateTime)
    completed_at= Column(DateTime)

