async function analyze() {
    const text = document.getElementById("textInput").value;
    const output = document.getElementById("output");

    if (!text.trim()) {
        output.innerHTML = "⚠️ Please enter some text first!";
        return;
    }

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: text })
        });

        const result = await response.json();

        if (result.error) {
            output.innerHTML = "⚠️ " + result.error;
        } else {
            output.innerHTML = `
                💬 <b>Sentiment:</b> ${result.label}<br>
                🔥 <b>Confidence:</b> ${(result.score * 100).toFixed(2)}%
            `;
        }
    } catch (error) {
        output.innerHTML = "❌ Something went wrong (JS Error)";
        console.error(error);
    }
}
