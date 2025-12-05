from sqlalchemy import Column, Integer, String, Boolean
from sqlalchemy.orm import declarative_base

Task = declarative_base()

class Task(Task):
    __tablename__ = "tasks"
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String)
    completed = Column(Boolean, default=False)