
const form = document.getElementById("chat-form");
const input = document.getElementById("message");
const chat = document.getElementById("chat");
const send = document.getElementById("send");
const status = document.getElementById("status");

const conversationId = crypto.randomUUID();

function addMessage(text, type) {
    const div = document.createElement("div");
    div.className = `message ${type}`;
    div.textContent = text;

    const welcome = chat.querySelector(".welcome");
    if (welcome) welcome.remove();

    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

async function sendMessage(message) {
    if (!message.trim() || send.disabled) return;

    addMessage(message, "user");

    input.value = "";
    send.disabled = true;
    status.textContent = "✦ ContactAI is thinking...";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                conversationId,
                message
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Unable to get a response.");
        }

        addMessage(data.reply, "bot");

    } catch (error) {
        addMessage("⚠️ " + error.message, "bot");
    } finally {
        send.disabled = false;
        status.textContent = "";
        input.focus();
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault();
    sendMessage(input.value);
});

function sendSuggestion(message) {
    sendMessage(message);
}
