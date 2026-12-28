import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";
import { STATUS_COLORS } from "../../constants/options";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";
import { PlusCircle, Edit, Trash2, Users, Briefcase } from "lucide-react";

export default function RecruiterJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMyJobs = async () => {
    try {
      const { data } = await api.get("/jobPost/myJob");
      setJobs(data.posts || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to load your jobs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this job post permanently?")) return;
    try {
      const { data } = await api.delete(`/jobPost/delete/${id}`);
      toast.success(data.message || "Job deleted");
      setJobs((prev) => prev.filter((j) => j._id !== id));
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete job");
    }
  };

  if (loading) return <LoadingSpinner text="Loading your job posts..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
              Job Management
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              My Job Posts
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              Manage your listings and review applicants
            </p>
          </div>
          <Link
            to="/recruiter/post-job"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            Post Job
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

      {jobs.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-slate-800">
            No job posts yet
          </h3>
          <p className="text-sm text-slate-500 mt-1">
            Create your first job listing to start receiving applications.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-lg font-bold text-slate-900">
                    {job.title}
                  </h2>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                      STATUS_COLORS[job.status] || "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {job.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  {job.jobType} · {job.location?.type} · Deadline:{" "}
                  {new Date(job.deadline).toLocaleDateString()}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Link
                  to={`/recruiter/jobs/${job._id}/applicants`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold"
                >
                  <Users className="w-3.5 h-3.5" />
                  Applicants
                </Link>
                <Link
                  to={`/recruiter/edit-job/${job._id}`}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium"
                >
                  <Edit className="w-3.5 h-3.5" />
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(job._id)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-xs font-medium cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
}
