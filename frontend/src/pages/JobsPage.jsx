import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { INDUSTRIES, JOB_TYPES, LOCATION_TYPES } from "../constants/options";
import LoadingSpinner from "../components/LoadingSpinner";
import {
  Search,
  MapPin,
  Briefcase,
  Building2,
  Calendar,
  DollarSign,
  Filter,
  ArrowUpRight,
} from "lucide-react";

export default function JobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [query, setQuery] = useState("");
  const [industry, setIndustry] = useState("");
  const [jobType, setJobType] = useState("");
  const [locationType, setLocationType] = useState("");

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const { data } = await api.get("/jobPost/getJob");
        setJobs(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.response?.status === 404) {
          setJobs([]);
        } else {
          setError(err.response?.data?.message || "Failed to load jobs");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchJobs();
  }, []);

  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        job.title?.toLowerCase().includes(q) ||
        job.company?.companyName?.toLowerCase().includes(q) ||
        job.skills?.some((s) => s.toLowerCase().includes(q));

      const matchesIndustry = !industry || job.industry === industry;
      const matchesType = !jobType || job.jobType === jobType;
      const matchesLoc = !locationType || job.location?.type === locationType;

      return matchesQuery && matchesIndustry && matchesType && matchesLoc;
    });
  }, [jobs, query, industry, jobType, locationType]);

  if (loading) return <LoadingSpinner text="Loading available jobs..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      {/* Header Banner */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1">
                Job Board
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                Explore Open Positions
              </h1>
              <p className="text-slate-500 mt-1 text-sm">
                Discover verified opportunities tailored to your skills and career goals
              </p>
            </div>
            <Link
              to="/recommendations"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition-colors self-start md:self-auto"
            >
              View Skill Matches
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Search & Filters */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, skill, company..."
                className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm"
              />
            </div>

            <select
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              <option value="">All Industries</option>
              {INDUSTRIES.map((ind) => (
                <option key={ind} value={ind}>
                  {ind}
                </option>
              ))}
            </select>

            <select
              value={jobType}
              onChange={(e) => setJobType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              <option value="">All Job Types</option>
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>

            <select
              value={locationType}
              onChange={(e) => setLocationType(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50/70 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            >
              <option value="">All Work Modes</option>
              {LOCATION_TYPES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm">
            {error}
          </div>
        )}

        <div className="flex items-center justify-between mb-5 text-sm text-slate-600">
          <span className="flex items-center gap-1.5 font-semibold text-slate-700">
            <Filter className="w-4 h-4 text-indigo-600" />
            {filteredJobs.length} {filteredJobs.length === 1 ? "position" : "positions"} available
          </span>
          {(query || industry || jobType || locationType) && (
            <button
              onClick={() => {
                setQuery("");
                setIndustry("");
                setJobType("");
                setLocationType("");
              }}
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              Clear all filters
            </button>
          )}
        </div>

        {filteredJobs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-14 text-center">
            <Briefcase className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">No jobs found</h3>
            <p className="text-sm text-slate-500 mt-1">
              Try adjusting your search or filter criteria.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map((job) => (
              <Link
                key={job._id}
                to={`/jobs/${job._id}`}
                className="group bg-white rounded-2xl border border-slate-200/90 p-6 hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 font-bold text-sm border border-indigo-100">
                        {(job.company?.companyName || "C")[0].toUpperCase()}
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                          {job.title}
                        </h2>
                        <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5 truncate">
                          <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          {job.company?.companyName || "Verified Company"}
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-semibold shrink-0 border border-indigo-100">
                      {job.jobType}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {job.skills?.slice(0, 4).map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 text-xs font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                    {job.skills?.length > 4 && (
                      <span className="px-2 py-0.5 text-xs text-slate-400 font-medium">
                        +{job.skills.length - 4}
                      </span>
                    )}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {job.location?.type}
                    {job.location?.city ? ` · ${job.location.city}` : ""}
                  </span>
                  {job.compensation?.salary?.min ? (
                    <span className="flex items-center gap-1 font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                      <DollarSign className="w-3 h-3" />
                      {job.compensation.salary.min.toLocaleString()}–
                      {job.compensation.salary.max?.toLocaleString() || ""}
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      Due {new Date(job.deadline).toLocaleDateString()}
                    </span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
