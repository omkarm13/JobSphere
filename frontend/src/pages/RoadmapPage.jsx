import { useState } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";
import { Compass, Sparkles, Loader2, ExternalLink, CheckCircle2 } from "lucide-react";

export default function RoadmapPage() {
  const [careerGoal, setCareerGoal] = useState("");
  const [currentSkills, setCurrentSkills] = useState("");
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post("/chatbot/roadmap", {
        careerGoal,
        currentSkills,
      });
      setRoadmap(data);
      toast.success("Career roadmap generated!");
    } catch (err) {
      toast.error(
        err.response?.data?.error || "Failed to generate career roadmap"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            Powered by Google Gemini AI
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            AI Career Roadmap Generator
          </h1>
          <p className="text-slate-500 mt-2 max-w-xl mx-auto text-sm">
            Enter your target role and current skills to generate a structured,
            step-by-step learning path with curated resources
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form
          onSubmit={handleGenerate}
          className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-7 shadow-xs mb-10"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Target Career Goal
              </label>
              <input
                type="text"
                required
                value={careerGoal}
                onChange={(e) => setCareerGoal(e.target.value)}
                placeholder="e.g. Full Stack Developer, Data Scientist"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Current Skills
              </label>
              <input
                type="text"
                required
                value={currentSkills}
                onChange={(e) => setCurrentSkills(e.target.value)}
                placeholder="e.g. HTML, CSS, basic JavaScript"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
              />
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold disabled:opacity-60 cursor-pointer shadow-xs"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Compass className="w-4 h-4" />
            )}
            Generate Roadmap
          </button>
        </form>

        {roadmap && (
          <div className="space-y-8">
            <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-indigo-600 rounded-3xl p-7 text-white shadow-md">
              <p className="text-xs uppercase tracking-wider font-bold text-indigo-100">
                Personalized Learning Path
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                {roadmap.careerGoal}
              </h2>
            </div>

            <div className="space-y-5">
              {roadmap.steps?.map((step, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-xs">
                      {idx + 1}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-slate-900">
                        {step.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 mb-4">
                        {step.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {step.substeps?.map((sub, sIdx) => (
                          <div
                            key={sIdx}
                            className="p-4 rounded-xl bg-slate-50 border border-slate-200/70"
                          >
                            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-800">
                              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                              {sub.title}
                            </div>
                            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                              {sub.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {roadmap.resources?.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7">
                <h3 className="text-lg font-bold text-slate-900 mb-4">
                  Recommended Learning Resources
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {roadmap.resources.map((res, idx) => (
                    <a
                      key={idx}
                      href={res.url}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/40 transition-colors"
                    >
                      <span className="text-sm font-semibold text-slate-800 truncate pr-2">
                        {res.name}
                      </span>
                      <ExternalLink className="w-4 h-4 text-indigo-600 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
