import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import { useAuth } from "../../context/AuthContext";
import { STATUS_COLORS } from "../../constants/options";
import LoadingSpinner from "../../components/LoadingSpinner";
import {
  Briefcase,
  Users,
  Video,
  PlusCircle,
  CheckCircle2,
  ArrowRight,
  Building2,
} from "lucide-react";

export default function RecruiterDashboardPage() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [applicants, setApplicants] = useState([]);
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [jobsRes, appsRes, intRes] = await Promise.allSettled([
          api.get("/jobPost/myJob"),
          api.get("/application/getAll"),
          api.get("/interview/recruiter-interviews"),
        ]);

        if (jobsRes.status === "fulfilled") {
          setJobs(jobsRes.value.data.posts || []);
        }
        if (appsRes.status === "fulfilled") {
          setApplicants(
            Array.isArray(appsRes.value.data) ? appsRes.value.data : []
          );
        }
        if (intRes.status === "fulfilled") {
          setInterviews(
            Array.isArray(intRes.value.data) ? intRes.value.data : []
          );
        }
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  if (loading) return <LoadingSpinner text="Loading recruiter dashboard..." />;

  const publishedCount = jobs.filter((j) => j.status === "Published").length;
  const scheduledInterviews = interviews.filter(
    (i) => i.status === "Scheduled"
  );

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-13 h-13 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Recruiter Workspace
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {user?.companyName || "Recruiter"} Dashboard
              </h1>
              <p className="text-slate-500 text-sm">
                {user?.industry} · {user?.location}
              </p>
            </div>
          </div>
          <Link
            to="/recruiter/post-job"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs self-start sm:self-auto"
          >
            <PlusCircle className="w-4 h-4" />
            Post New Job
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Company Profile Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-5 text-sm text-slate-600">
            <span>
              <strong className="text-slate-900">Email:</strong> {user?.email}
            </span>
            {user?.phone && (
              <span>
                <strong className="text-slate-900">Phone:</strong> {user.phone}
              </span>
            )}
            {user?.website && (
              <a
                href={user.website}
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 hover:underline font-semibold"
              >
                {user.website}
              </a>
            )}
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-semibold">
            <CheckCircle2 className="w-3.5 h-3.5" />
            {user?.isVerifiedByAdmin ? "Admin Verified" : "Verification Pending"}
          </span>
        </div>

        {/* Clickable Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <Link
            to="/recruiter/jobs"
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-indigo-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wide mb-3">
              <span>Total Jobs</span>
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">{jobs.length}</p>
          </Link>

          <Link
            to="/recruiter/jobs"
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-emerald-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wide mb-3">
              <span>Published</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">
              {publishedCount}
            </p>
          </Link>

          <Link
            to="/recruiter/applicants"
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-violet-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wide mb-3">
              <span>Total Applicants</span>
              <div className="w-8 h-8 rounded-lg bg-violet-50 text-violet-600 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">
              {applicants.length}
            </p>
          </Link>

          <Link
            to="/interviews"
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:border-amber-300 hover:shadow-sm transition-all"
          >
            <div className="flex items-center justify-between text-slate-500 text-xs font-semibold uppercase tracking-wide mb-3">
              <span>Interviews</span>
              <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                <Video className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-extrabold text-slate-900">
              {interviews.length}
            </p>
          </Link>
        </div>

        {/* Quick Sections */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">
                Recent Job Posts
              </h2>
              <Link
                to="/recruiter/jobs"
                className="text-xs font-semibold text-indigo-600 flex items-center gap-1 hover:underline"
              >
                View all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {jobs.length === 0 ? (
              <p className="text-sm text-slate-500">No jobs posted yet.</p>
            ) : (
              <div className="space-y-3">
                {jobs.slice(0, 4).map((job) => (
                  <Link
                    key={job._id}
                    to={`/recruiter/jobs/${job._id}/applicants`}
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/60 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">
                        {job.title}
                      </p>
                      <p className="text-xs text-slate-500">
                        {job.jobType} · {job.location?.type}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        STATUS_COLORS[job.status] ||
                        "bg-white border-slate-200 text-slate-700"
                      }`}
                    >
                      {job.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">
                Recent Applicants
              </h2>
              <Link
                to="/recruiter/applicants"
                className="text-xs font-semibold text-indigo-600 flex items-center gap-1 hover:underline"
              >
                Manage all <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            {applicants.length === 0 ? (
              <p className="text-sm text-slate-500">
                No applications received yet.
              </p>
            ) : (
              <div className="space-y-3">
                {applicants.slice(0, 4).map((app) => (
                  <Link
                    key={app._id}
                    to="/recruiter/applicants"
                    className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 hover:bg-slate-100/80 border border-slate-200/60 transition-colors"
                  >
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">
                        {app.applicant?.name || "Candidate"}
                      </p>
                      <p className="text-xs text-slate-500">
                        Applied for {app.job?.title || "Role"}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                        STATUS_COLORS[app.status] ||
                        "bg-indigo-50 text-indigo-700 border-indigo-200"
                      }`}
                    >
                      {app.status}
                    </span>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Scheduled Interviews */}
        {scheduledInterviews.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-slate-900">
                Upcoming Scheduled Interviews
              </h2>
              <Link
                to="/interviews"
                className="text-xs font-semibold text-indigo-600 flex items-center gap-1 hover:underline"
              >
                All interviews <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {scheduledInterviews.slice(0, 4).map((item) => (
                <div
                  key={item._id}
                  className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200/60 gap-3"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-slate-900 text-sm truncate">
                      {item.jobId?.title || "Technical Interview"}
                    </p>
                    <p className="text-xs text-slate-500 truncate">
                      {item.candidateId?.name || "Candidate"}
                    </p>
                  </div>
                  <Link
                    to={`/interview/${item.interviewId}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shrink-0"
                  >
                    <Video className="w-3.5 h-3.5" />
                    Join
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
