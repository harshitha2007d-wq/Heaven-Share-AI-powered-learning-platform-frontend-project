// aiexperiment.js
// Heaven Share – AI Experiments (Browser-based Simulation)

// ===============================
// SENTIMENT ANALYSIS (TEXT AI)
// ===============================
function analyzeSentiment() {
    const text = document.getElementById("sentimentInput").value.toLowerCase();
    const output = document.getElementById("sentimentOutput");

    if (text.trim() === "") {
        output.innerHTML = "⚠️ Please enter some text";
        output.style.color = "orange";
        return;
    }

    const positive = ["good", "happy", "excellent", "great", "love", "awesome"];
    const negative = ["bad", "sad", "worst", "hate", "poor", "angry"];

    let score = 0;

    positive.forEach(word => {
        if (text.includes(word)) score++;
    });

    negative.forEach(word => {
        if (text.includes(word)) score--;
    });

    if (score > 0) {
        output.innerHTML = "😊 POSITIVE Sentiment Detected";
        output.style.color = "lime";
    } else if (score < 0) {
        output.innerHTML = "☹️ NEGATIVE Sentiment Detected";
        output.style.color = "red";
    } else {
        output.innerHTML = "😐 NEUTRAL Sentiment Detected";
        output.style.color = "yellow";
    }
}


// ===============================
// NUMBER PREDICTION (ML DEMO)
// ===============================
function predictNumber() {
    const input = document.getElementById("numberInput").value;
    const output = document.getElementById("numberOutput");

    if (input === "" || isNaN(input)) {
        output.innerHTML = "⚠️ Enter a valid number";
        output.style.color = "orange";
        return;
    }

    const prediction = parseInt(input) + Math.floor(Math.random() * 10 + 1);

    output.innerHTML =
        "📈 AI Prediction Result<br>" +
        "Input Value: <b>" + input + "</b><br>" +
        "Predicted Output: <b>" + prediction + "</b>";
    output.style.color = "cyan";
}


// ===============================
// IMAGE CLASSIFICATION (AI DEMO)
// ===============================
function classifyImage() {
    const choice = document.getElementById("imageSelect").value;
    const output = document.getElementById("imageOutput");

    if (choice === "") {
        output.innerHTML = "⚠️ Please select an option";
        output.style.color = "orange";
        return;
    }

    let result = "";

    if (choice === "cat") {
        result = "🐱 AI Result: CAT (Accuracy: 92%)";
    } else if (choice === "dog") {
        result = "🐶 AI Result: DOG (Accuracy: 89%)";
    } else if (choice === "car") {
        result = "🚗 AI Result: CAR (Accuracy: 95%)";
    } else {
        result = "❌ Unable to classify";
    }

    output.innerHTML = result;
    output.style.color = "lightgreen";
}


// ===============================
// RESET ALL OUTPUTS
// ===============================
function resetAI() {
    document.getElementById("sentimentInput").value = "";
    document.getElementById("sentimentOutput").innerHTML = "";

    document.getElementById("numberInput").value = "";
    document.getElementById("numberOutput").innerHTML = "";

    document.getElementById("imageOutput").innerHTML = "";
}