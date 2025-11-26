async function analyze() {
    const text = document.getElementById("textInput").value;
    const output = document.getElementById("output");

    output.innerText = "";
    if (!text.trim()) {
        output.innerText = "Bruh type something first 😭";
        return;
    }

    output.innerHTML = "Analyzing<span class='loading'>...</span>";

    try {
        const response = await fetch("/predict", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text })
        });

        const result = await response.json();

        // Quick JS fallback for neutral
        const posWords = ["love", "awesome", "happy", "great", "fantastic", "cool"];
        const negWords = ["hate", "sad", "bad", "angry", "terrible", "ugh"];
        const textLower = text.toLowerCase();

        let hasPos = posWords.some(word => textLower.includes(word));
        let hasNeg = negWords.some(word => textLower.includes(word));

        let label = result.label;
        if (!hasPos && !hasNeg) label = "Neutral";

        let emoji = "🤔";
        if (label === "Positive") emoji = "😎";
        else if (label === "Negative") emoji = "😢";

        output.innerHTML = `${emoji} Sentiment: ${label} (${result.score.toFixed(2)})`;

    } catch (error) {
        output.innerText = "Something broke 😭 Try again.";
    }
}
