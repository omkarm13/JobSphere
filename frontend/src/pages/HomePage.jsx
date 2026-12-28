import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Briefcase,
  Sparkles,
  Code2,
  FileText,
  Compass,
  ArrowRight,
  CheckCircle2,
  Building2,
  ShieldCheck,
  Award,
  Zap,
  Users,
  Video,
  Layers,
} from "lucide-react";

export default function HomePage() {
  const { isAuthenticated, role } = useAuth();

  const features = [
    {
      icon: Sparkles,
      title: "Skill-Match Intelligence",
      description:
        "Automatically rank open roles by your real skill overlap and surface 50%+ matches first.",
      color: "bg-indigo-50 text-indigo-600 border-indigo-100",
      to: isAuthenticated ? "/recommendations" : "/register",
      cta: "View Matches",
    },
    {
      icon: Code2,
      title: "Live Coding Interviews",
      description:
        "Real-time collaborative Monaco editor, shared interview notes, and instant chat over WebSockets.",
      color: "bg-violet-50 text-violet-600 border-violet-100",
      to: isAuthenticated ? "/interviews" : "/login",
      cta: "Interview Rooms",
    },
    {
      icon: FileText,
      title: "ATS Resume Builder",
      description:
        "Build structured resumes with Modern, Classic, and Minimal templates and export clean PDFs.",
      color: "bg-emerald-50 text-emerald-600 border-emerald-100",
      to: isAuthenticated ? "/resume-builder" : "/register",
      cta: "Build Resume",
    },
    {
      icon: Compass,
      title: "AI Career Roadmap",
      description:
        "Generate step-by-step learning milestones and curated resources powered by Google Gemini.",
      color: "bg-amber-50 text-amber-600 border-amber-100",
      to: "/roadmap",
      cta: "Try AI Roadmap",
    },
  ];

  const steps = [
    {
      num: "01",
      title: "Create & Verify Your Profile",
      desc: "Sign up with OTP verification or Google OAuth. Seekers add skills & experience; companies get admin-verified.",
      icon: ShieldCheck,
    },
    {
      num: "02",
      title: "Match, Apply & Score",
      desc: "Seekers discover skill-matched roles and submit resumes with automated ATS scoring. Recruiters filter top talent.",
      icon: Zap,
    },
    {
      num: "03",
      title: "Interview in Real Time",
      desc: "Schedule interviews with one click and collaborate live in an integrated code editor, notes, and chat room.",
      icon: Video,
    },
  ];

  const renderPrimaryCTA = () => {
    if (!isAuthenticated) {
      return (
        <>
          <Link
            to="/register"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm hover:shadow transition-all"
          >
            Get Started Free
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/roadmap"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-xs transition-all"
          >
            <Compass className="w-4 h-4 text-indigo-600" />
            Try AI Roadmap
          </Link>
        </>
      );
    }

    if (role === "recruiter") {
      return (
        <>
          <Link
            to="/recruiter/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all"
          >
            Go to Recruiter Dashboard
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/recruiter/post-job"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-xs transition-all"
          >
            Post a New Job
          </Link>
        </>
      );
    }

    if (role === "admin") {
      return (
        <Link
          to="/admin/dashboard"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all"
        >
          Open Admin Panel
          <ArrowRight className="w-4 h-4" />
        </Link>
      );
    }

    return (
      <>
        <Link
          to="/jobs"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm transition-all"
        >
          Browse Open Jobs
          <ArrowRight className="w-4 h-4" />
        </Link>
        <Link
          to="/recommendations"
          className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 font-semibold text-sm border border-slate-200 shadow-xs transition-all"
        >
          <Sparkles className="w-4 h-4 text-indigo-600" />
          View Skill Matches
        </Link>
      </>
    );
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white border-b border-slate-200">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-100/70 via-transparent to-transparent"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-6">
                <Sparkles className="w-3.5 h-3.5" />
                End-to-End Career &amp; Technical Hiring Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-slate-900 leading-[1.12]">
                Hire smarter.{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 bg-clip-text text-transparent">
                  Get hired faster.
                </span>
              </h1>

              <p className="mt-5 text-lg text-slate-600 max-w-xl leading-relaxed">
                JobSphere unifies skill-matched job discovery, ATS resume
                building, Gemini AI career roadmaps, and live collaborative
                coding interviews in one seamless workspace.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                {renderPrimaryCTA()}
              </div>

              <div className="mt-10 pt-8 border-t border-slate-100 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="text-2xl font-bold text-slate-900">ATS</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Automated Resume Scoring
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">Live</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Monaco Coding Rooms
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-900">AI</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Personalized Roadmaps
                  </p>
                </div>
              </div>
            </div>

            {/* Right Interactive Product Preview */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-slate-900 p-5 shadow-2xl border border-slate-800 text-white">
                <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">
                    jobsphere.live/workspace
                  </span>
                </div>

                {/* Preview Card 1: Skill Match */}
                <div className="rounded-xl bg-slate-800/80 border border-slate-700/80 p-4 mb-3">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <p className="text-sm font-bold text-white">
                        Full Stack Engineer
                      </p>
                      <p className="text-xs text-slate-400">
                        Verified Company · Remote
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                      92% Match
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {["React", "Node.js", "MongoDB", "TypeScript"].map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded bg-slate-700 text-slate-200 text-[11px] font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Preview Card 2: Live Coding Snippet */}
                <div className="rounded-xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-slate-300">
                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                    <span className="flex items-center gap-1.5 text-indigo-400 font-semibold">
                      <Code2 className="w-3.5 h-3.5" />
                      Live Interview Room
                    </span>
                    <span className="flex items-center gap-1 text-emerald-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      Connected
                    </span>
                  </div>
                  <pre className="leading-relaxed overflow-x-auto text-[11px]">
                    <code>
                      <span className="text-violet-400">function</span>{" "}
                      <span className="text-sky-300">matchSkills</span>(user, job) {"{\n"}
                      {"  "}
                      <span className="text-violet-400">return</span> job.skills.filter(s =&gt; user.has(s));{"\n"}
                      {"}"}
                    </code>
                  </pre>
                </div>

                {/* Preview Footer Badge */}
                <div className="mt-3 flex items-center justify-between text-xs text-slate-400 px-1">
                  <span className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    ATS Resume Score: <strong className="text-white">88%</strong>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-indigo-400" />
                    2 participants active
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Capabilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-2xl mb-12">
          <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
            Platform Capabilities
          </p>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Built for every stage of the hiring journey
          </h2>
          <p className="mt-3 text-slate-600">
            From crafting an ATS-friendly resume to conducting real-time
            technical interviews, every tool works together seamlessly.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-xl border ${f.color} flex items-center justify-center mb-4`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {f.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {f.description}
                  </p>
                </div>
                <Link
                  to={f.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  {f.cta}
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white border-y border-slate-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
              Simple Workflow
            </p>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              How JobSphere works
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.num}
                  className="relative p-7 rounded-2xl bg-slate-50 border border-slate-200/80"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-extrabold text-indigo-200">
                      {s.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-indigo-600 shadow-xs">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Role Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-7 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-indigo-600 font-semibold text-sm mb-3">
                <Briefcase className="w-4 h-4" />
                For Job Seekers
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Stand out &amp; land offers
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Apply with resume &amp; instant ATS score
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Skill-matched job recommendations
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  ATS Resume Builder &amp; AI Career Roadmap
                </li>
              </ul>
            </div>
            <Link
              to={isAuthenticated ? "/jobs" : "/register"}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700"
            >
              {isAuthenticated ? "Explore Open Jobs" : "Register as Seeker"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-7 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-violet-600 font-semibold text-sm mb-3">
                <Building2 className="w-4 h-4" />
                For Recruiters
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Hire top talent faster
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Publish structured job listings in minutes
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Filter applicants by status &amp; ATS score
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Schedule &amp; host live coding interviews
                </li>
              </ul>
            </div>
            <Link
              to={role === "recruiter" ? "/recruiter/dashboard" : "/register"}
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 hover:text-violet-700"
            >
              {role === "recruiter" ? "Open Dashboard" : "Register as Recruiter"}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white rounded-2xl p-7 border border-slate-200 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-emerald-600 font-semibold text-sm mb-3">
                <Layers className="w-4 h-4" />
                Verified Ecosystem
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                Trusted &amp; secure hiring
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Admin-verified company accounts
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  OTP-secured registration &amp; password reset
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  Real-time WebSocket interview rooms
                </li>
              </ul>
            </div>
            <Link
              to="/login"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-600 hover:text-emerald-700"
            >
              Sign in to your portal
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      {!isAuthenticated && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
          <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-8 sm:p-12 text-center text-white shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold">
              Ready to accelerate your career or hiring pipeline?
            </h2>
            <p className="mt-3 text-slate-300 max-w-xl mx-auto text-sm sm:text-base">
              Join JobSphere today as a Job Seeker or verified Recruiter and
              experience modern, AI-assisted hiring.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors"
              >
                Create Free Account
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-sm border border-white/15 transition-colors"
              >
                Sign In
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
