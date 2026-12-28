import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { STATUS_COLORS } from "../constants/options";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import { Video, CheckCircle2, Calendar, ArrowRight } from "lucide-react";

export default function InterviewsListPage() {
  const { role } = useAuth();
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInterviews = async () => {
      try {
        const endpoint =
          role === "recruiter"
            ? "/interview/recruiter-interviews"
            : "/interview/candidate-interviews";
        const { data } = await api.get(endpoint);
        setInterviews(Array.isArray(data) ? data : []);
      } catch (err) {
        toast.error(err.response?.data?.error || "Failed to load interviews");
      } finally {
        setLoading(false);
      }
    };
    fetchInterviews();
  }, [role]);

  const markCompleted = async (interviewId) => {
    try {
      await api.put(`/interview/update-status/${interviewId}`, {
        status: "Completed",
      });
      setInterviews((prev) =>
        prev.map((i) =>
          i.interviewId === interviewId ? { ...i, status: "Completed" } : i
        )
      );
      toast.success("Interview marked as completed");
    } catch {
      toast.error("Failed to update interview status");
    }
  };

  if (loading) return <LoadingSpinner text="Loading interviews..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
            Live Coding Rooms
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Scheduled Interviews
          </h1>
          <p className="text-slate-500 mt-1 text-sm">
            Join real-time collaborative coding interviews with integrated notes and chat
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {interviews.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center">
            <Video className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              No interviews scheduled
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              {role === "recruiter"
                ? "Schedule an interview from the Applicants page."
                : "When a recruiter schedules an interview, it will appear here."}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {interviews.map((item) => (
              <div
                key={item._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-200 transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <h2 className="text-lg font-bold text-slate-900">
                      {item.jobId?.title || "Technical Interview"}
                    </h2>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        STATUS_COLORS[item.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mt-1">
                    {role === "recruiter"
                      ? `Candidate: ${item.candidateId?.name || "Candidate"} (${
                          item.candidateId?.email || ""
                        })`
                      : `Company: ${
                          item.recruiterId?.companyName ||
                          item.recruiterId?.name ||
                          "Recruiter"
                        }`}
                  </p>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    Scheduled {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <div className="flex items-center gap-2.5">
                  {role === "recruiter" && item.status !== "Completed" && (
                    <button
                      onClick={() => markCompleted(item.interviewId)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      Mark Completed
                    </button>
                  )}
                  <Link
                    to={`/interview/${item.interviewId}`}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs"
                  >
                    <Video className="w-3.5 h-3.5" />
                    Join Room
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
