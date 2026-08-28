const askButton = document.getElementById("ask-btn");
const questionInput = document.getElementById("question");
const chatMessages = document.getElementById("chat-messages");

askButton.addEventListener("click", async () => {

    const question = questionInput.value.trim();

    if (!question) {
        return;
    }

    // Show user's question
    const userMessage = document.createElement("div");
    userMessage.className = "ai-message";
    userMessage.textContent = "You: " + question;

    chatMessages.appendChild(userMessage);

    // Clear input
    questionInput.value = "";

    // Disable button while waiting
    askButton.disabled = true;
    askButton.textContent = "Thinking...";

    try {

        const response = await fetch("http://127.0.0.1:8000/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                question: question
            })
        });

        const data = await response.json();

        // Show AI answer
        const aiMessage = document.createElement("div");
        aiMessage.className = "ai-message";
        aiMessage.textContent = "AI: " + data.answer;

        chatMessages.appendChild(aiMessage);

    } catch (error) {

        const errorMessage = document.createElement("div");
        errorMessage.className = "ai-message";
        errorMessage.textContent =
            "Error: Could not connect to the backend.";

        chatMessages.appendChild(errorMessage);

        console.error(error);

    }

    askButton.disabled = false;
    askButton.textContent = "Ask";
});