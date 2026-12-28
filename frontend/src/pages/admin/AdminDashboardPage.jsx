import { useEffect, useState } from "react";
import api from "../../api/axios";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";
import {
  ShieldCheck,
  Building2,
  Mail,
  MapPin,
  Phone,
  Globe,
  CheckCircle2,
} from "lucide-react";

export default function AdminDashboardPage() {
  const [recruiters, setRecruiters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState(null);

  const fetchUnverified = async () => {
    try {
      const { data } = await api.get("/admin/getUnverifiedRecruiters");
      setRecruiters(data.recruiters || []);
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Failed to load unverified recruiters"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUnverified();
  }, []);

  const handleVerify = async (userId) => {
    setVerifyingId(userId);
    try {
      const { data } = await api.put(`/admin/verify-recruiter/${userId}`);
      toast.success(data.message || "Recruiter verified!");
      setRecruiters((prev) => prev.filter((r) => r._id !== userId));
    } catch (err) {
      toast.error(err.response?.data?.message || "Verification failed");
    } finally {
      setVerifyingId(null);
    }
  };

  if (loading) return <LoadingSpinner text="Loading pending recruiters..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              Administration
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              Recruiter Verification Queue
            </h1>
            <p className="text-slate-500 text-sm">
              Review and approve pending company registrations
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {recruiters.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">All caught up!</h3>
            <p className="text-sm text-slate-500 mt-1">
              There are no unverified recruiters awaiting approval.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {recruiters.map((rec) => (
              <div
                key={rec._id}
                className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-200 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Building2 className="w-5 h-5 text-indigo-600" />
                    <h2 className="text-lg font-bold text-slate-900">
                      {rec.companyName}
                    </h2>
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold">
                      Pending Approval
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      {rec.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      {rec.phone}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {rec.location}
                    </span>
                    {rec.website && (
                      <a
                        href={rec.website}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1 text-indigo-600 hover:underline font-medium"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        Website
                      </a>
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    Industry: <span className="font-medium">{rec.industry}</span>
                  </p>
                </div>

                <button
                  onClick={() => handleVerify(rec._id)}
                  disabled={verifyingId === rec._id}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold shadow-xs transition-colors disabled:opacity-60 cursor-pointer shrink-0"
                >
                  {verifyingId === rec._id
                    ? "Verifying..."
                    : "Verify & Approve"}
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
