from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/chat", methods=["POST"])
def chat():
    data = request.get_json()
    user_message = data.get("message", "").lower()

    if user_message == "":
        reply = "Please ask something."
    elif "hello" in user_message or "hi" in user_message:
        reply = "Hello! I am HeavenShare AI. How can I help you?"
    elif "python" in user_message:
        reply = "Python is a powerful programming language used in AI, web, and data science."
    elif "physics" in user_message:
        reply = "Physics explains the laws of nature like motion, energy, and forces."
    elif "project" in user_message:
        reply = "HeavenShare is an AI-powered interactive learning platform."
    else:
        reply = "I understand your question. AI-based detailed answers will be added soon."

    return jsonify({"reply": reply})

if __name__ == "__main__":
    app.run(debug=True)