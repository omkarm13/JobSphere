import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  Building2,
  MapPin,
  Briefcase,
  Calendar,
  DollarSign,
  GraduationCap,
  Upload,
  CheckCircle2,
  Loader2,
  X,
} from "lucide-react";

export default function JobDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { role } = useAuth();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [resumeFile, setResumeFile] = useState(null);
  const [coverLetterFile, setCoverLetterFile] = useState(null);
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobPost/getJob/${id}`);
        setJob(data);
      } catch (err) {
        toast.error(err.response?.data?.message || "Job not found");
        navigate("/jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, navigate]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!resumeFile) {
      toast.error("Please attach your resume");
      return;
    }

    const formData = new FormData();
    formData.append("jobId", id);
    formData.append("resume", resumeFile);
    if (coverLetterFile) {
      formData.append("coverLetter", coverLetterFile);
    }

    setApplying(true);
    try {
      const { data } = await api.post("/application/apply", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      toast.success(data.message || "Application submitted!");
      setShowApplyModal(false);
      navigate("/applications");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to submit application");
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading job details..." />;
  if (!job) return null;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link
        to="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-indigo-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Jobs
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="p-6 sm:p-8 border-b border-slate-100 bg-gradient-to-br from-indigo-50/60 via-white to-white">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
              <Building2 className="w-4 h-4" />
              {job.company?.companyName || job.createdBy?.name || "Verified Company"}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {job.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 mt-4 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200">
                <MapPin className="w-3.5 h-3.5 text-indigo-500" />
                {job.location?.type}
                {job.location?.city ? ` · ${job.location.city}` : ""}
                {job.location?.country ? `, ${job.location.country}` : ""}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-slate-200">
                <Briefcase className="w-3.5 h-3.5 text-indigo-500" />
                {job.jobType} · {job.industry}
              </span>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-8">
            <div>
              <h2 className="text-base font-bold text-slate-900 mb-3">
                Role Description
              </h2>
              <p className="text-slate-600 text-sm leading-relaxed whitespace-pre-line">
                {job.description}
              </p>
            </div>

            <div>
              <h2 className="text-base font-bold text-slate-900 mb-3">
                Required Skills
              </h2>
              <div className="flex flex-wrap gap-2">
                {job.skills?.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-700 text-xs font-semibold border border-indigo-100"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {job.eligibility?.education?.length > 0 && (
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  Education Requirements
                </h2>
                <div className="space-y-2">
                  {job.eligibility.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 text-sm text-slate-700"
                    >
                      <span className="font-semibold">
                        {Array.isArray(edu.degree)
                          ? edu.degree.join(", ")
                          : edu.degree}
                      </span>
                      {edu.field?.length > 0 && ` in ${edu.field.join(", ")}`}
                      {edu.minPercentage?.length > 0 &&
                        ` · Min ${edu.minPercentage.join("/")}%`}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sticky Sidebar */}
        <div className="space-y-5">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 space-y-5 lg:sticky lg:top-24">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <DollarSign className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Compensation
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {job.compensation?.salary?.min
                      ? `${job.compensation.salary.min.toLocaleString()} – ${
                          job.compensation.salary.max?.toLocaleString() || "Open"
                        }`
                      : "Competitive"}
                    {job.compensation?.isNegotiable ? " (Negotiable)" : ""}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                  <Briefcase className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Experience &amp; Hiring
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {job.eligibility?.hiringFor || "All"}
                    {job.eligibility?.minExperience !== undefined &&
                      ` (${job.eligibility.minExperience}${
                        job.eligibility.maxExperience
                          ? `–${job.eligibility.maxExperience}`
                          : "+"
                      } yrs)`}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center shrink-0">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Deadline
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    {new Date(job.deadline).toLocaleDateString()}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Status
                  </p>
                  <p className="text-sm font-bold text-emerald-700">
                    {job.status}
                  </p>
                </div>
              </div>
            </div>

            {role === "seeker" &&
              (job.status === "Published" ? (
                <button
                  onClick={() => setShowApplyModal(true)}
                  className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all cursor-pointer"
                >
                  Apply for this Role
                </button>
              ) : (
                <div className="w-full py-2.5 rounded-xl bg-rose-50 text-rose-700 border border-rose-200 text-xs font-semibold text-center">
                  Applications Closed
                </div>
              ))}
          </div>
        </div>
      </div>

      {/* Apply Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-7 shadow-xl relative">
            <button
              onClick={() => setShowApplyModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-xl font-bold text-slate-900 mb-1 pr-6">
              Apply for {job.title}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Upload your resume to submit your application and compute your ATS match score.
            </p>

            <form onSubmit={handleApply} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Resume (PDF / DOCX) *
                </label>
                <label className="flex items-center justify-center gap-2 px-4 py-5 border-2 border-dashed border-slate-200 rounded-2xl hover:border-indigo-400 cursor-pointer bg-slate-50/70 transition-colors">
                  <Upload className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm text-slate-600 truncate">
                    {resumeFile ? resumeFile.name : "Choose resume file"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    required
                    className="hidden"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Cover Letter (Optional)
                </label>
                <label className="flex items-center justify-center gap-2 px-4 py-3.5 border border-dashed border-slate-200 rounded-2xl hover:border-indigo-400 cursor-pointer bg-slate-50/70 transition-colors">
                  <Upload className="w-4 h-4 text-slate-500" />
                  <span className="text-sm text-slate-600 truncate">
                    {coverLetterFile
                      ? coverLetterFile.name
                      : "Choose cover letter (optional)"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    className="hidden"
                    onChange={(e) =>
                      setCoverLetterFile(e.target.files?.[0] || null)
                    }
                  />
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowApplyModal(false)}
                  className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={applying}
                  className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold flex items-center gap-2 disabled:opacity-60 cursor-pointer"
                >
                  {applying && <Loader2 className="w-4 h-4 animate-spin" />}
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
