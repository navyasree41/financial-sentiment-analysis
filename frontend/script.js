async function sendMessage() {
  const input = document.getElementById("user-input");
  const text = input.value.trim();

  if (!text) return;

  const chatBox = document.getElementById("chat-box");

  // USER MESSAGE
  const userMsg = document.createElement("div");
  userMsg.className = "user-message";
  userMsg.innerText = text;
  chatBox.appendChild(userMsg);

  input.value = "";

  // BOT THINKING
  const botMsg = document.createElement("div");
  botMsg.className = "bot-message";
  botMsg.innerText = "Analyzing...";
  chatBox.appendChild(botMsg);

  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const response = await fetch("http://127.0.0.1:8000/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ text: text })
    });

    // Check if request failed
    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();
    console.log("API Response:", data);

    // SAFE DISPLAY
    if (data.sentiment && data.confidence !== undefined) {
      botMsg.innerText =
        "Sentiment: " + data.sentiment +
        " (Confidence: " + (data.confidence * 100).toFixed(2) + "%)";
    } else {
      botMsg.innerText = "⚠️ Invalid response from server";
    }

  } catch (error) {
    console.error(error);
    botMsg.innerText = "❌ Error connecting to server";
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}