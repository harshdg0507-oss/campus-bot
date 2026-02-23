import { useState, useRef, useEffect } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    {
      role: "bot",
      text: "👋 Welcome to Campus Bot! Ask me about exams, events, departments, hostel, library or timings."
    }
  ]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const newChat = [...chat, { role: "user", text: message }];
    setChat(newChat);
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });

      const data = await response.json();

      setChat([
        ...newChat,
        { role: "bot", text: data.reply }
      ]);
    } catch (error) {
      setChat([
        ...newChat,
        { role: "bot", text: "⚠️ Server error. Please try again later." }
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900 flex flex-col items-center p-6">

      {/* Header */}
      <div className="text-center text-white mb-6">
        <h1 className="text-4xl font-bold">🎓 Campus Bot</h1>
        <p className="text-gray-300 mt-2">
          Your Smart College Assistant
        </p>
      </div>

      {/* Chat Container */}
      <div className="w-full max-w-3xl bg-white/10 backdrop-blur-lg rounded-2xl shadow-xl flex flex-col overflow-hidden">

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">

          {chat.map((msg, index) => (
            <div
              key={index}
              className={`p-3 rounded-xl max-w-lg ${
                msg.role === "user"
                  ? "bg-indigo-600 text-white ml-auto"
                  : "bg-white text-gray-800"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="bg-white text-gray-800 p-3 rounded-xl max-w-lg">
              ⏳ Typing...
            </div>
          )}

          <div ref={chatEndRef}></div>
        </div>

        {/* Suggestions */}
        <div className="flex flex-wrap gap-2 p-4 bg-white/5 border-t border-white/10">
          <button
            onClick={() => setMessage("When are exams?")}
            className="px-3 py-1 bg-white/20 text-white rounded-full hover:bg-white/30 transition"
          >
            Exams
          </button>
          <button
            onClick={() => setMessage("Upcoming events?")}
            className="px-3 py-1 bg-white/20 text-white rounded-full hover:bg-white/30 transition"
          >
            Events
          </button>
          <button
            onClick={() => setMessage("Where is CSE department?")}
            className="px-3 py-1 bg-white/20 text-white rounded-full hover:bg-white/30 transition"
          >
            CSE Dept
          </button>
        </div>

        {/* Input */}
        <div className="flex p-4 bg-white/10 border-t border-white/10">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your question..."
            className="flex-1 p-3 rounded-lg bg-white/20 text-white placeholder-gray-300 focus:outline-none"
          />
          <button
            onClick={sendMessage}
            className="ml-3 px-6 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            Send
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;