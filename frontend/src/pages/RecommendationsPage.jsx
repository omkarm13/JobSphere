import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import { Sparkles, MapPin, Briefcase, ArrowRight, UserCheck } from "lucide-react";

export default function RecommendationsPage() {
  const { user } = useAuth();
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecommendations = async () => {
      if (!user?._id) return;
      try {
        const { data } = await api.get(
          `/application/recom/recommend/${user._id}`
        );
        setRecommendations(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Complete your profile skills to get personalized recommendations."
        );
      } finally {
        setLoading(false);
      }
    };
    fetchRecommendations();
  }, [user]);

  if (loading) return <LoadingSpinner text="Matching jobs to your skills..." />;

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Smart Matching
            </p>
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Recommended For You
            </h1>
            <p className="text-slate-500 mt-1 text-sm">
              Roles with 50%+ skill overlap based on your seeker profile
            </p>
          </div>
          <Link
            to="/profile"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-800 transition-colors self-start sm:self-auto"
          >
            <UserCheck className="w-4 h-4 text-indigo-600" />
            Update My Skills
          </Link>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-sm">
            {error}
          </div>
        )}

        {recommendations.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-14 text-center">
            <Sparkles className="w-10 h-10 text-indigo-300 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800">
              No strong matches yet
            </h3>
            <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
              Add more technical and domain skills to your profile so we can
              surface the best roles for you.
            </p>
            <Link
              to="/profile"
              className="mt-5 inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold"
            >
              Edit Profile Skills
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.map(({ job, matchPercentage }) => {
              const pct = Math.round(matchPercentage);
              return (
                <div
                  key={job._id}
                  className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between hover:border-indigo-300 hover:shadow-lg hover:shadow-slate-200/50 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h2 className="text-lg font-bold text-slate-900">
                          {job.title}
                        </h2>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            {job.location?.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <Briefcase className="w-3.5 h-3.5 text-slate-400" />
                            {job.jobType}
                          </span>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold shrink-0">
                        {pct}% Match
                      </span>
                    </div>

                    {/* Match Bar */}
                    <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full"
                        style={{ width: `${Math.min(pct, 100)}%` }}
                      />
                    </div>

                    <p className="text-sm text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                      {job.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {job.skills?.map((skill, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 rounded-md bg-indigo-50 text-indigo-700 text-xs font-medium"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link
                    to={`/jobs/${job._id}`}
                    className="inline-flex items-center justify-center gap-1.5 w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold transition-colors"
                  >
                    View Job &amp; Apply
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
