const form = document.getElementById("chatForm");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");
const messagesEl = document.getElementById("messages");
const welcome = document.getElementById("welcome");
const newChatBtn = document.getElementById("newChatBtn");
const toast = document.getElementById("toast");
const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");

let conversation = [];
let busy = false;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

function addMessage(role, text) {
  welcome.style.display = "none";
  messagesEl.classList.add("active");

  const row = document.createElement("div");
  row.className = `message ${role}`;

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.textContent = role === "user" ? "Y" : "N";

  const content = document.createElement("div");
  content.className = "message-content";

  const name = document.createElement("div");
  name.className = "message-name";
  name.textContent = role === "user" ? "YOU" : "NEXORA";

  const body = document.createElement("div");
  body.className = "message-text";
  body.textContent = text; // textContent prevents user/AI text from being interpreted as HTML.

  content.append(name, body);
  row.append(avatar, content);
  messagesEl.appendChild(row);
  row.scrollIntoView({ behavior: "smooth", block: "end" });
  return row;
}

function showTyping() {
  const row = document.createElement("div");
  row.className = "message assistant";
  row.id = "typingIndicator";
  row.innerHTML = '<div class="avatar">N</div><div class="message-content"><div class="message-name">NEXORA</div><div class="typing"><i></i><i></i><i></i></div></div>';
  messagesEl.appendChild(row);
  row.scrollIntoView({ behavior: "smooth", block: "end" });
}

function setBusy(value) {
  busy = value;
  sendBtn.disabled = value;
  input.disabled = value;
  sendBtn.innerHTML = value ? "…" : "<span>↑</span>";
}

async function sendMessage(rawText) {
  const text = rawText.trim();
  if (!text || busy) return;

  conversation.push({ role: "user", content: text });
  addMessage("user", text);
  input.value = "";
  input.style.height = "auto";
  setBusy(true);
  showTyping();

  try {
    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: conversation })
    });

    const data = await response.json();
    document.getElementById("typingIndicator")?.remove();

    if (!response.ok) {
      conversation.pop();
      throw new Error(data.error || "Something went wrong. Please try again.");
    }

    conversation.push({ role: "model", content: data.reply });
    addMessage("assistant", data.reply);
  } catch (error) {
    document.getElementById("typingIndicator")?.remove();
    addMessage("assistant", `Sorry, I couldn't complete that request. ${error.message}`);
    showToast(error.message);
  } finally {
    setBusy(false);
    input.focus();
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(input.value);
});

input.addEventListener("input", () => {
  input.style.height = "auto";
  input.style.height = `${Math.min(input.scrollHeight, 160)}px`;
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    form.requestSubmit();
  }
});

document.querySelectorAll(".suggestion").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.dataset.prompt));
});

newChatBtn.addEventListener("click", () => {
  if (busy) return;
  conversation = [];
  messagesEl.replaceChildren();
  messagesEl.classList.remove("active");
  welcome.style.display = "";
  input.value = "";
  sidebar.classList.remove("open");
  input.focus();
});

menuBtn.addEventListener("click", () => sidebar.classList.toggle("open"));
