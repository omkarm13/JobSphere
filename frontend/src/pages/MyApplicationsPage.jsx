import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { STATUS_COLORS } from "../constants/options";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import {
  FileText,
  ExternalLink,
  Trash2,
  Award,
  Calendar,
  Briefcase,
  Eye,
  X,
  Video,
} from "lucide-react";

export default function MyApplicationsPage() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);

  const fetchApplications = async () => {
    try {
      const { data } = await api.get("/application/getapplications");
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.response?.status === 404) {
        setApplications([]);
      } else {
        toast.error(
          err.response?.data?.message || "Failed to load applications"
        );
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApplications();
  }, []);

  const handleWithdraw = async (id) => {
    if (!window.confirm("Withdraw this job application?")) return;
    try {
      const { data } = await api.delete(`/application/withdraw/${id}`);
      toast.success(data.message || "Application withdrawn");
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to withdraw application"
      );
    }
  };

  const handleViewDetails = async (id) => {
    try {
      const { data } = await api.get(`/application/getapplications/${id}`);
      setSelectedApp(data.application);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load details");
    }
  };

  if (loading) return <LoadingSpinner text="Loading your applications..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
              Application Tracker
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              My Applications
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              Track your application statuses, ATS scores, and scheduled interviews
            </p>
          </div>
          <Link
            to="/jobs"
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs self-start sm:self-auto"
          >
            Browse Open Jobs
          </Link>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {applications.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              No applications yet
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Start applying to open roles to track your progress here.
            </p>
            <Link
              to="/jobs"
              className="mt-5 inline-block px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold"
            >
              Explore Jobs
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {applications.map((app) => (
              <div
                key={app._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-200 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Link
                      to={`/jobs/${app.job?._id}`}
                      className="text-lg font-bold text-slate-900 hover:text-indigo-600 transition-colors"
                    >
                      {app.job?.title || "Job Position"}
                    </Link>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        STATUS_COLORS[app.status] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {app.status}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Applied{" "}
                      {new Date(app.appliedAt || app.createdAt).toLocaleDateString()}
                    </span>
                    {app.atsScore !== null && app.atsScore !== undefined && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-indigo-50 font-semibold text-indigo-700">
                        <Award className="w-3.5 h-3.5" />
                        ATS Score: {app.atsScore}%
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => handleViewDetails(app._id)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Details
                  </button>
                  {app.resume && (
                    <a
                      href={app.resume}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-700"
                    >
                      <FileText className="w-3.5 h-3.5" />
                      Resume
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  {app.status === "Interview" && (
                    <Link
                      to="/interviews"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Interviews
                    </Link>
                  )}
                  <button
                    onClick={() => handleWithdraw(app._id)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-semibold cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Withdraw
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-xl relative">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-slate-900 pr-6">
              {selectedApp.job?.title || "Application Details"}
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              Status:{" "}
              <span className="font-semibold text-indigo-600">
                {selectedApp.status}
              </span>
              {selectedApp.atsScore !== null &&
              selectedApp.atsScore !== undefined
                ? ` · ATS Score: ${selectedApp.atsScore}%`
                : ""}
            </p>
            {selectedApp.job?.description && (
              <p className="text-xs text-slate-600 mt-4 line-clamp-4 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-100">
                {selectedApp.job.description}
              </p>
            )}
            <div className="flex gap-3 mt-5">
              {selectedApp.resume && (
                <a
                  href={selectedApp.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-center text-xs font-semibold"
                >
                  View Submitted Resume
                </a>
              )}
              {selectedApp.coverLetter && (
                <a
                  href={selectedApp.coverLetter}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-center text-xs font-semibold"
                >
                  View Cover Letter
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
