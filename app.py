from fastapi import FastAPI
from pydantic import BaseModel
from transformers import pipeline
from fastapi.middleware.cors import CORSMiddleware

# Create app
app = FastAPI()

# Enable CORS (VERY IMPORTANT)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load FinBERT model
classifier = pipeline("sentiment-analysis", model="ProsusAI/finbert")

# Request body
class TextRequest(BaseModel):
    text: str

# API route
@app.post("/analyze")
def analyze_sentiment(request: TextRequest):
    result = classifier(request.text)[0]

    return {
        "sentiment": result["label"],
        "confidence": float(result["score"])
    }