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