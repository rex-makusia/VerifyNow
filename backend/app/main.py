from fastapi import FastAPI

app = FastAPI(
    title="My Backend API",
    description="Backend API built with FasAPI",
    version="1.0.0",
)

@app.get("/")
def home():
    return {
        "message": "Welcome to my FastAPI backend!"
    }

@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }

@app.get("/api/message")
def get_message():
    return {
        "message": "Hello React! This message comes from the FastAPI."
    }