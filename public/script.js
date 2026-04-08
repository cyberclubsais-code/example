async function solve() {
  const input = document.getElementById("question");
  const chatBox = document.getElementById("chat-box");

  const question = input.value;

  if (!question) return;

  // show user message
  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.innerText = question;
  chatBox.appendChild(userMsg);

  input.value = "";

  // show thinking
  const botMsg = document.createElement("div");
  botMsg.className = "message bot";
  botMsg.innerText = "Thinking...";
  chatBox.appendChild(botMsg);

  chatBox.scrollTop = chatBox.scrollHeight;

  try {
    const res = await fetch("/solve", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ question })
    });

    const data = await res.json();

    botMsg.innerText = data.answer;

  } catch (error) {
    botMsg.innerText = "Error!";
  }

  chatBox.scrollTop = chatBox.scrollHeight;
}