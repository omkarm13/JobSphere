import { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { io } from "socket.io-client";
import Editor from "@monaco-editor/react";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import {
  Send,
  Code2,
  FileText,
  MessageSquare,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";

const LANGUAGES = ["javascript", "python", "typescript", "java", "cpp"];

export default function InterviewRoomPage() {
  const { interviewId } = useParams();
  const { user, role } = useAuth();

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);

  const [code, setCode] = useState("// Write your solution here...\n");
  const [language, setLanguage] = useState("javascript");
  const [notes, setNotes] = useState("");
  const [messages, setMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");

  const socketRef = useRef(null);
  const senderName = user?.name || user?.companyName || user?.email || "Guest";

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const { data } = await api.get(`/interview/details/${interviewId}`);
        setDetails(data);
      } catch {
        toast.error("Could not load interview details");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [interviewId]);

  useEffect(() => {
    const socket = io("/", { transports: ["websocket", "polling"] });
    socketRef.current = socket;

    socket.emit("join-room", interviewId);

    socket.on("code-update", (newCode) => {
      setCode(newCode);
    });

    socket.on("language-change", (newLang) => {
      setLanguage(newLang);
    });

    socket.on("notes-update", (newNotes) => {
      setNotes(newNotes);
    });

    socket.on("chat-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.disconnect();
    };
  }, [interviewId]);

  const handleCodeChange = (val) => {
    const updated = val ?? "";
    setCode(updated);
    socketRef.current?.emit("code-update", { interviewId, code: updated });
  };

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    socketRef.current?.emit("language-change", {
      interviewId,
      language: newLang,
    });
  };

  const handleNotesChange = (e) => {
    const updated = e.target.value;
    setNotes(updated);
    socketRef.current?.emit("notes-update", { interviewId, notes: updated });
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    socketRef.current?.emit("chat-message", {
      interviewId,
      message: chatInput.trim(),
      sender: senderName,
    });
    setChatInput("");
  };

  const handleComplete = async () => {
    try {
      await api.put(`/interview/update-status/${interviewId}`, {
        status: "Completed",
      });
      setDetails((prev) => ({ ...prev, status: "Completed" }));
      toast.success("Interview marked as completed");
    } catch {
      toast.error("Failed to update status");
    }
  };

  if (loading) return <LoadingSpinner text="Joining interview room..." />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Top Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 px-5 py-4 mb-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link
            to="/interviews"
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-600"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-lg font-bold text-slate-900">
              {details?.jobTitle || "Live Coding Interview"}
            </h1>
            <p className="text-xs text-slate-500">
              Candidate: {details?.candidateName || "Candidate"} · Status:{" "}
              <span className="font-semibold text-indigo-600">
                {details?.status || "Scheduled"}
              </span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700"
          >
            {LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang.toUpperCase()}
              </option>
            ))}
          </select>

          {role === "recruiter" && details?.status !== "Completed" && (
            <button
              onClick={handleComplete}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4" />
              Complete Interview
            </button>
          )}
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Collaborative Monaco Editor */}
        <div className="lg:col-span-2 bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 shadow-sm">
          <div className="px-4 py-2.5 bg-slate-800/80 border-b border-slate-700 flex items-center gap-2 text-xs font-semibold text-slate-200">
            <Code2 className="w-4 h-4 text-indigo-400" />
            Collaborative Code Editor ({language})
          </div>
          <Editor
            height="540px"
            language={language}
            theme="vs-dark"
            value={code}
            onChange={handleCodeChange}
            options={{
              minimap: { enabled: false },
              fontSize: 14,
              automaticLayout: true,
              scrollBeyondLastLine: false,
            }}
          />
        </div>

        {/* Notes & Chat */}
        <div className="flex flex-col gap-5">
          {/* Shared Notes */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              Shared Notes
            </div>
            <textarea
              rows={6}
              value={notes}
              onChange={handleNotesChange}
              placeholder="Write shared problem statements, hints, or feedback..."
              className="w-full p-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
            />
          </div>

          {/* Live Chat */}
          <div className="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col h-[310px]">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-800 mb-3">
              <MessageSquare className="w-4 h-4 text-indigo-600" />
              Live Chat
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 mb-3 pr-1">
              {messages.length === 0 ? (
                <p className="text-xs text-slate-400 text-center mt-8">
                  No messages yet. Say hello!
                </p>
              ) : (
                messages.map((m, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-xl text-xs ${
                      m.sender === senderName
                        ? "bg-indigo-50 text-indigo-900 ml-6"
                        : "bg-slate-100 text-slate-800 mr-6"
                    }`}
                  >
                    <span className="font-bold block mb-0.5">{m.sender}</span>
                    <span>{m.message}</span>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
