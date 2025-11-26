from transformers import pipeline

# Load pre-trained sentiment model
model = pipeline("sentiment-analysis")

def analyze_sentiment(text):
    result = model(text)[0]
    return {
        "label": result["label"],
        "score": float(result["score"])
    }
