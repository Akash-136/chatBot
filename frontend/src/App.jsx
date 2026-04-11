import { useState, useRef, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [messages, setMessages] = useState([
    { role: "bot", text: "Hello! Ask me anything about Data Structures & Algorithms 👋" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const msg = input.trim();
    if (!msg || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text: msg }]);
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:3000/chat", { message: msg })
      .catch((error)=>{console.log(error);
      });
      setMessages((prev) => [...prev, { role: "bot", text: res.data.reply }]);
    } catch (err) {
      setMessages((prev) => [...prev, { role: "bot", text: "Error. Please try again." }]);
    }

    setLoading(false);
  };

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-950 text-white font-mono">

      <div className="flex items-center gap-3 px-6 py-4 border-b border-gray-800 bg-gray-900">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-xs font-bold">
          DSA
        </div>
        <div>
          <p className="text-sm font-semibold">DSA Instructor</p>
          <p className="text-xs text-gray-400">Powered by Gemini</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span className="text-xs text-gray-400">Online</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
        {messages.map((msg, i) => (
          <div key={i} className={`flex items-start gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            <div className={`w-7 h-7 rounded-md flex items-center justify-center text-xs font-bold shrink-0 mt-1
              ${msg.role === "user" ? "bg-blue-500 text-white" : "bg-emerald-500 text-white"}`}>
              {msg.role === "user" ? "U" : "AI"}
            </div>

            <div className={`max-w-[75%] px-4 py-3 rounded-xl text-sm leading-relaxed whitespace-pre-wrap
              ${msg.role === "user"
                ? "bg-blue-600 text-white rounded-tr-none"
                : "bg-gray-800 text-gray-100 rounded-tl-none"}`}>
              {msg.text}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-md bg-emerald-500 flex items-center justify-center text-xs font-bold shrink-0 mt-1">
              AI
            </div>
            <div className="bg-gray-800 px-4 py-3 rounded-xl rounded-tl-none flex gap-1 items-center">
              {[0, 1, 2].map((i) => (
                <span key={i} className="w-2 h-2 rounded-full bg-emerald-400 animate-bounce"
                  style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>
      <div className="px-4 py-4 border-t border-gray-800 bg-gray-900 flex gap-3 items-end">
        <textarea
          rows={1}
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            e.target.style.height = "auto";
            e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
          }}
          onKeyDown={handleKey}
          placeholder="Ask a DSA question..."
          className="flex-1 resize-none bg-gray-800 text-white text-sm rounded-xl px-4 py-3 outline-none border border-gray-700 focus:border-emerald-500 placeholder-gray-500 transition min-h-[44px] max-h-[120px]"
        />
        <button
          onClick={sendMessage}
          disabled={loading || !input.trim()}
          className="w-11 h-11 rounded-xl bg-emerald-500 hover:bg-emerald-600 disabled:bg-gray-700 disabled:cursor-not-allowed flex items-center justify-center transition shrink-0"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2"
            strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>

    </div>
  );
}
