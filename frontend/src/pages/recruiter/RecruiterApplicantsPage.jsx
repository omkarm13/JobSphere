import { useEffect, useState, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { APPLICATION_STATUSES, STATUS_COLORS } from "../../constants/options";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";
import { FileText, ExternalLink, Video, Award, Users, Eye, X } from "lucide-react";

export default function RecruiterApplicantsPage() {
  const { jobId } = useParams();
  const navigate = useNavigate();
  const [applications, setApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [schedulingId, setSchedulingId] = useState(null);
  const [selectedApp, setSelectedApp] = useState(null);

  const fetchApplicants = useCallback(async () => {
    setLoading(true);
    try {
      let endpoint = "/application/getAll";
      if (jobId) {
        endpoint = `/application/jobapplicants/${jobId}`;
      } else if (statusFilter) {
        endpoint = `/application/getStatus/${statusFilter}`;
      }
      const { data } = await api.get(endpoint);
      setApplications(Array.isArray(data) ? data : []);
    } catch (err) {
      if (err.response?.status === 404) {
        setApplications([]);
      } else {
        toast.error(err.response?.data?.message || "Failed to load applicants");
      }
    } finally {
      setLoading(false);
    }
  }, [jobId, statusFilter]);

  useEffect(() => {
    fetchApplicants();
  }, [fetchApplicants]);

  const handleStatusChange = async (appId, newStatus) => {
    try {
      const { data } = await api.patch(`/application/status/${appId}`, {
        status: newStatus,
      });
      toast.success(data.message || "Status updated");
      setApplications((prev) =>
        prev.map((a) => (a._id === appId ? { ...a, status: newStatus } : a))
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update status");
    }
  };

  const handleScheduleInterview = async (app) => {
    setSchedulingId(app._id);
    try {
      const { data } = await api.post("/interview/schedule-interview", {
        candidateId: app.applicant?._id,
        jobId: app.job?._id || jobId,
        applicationId: app._id,
      });
      toast.success(data.message || "Interview scheduled!");
      setApplications((prev) =>
        prev.map((a) =>
          a._id === app._id ? { ...a, status: "Interview" } : a
        )
      );
      if (data.interviewLink) {
        const parts = data.interviewLink.split("/interview/");
        if (parts[1]) {
          navigate(`/interview/${parts[1]}`);
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to schedule interview");
    } finally {
      setSchedulingId(null);
    }
  };

  const handleViewDetails = async (appId) => {
    try {
      const { data } = await api.get(`/application/jobapplicantsId/${appId}`);
      setSelectedApp(data);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load details");
    }
  };

  if (loading) return <LoadingSpinner text="Loading applicants..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
              Hiring Pipeline
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              {jobId ? "Job Applicants" : "All Applicants"}
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              Review resumes, update pipeline status, and schedule live interviews
            </p>
          </div>

          {!jobId && (
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-700"
            >
              <option value="">All Statuses</option>
              {APPLICATION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {applications.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Users className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-800">
            No applicants found
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            There are no matching applications at the moment.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div
              key={app._id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {app.applicant?.name || "Candidate"}
                  </h2>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      STATUS_COLORS[app.status] || "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {app.status}
                  </span>
                  {app.atsScore !== null && app.atsScore !== undefined && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold">
                      <Award className="w-3 h-3" />
                      ATS: {app.atsScore}%
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-600">
                  {app.applicant?.email} · Role:{" "}
                  <span className="font-medium text-slate-800">
                    {app.job?.title || "Job"}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={() => handleViewDetails(app._id)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  Details
                </button>
                {app.resume && (
                  <a
                    href={app.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    Resume
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                {app.coverLetter && (
                  <a
                    href={app.coverLetter}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-medium text-slate-700"
                  >
                    Cover Letter
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}

                <select
                  value={app.status}
                  onChange={(e) => handleStatusChange(app._id, e.target.value)}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-semibold text-slate-700"
                >
                  {APPLICATION_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                <button
                  onClick={() => handleScheduleInterview(app)}
                  disabled={schedulingId === app._id}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
                >
                  <Video className="w-3.5 h-3.5" />
                  {schedulingId === app._id
                    ? "Scheduling..."
                    : "Schedule Interview"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Application Detail Modal */}
      {selectedApp && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl relative">
            <button
              onClick={() => setSelectedApp(null)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-slate-900">
              {selectedApp.applicant?.name}
            </h3>
            <p className="text-sm text-slate-500 mt-0.5">
              {selectedApp.applicant?.email}
              {selectedApp.applicant?.phone
                ? ` · ${selectedApp.applicant.phone}`
                : ""}
            </p>

            <div className="mt-4 space-y-3 text-sm">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <p className="text-xs font-semibold text-slate-500 uppercase">
                  Applied Role
                </p>
                <p className="font-semibold text-slate-900 mt-0.5">
                  {selectedApp.job?.title}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Status
                  </p>
                  <p className="font-semibold text-indigo-700 mt-0.5">
                    {selectedApp.status}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    ATS Score
                  </p>
                  <p className="font-semibold text-emerald-700 mt-0.5">
                    {selectedApp.atsScore !== null
                      ? `${selectedApp.atsScore}%`
                      : "N/A"}
                  </p>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                {selectedApp.resume && (
                  <a
                    href={selectedApp.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded-xl bg-indigo-600 text-white text-center text-xs font-semibold"
                  >
                    Open Resume
                  </a>
                )}
                {selectedApp.coverLetter && (
                  <a
                    href={selectedApp.coverLetter}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-700 text-center text-xs font-semibold"
                  >
                    Open Cover Letter
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
