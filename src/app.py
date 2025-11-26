from flask import Flask, request, jsonify, render_template
from transformers import pipeline

app = Flask(__name__)

classifier = pipeline("sentiment-analysis")

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    text = data.get("text", "")

    if not text:
        return jsonify({"error": "No text provided"}), 400

    result = classifier(text)[0]
    return jsonify({"label": result["label"], "score": result["score"]})

if __name__ == "__main__":
    app.run(debug=True)
