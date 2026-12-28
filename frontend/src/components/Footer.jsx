import { Link } from "react-router-dom";
import { Briefcase } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 mt-auto no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center text-white">
              <Briefcase className="w-3.5 h-3.5" />
            </div>
            <span className="text-sm font-extrabold tracking-tight text-slate-900">
              Job<span className="text-indigo-600">Sphere</span>
            </span>
          </Link>
          <span className="text-xs text-slate-400">
            © {new Date().getFullYear()}
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-500">
          <Link to="/jobs" className="hover:text-indigo-600 transition-colors">
            Jobs
          </Link>
          <Link
            to="/resume-builder"
            className="hover:text-indigo-600 transition-colors"
          >
            Resume Builder
          </Link>
          <Link
            to="/roadmap"
            className="hover:text-indigo-600 transition-colors"
          >
            AI Roadmap
          </Link>
          <Link to="/login" className="hover:text-indigo-600 transition-colors">
            Sign In
          </Link>
        </nav>
      </div>
    </footer>
  );
}
