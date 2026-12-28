import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import { INDUSTRIES } from "../constants/options";
import toast from "react-hot-toast";
import { User, Building2, Loader2, KeyRound, Briefcase, ArrowRight } from "lucide-react";

export default function RegisterPage() {
  const [roleTab, setRoleTab] = useState("seeker");
  const [step, setStep] = useState(1);
  const [otpToken, setOtpToken] = useState("");
  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [seekerForm, setSeekerForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [recruiterForm, setRecruiterForm] = useState({
    companyName: "",
    email: "",
    phone: "",
    website: "",
    industry: INDUSTRIES[0],
    location: "",
    password: "",
  });

  const { loginSuccess } = useAuth();
  const navigate = useNavigate();

  const handleRequestOtp = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (roleTab === "seeker") {
        const { data } = await api.post("/user/register", seekerForm);
        setOtpToken(data.token);
        setStep(2);
        toast.success(data.message || "OTP sent to your email!");
      } else {
        const { data } = await api.post("/recruiter/register", recruiterForm);
        setOtpToken(data.token);
        setStep(2);
        toast.success(data.message || "OTP sent to your email!");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Registration failed");
    } finally {
      setSubmitting(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (roleTab === "seeker") {
        const { data } = await api.post(`/user/verify/${otpToken}`, { otp });
        loginSuccess(data.user, "seeker");
        toast.success(data.message || "Account created!");
        navigate("/profile");
      } else {
        const { data } = await api.post(`/recruiter/verify/${otpToken}`, {
          otp,
        });
        toast.success(
          data.message ||
            "Recruiter registered! Please wait for admin approval before signing in."
        );
        navigate("/login");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed");
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm transition-all";

  return (
    <div className="min-h-[calc(100vh-8rem)] relative flex items-center justify-center px-4 py-12 bg-slate-50">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/60 via-transparent to-transparent"
      />
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200/90 shadow-lg shadow-slate-200/50 p-8 sm:p-9">
        <div className="text-center mb-7">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white mx-auto mb-4 shadow-sm">
            <Briefcase className="w-5 h-5" />
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            {step === 1 ? "Create your account" : "Verify your email"}
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            {step === 1
              ? "Join JobSphere as a Job Seeker or Recruiter"
              : "Enter the 6-digit verification code sent to your inbox"}
          </p>
        </div>

        {step === 1 && (
          <>
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 rounded-2xl mb-6">
              <button
                type="button"
                onClick={() => setRoleTab("seeker")}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  roleTab === "seeker"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <User className="w-4 h-4" />
                Job Seeker
              </button>
              <button
                type="button"
                onClick={() => setRoleTab("recruiter")}
                className={`flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  roleTab === "recruiter"
                    ? "bg-white text-indigo-600 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Building2 className="w-4 h-4" />
                Recruiter
              </button>
            </div>

            <form onSubmit={handleRequestOtp} className="space-y-4">
              {roleTab === "seeker" ? (
                <>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={seekerForm.name}
                      onChange={(e) =>
                        setSeekerForm({ ...seekerForm, name: e.target.value })
                      }
                      placeholder="Alex Johnson"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={seekerForm.email}
                      onChange={(e) =>
                        setSeekerForm({ ...seekerForm, email: e.target.value })
                      }
                      placeholder="alex@example.com"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={seekerForm.password}
                      onChange={(e) =>
                        setSeekerForm({
                          ...seekerForm,
                          password: e.target.value,
                        })
                      }
                      placeholder="Create a strong password"
                      className={inputClass}
                    />
                  </div>
                </>
              ) : (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        required
                        value={recruiterForm.companyName}
                        onChange={(e) =>
                          setRecruiterForm({
                            ...recruiterForm,
                            companyName: e.target.value,
                          })
                        }
                        placeholder="Acme Corp"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                        Work Email
                      </label>
                      <input
                        type="email"
                        required
                        value={recruiterForm.email}
                        onChange={(e) =>
                          setRecruiterForm({
                            ...recruiterForm,
                            email: e.target.value,
                          })
                        }
                        placeholder="hr@acme.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        value={recruiterForm.phone}
                        onChange={(e) =>
                          setRecruiterForm({
                            ...recruiterForm,
                            phone: e.target.value,
                          })
                        }
                        placeholder="+1 555 0199"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                        Location
                      </label>
                      <input
                        type="text"
                        required
                        value={recruiterForm.location}
                        onChange={(e) =>
                          setRecruiterForm({
                            ...recruiterForm,
                            location: e.target.value,
                          })
                        }
                        placeholder="San Francisco, CA"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                        Industry
                      </label>
                      <select
                        value={recruiterForm.industry}
                        onChange={(e) =>
                          setRecruiterForm({
                            ...recruiterForm,
                            industry: e.target.value,
                          })
                        }
                        className={inputClass}
                      >
                        {INDUSTRIES.map((ind) => (
                          <option key={ind} value={ind}>
                            {ind}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                        Website (optional)
                      </label>
                      <input
                        type="url"
                        value={recruiterForm.website}
                        onChange={(e) =>
                          setRecruiterForm({
                            ...recruiterForm,
                            website: e.target.value,
                          })
                        }
                        placeholder="https://acme.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                      Password
                    </label>
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={recruiterForm.password}
                      onChange={(e) =>
                        setRecruiterForm({
                          ...recruiterForm,
                          password: e.target.value,
                        })
                      }
                      placeholder="Create a strong password"
                      className={inputClass}
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer mt-2"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    Send Verification OTP
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          </>
        )}

        {step === 2 && (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                6-Digit OTP Code
              </label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="Enter 6-digit OTP"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm tracking-[0.25em] font-semibold text-center"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              Verify &amp; Complete Registration
            </button>

            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full py-2 text-sm font-medium text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              Back to details
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-slate-600">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
