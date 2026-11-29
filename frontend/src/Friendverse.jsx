
import { useState } from "react";
import { motion } from "framer-motion";
import {
  Bot, Send, Sparkles, Heart, MessageCircle,
  RefreshCw, Smile, ShieldCheck
} from "lucide-react";

const companions = [
  {
    id: 1,
    name: "Luna",
    role: "Your friendly listener",
    emoji: "🌙",
    color: "#9477f5",
    greeting: "Hey there! 🌙 I'm Luna. How is your day going?"
  },
  {
    id: 2,
    name: "Nova",
    role: "Your motivation buddy",
    emoji: "🚀",
    color: "#35b8d0",
    greeting: "Hello, superstar! 🚀 Ready to make today amazing?"
  },
  {
    id: 3,
    name: "Milo",
    role: "Your fun conversation buddy",
    emoji: "🐻",
    color: "#f0a45c",
    greeting: "Hey! 🐻 I'm Milo. Tell me something interesting!"
  },
  {
    id: 4,
    name: "Iris",
    role: "Your creative friend",
    emoji: "🦋",
    color: "#e47db5",
    greeting: "Hi! 🦋 Let's explore some creative ideas together!"
  }
];

function getReply(message, companion) {
  const text = message.toLowerCase();

  if (text.includes("hello") || text.includes("hi")) {
    return `Hey! 😊 I'm ${companion.name}. It's wonderful to talk with you!`;
  }

  if (text.includes("sad") || text.includes("upset")) {
    return "I'm sorry you're having a difficult time. 💜 Take a breath. You don't have to figure everything out at once.";
  }

  if (text.includes("happy") || text.includes("great")) {
    return "That is wonderful! ✨ I hope you get many more moments like this!";
  }

  if (text.includes("joke") || text.includes("funny")) {
    return "Why did the computer go to the doctor? Because it had a virus! 😂";
  }

  if (text.includes("study") || text.includes("exam")) {
    return "You've got this! 📚 Break your work into small tasks, take short breaks, and keep going.";
  }

  if (text.includes("name")) {
    return `I'm ${companion.name}, your virtual companion in JOYVERSE! 💫`;
  }

  if (text.includes("thank")) {
    return "You're always welcome! 💜 I'm glad we had this conversation.";
  }

  return "That's interesting! 😊 Tell me a little more. I'd love to hear your thoughts!";
}

export default function Friendverse() {
  const [selected, setSelected] = useState(companions[0]);
  const [messages, setMessages] = useState([
    { sender: "bot", text: companions[0].greeting }
  ]);
  const [message, setMessage] = useState("");

  function chooseCompanion(companion) {
    setSelected(companion);
    setMessages([{ sender: "bot", text: companion.greeting }]);
  }

  function sendMessage(event) {
    event.preventDefault();

    const trimmed = message.trim();
    if (!trimmed) return;

    setMessages((previous) => [
      ...previous,
      { sender: "user", text: trimmed }
    ]);

    setMessage("");

    const reply = getReply(trimmed, selected);

    setTimeout(() => {
      setMessages((previous) => [
        ...previous,
        { sender: "bot", text: reply }
      ]);
    }, 500);
  }

  function clearChat() {
    setMessages([{ sender: "bot", text: selected.greeting }]);
  }

  return (
    <section className="universe-page friendverse-page">
      <div className="friend-hero">
        <div className="friend-hero-icon">
          <Bot size={30} />
        </div>
        <div>
          <span className="section-eyebrow">YOUR VIRTUAL FRIENDS</span>
          <h1>FRIENDVERSE</h1>
          <p>Good conversations. Positive moments. Friendly connections.</p>
        </div>
      </div>

      <div className="friend-layout">
        <aside className="friend-sidebar">
          <div className="friend-sidebar-heading">
            <h3>Your Companions</h3>
            <span>{companions.length}</span>
          </div>

          {companions.map((companion) => (
            <button
              key={companion.id}
              className={`companion-card ${
                selected.id === companion.id ? "active" : ""
              }`}
              onClick={() => chooseCompanion(companion)}
            >
              <span
                className="companion-avatar"
                style={{ background: companion.color }}
              >
                {companion.emoji}
              </span>
              <span className="companion-info">
                <strong>{companion.name}</strong>
                <small>{companion.role}</small>
              </span>
              <span className="companion-status" />
            </button>
          ))}
        </aside>

        <div className="friend-chat">
          <div className="friend-chat-header">
            <div className="friend-chat-profile">
              <span
                className="companion-avatar large"
                style={{ background: selected.color }}
              >
                {selected.emoji}
              </span>
              <div>
                <h3>{selected.name}</h3>
                <p><span className="online-dot" /> Available to chat</p>
              </div>
            </div>

            <button
              className="friend-clear-button"
              onClick={clearChat}
              title="Clear conversation"
            >
              <RefreshCw size={17} />
            </button>
          </div>

          <div className="friend-messages">
            {messages.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`friend-message ${item.sender}`}
              >
                {item.sender === "bot" && (
                  <span
                    className="message-avatar"
                    style={{ background: selected.color }}
                  >
                    {selected.emoji}
                  </span>
                )}
                <div className="message-bubble">{item.text}</div>
              </motion.div>
            ))}
          </div>

          <form className="friend-input-area" onSubmit={sendMessage}>
            <input
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder={`Message ${selected.name}...`}
              maxLength={500}
            />
            <button type="submit" disabled={!message.trim()}>
              <Send size={18} />
            </button>
          </form>

          <div className="friend-chat-footer">
            <ShieldCheck size={14} />
            <span>Friendly demo chat · Messages stay in this session</span>
          </div>
        </div>
      </div>

      <div className="friend-note">
        <Sparkles size={18} />
        <span>
          These companions use demo responses, not a live AI service.
          Never share passwords or private information in chat.
        </span>
      </div>
    </section>
  );
}
