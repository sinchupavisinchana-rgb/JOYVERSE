
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="JOYVERSE API",
    description="AI-Powered Entertainment Universe",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def home():
    return {
        "success": True,
        "message": "Welcome to JOYVERSE API",
        "platform": "Explore. Play. Laugh. Relax."
    }


@app.get("/health")
def health():
    return {
        "status": "healthy",
        "project": "JOYVERSE",
        "backend": "online"
    }


@app.get("/api/v1/universe")
def get_universe():
    return {
        "zones": [
            "PLAYVERSE",
            "FRIENDVERSE",
            "LAUGHVERSE",
            "DREAMVERSE",
            "CREATEVERSE",
            "CALMVERSE",
            "TOGETHERVERSE",
            "REWARDVERSE"
        ]
    }
