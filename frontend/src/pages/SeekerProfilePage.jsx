import { useEffect, useState } from "react";
import api from "../api/axios";
import { EXPERIENCE_LEVELS } from "../constants/options";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import { Plus, Trash2, Save, Loader2, User } from "lucide-react";

export default function SeekerProfilePage() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([]);
  const [experienceLevel, setExperienceLevel] = useState("Fresher");
  const [portfolioURL, setPortfolioURL] = useState("");
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const { data } = await api.get("/user/profile");
        const p = data.profile;
        setProfile(p);
        setSkills(p.skills || []);
        setExperienceLevel(p.experienceLevel || "Fresher");
        setPortfolioURL(p.portfolioURL || "");
        setEducation(p.education || []);
        setExperience(p.experience || []);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to load profile");
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !skills.includes(s)) {
      setSkills([...skills, s]);
      setSkillInput("");
    }
  };

  const removeSkill = (skill) => {
    setSkills(skills.filter((s) => s !== skill));
  };

  const addEducation = () => {
    setEducation([
      ...education,
      { degree: "", institution: "", startDate: "", endDate: "", grade: "" },
    ]);
  };

  const addExperience = () => {
    setExperience([
      ...experience,
      {
        jobTitle: "",
        company: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
      },
    ]);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!profile?.name) return;
    setSaving(true);
    try {
      const { data } = await api.put("/user/profile/update", {
        userId: profile.name,
        skills,
        experienceLevel,
        portfolioURL,
        education,
        experience,
      });
      setProfile(data.profile);
      toast.success(data.message || "Profile updated!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update profile");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading your profile..." />;

  const inputClass =
    "w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 text-sm";

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-slate-50">
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white flex items-center justify-center shadow-sm">
            <User className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
              {profile?.name || "My Profile"}
            </h1>
            <p className="text-sm text-slate-500">{profile?.email}</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSave} className="space-y-6">
          {/* Core Info */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5">
            <h2 className="text-base font-bold text-slate-900">
              Career Overview
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Experience Level
                </label>
                <select
                  value={experienceLevel}
                  onChange={(e) => setExperienceLevel(e.target.value)}
                  className={inputClass}
                >
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>
                      {lvl}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                  Portfolio / GitHub / LinkedIn URL
                </label>
                <input
                  type="url"
                  value={portfolioURL}
                  onChange={(e) => setPortfolioURL(e.target.value)}
                  placeholder="https://github.com/username"
                  className={inputClass}
                />
              </div>
            </div>

            {/* Skills */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600 mb-1.5">
                Skills (used for job recommendations)
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                  placeholder="e.g. React, Node.js, Python"
                  className={inputClass}
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 font-semibold text-sm hover:bg-indigo-100 cursor-pointer shrink-0"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-100 text-xs font-semibold"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(skill)}
                      className="hover:text-rose-600 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">Education</h2>
              <button
                type="button"
                onClick={addEducation}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Education
              </button>
            </div>
            {education.map((edu, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative"
              >
                <button
                  type="button"
                  onClick={() =>
                    setEducation(education.filter((_, i) => i !== idx))
                  }
                  className="absolute top-3.5 right-3.5 text-rose-500 hover:text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pr-6">
                  <input
                    type="text"
                    placeholder="Degree (e.g. B.Tech CS)"
                    value={edu.degree || ""}
                    onChange={(e) => {
                      const copy = [...education];
                      copy[idx].degree = e.target.value;
                      setEducation(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Institution"
                    value={edu.institution || ""}
                    onChange={(e) => {
                      const copy = [...education];
                      copy[idx].institution = e.target.value;
                      setEducation(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="date"
                    title="Start Date"
                    value={edu.startDate ? edu.startDate.slice(0, 10) : ""}
                    onChange={(e) => {
                      const copy = [...education];
                      copy[idx].startDate = e.target.value;
                      setEducation(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="date"
                    title="End Date"
                    value={edu.endDate ? edu.endDate.slice(0, 10) : ""}
                    onChange={(e) => {
                      const copy = [...education];
                      copy[idx].endDate = e.target.value;
                      setEducation(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Grade / GPA"
                    value={edu.grade || ""}
                    onChange={(e) => {
                      const copy = [...education];
                      copy[idx].grade = e.target.value;
                      setEducation(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white sm:col-span-2"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Experience */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                Work Experience
              </h2>
              <button
                type="button"
                onClick={addExperience}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Experience
              </button>
            </div>
            {experience.map((exp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3 relative"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExperience(experience.filter((_, i) => i !== idx))
                  }
                  className="absolute top-3.5 right-3.5 text-rose-500 hover:text-rose-700 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pr-6">
                  <input
                    type="text"
                    placeholder="Job Title"
                    value={exp.jobTitle || ""}
                    onChange={(e) => {
                      const copy = [...experience];
                      copy[idx].jobTitle = e.target.value;
                      setExperience(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company || ""}
                    onChange={(e) => {
                      const copy = [...experience];
                      copy[idx].company = e.target.value;
                      setExperience(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Location"
                    value={exp.location || ""}
                    onChange={(e) => {
                      const copy = [...experience];
                      copy[idx].location = e.target.value;
                      setExperience(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="date"
                    title="Start Date"
                    value={exp.startDate ? exp.startDate.slice(0, 10) : ""}
                    onChange={(e) => {
                      const copy = [...experience];
                      copy[idx].startDate = e.target.value;
                      setExperience(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                  <input
                    type="date"
                    title="End Date"
                    value={exp.endDate ? exp.endDate.slice(0, 10) : ""}
                    onChange={(e) => {
                      const copy = [...experience];
                      copy[idx].endDate = e.target.value;
                      setExperience(copy);
                    }}
                    className="px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Key responsibilities and achievements..."
                  value={exp.description || ""}
                  onChange={(e) => {
                    const copy = [...experience];
                    copy[idx].description = e.target.value;
                    setExperience(copy);
                  }}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-sm bg-white"
                />
              </div>
            ))}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm disabled:opacity-60 cursor-pointer"
            >
              {saving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Save className="w-4 h-4" />
              )}
              Save Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
