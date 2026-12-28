import { useEffect, useState } from "react";
import api from "../api/axios";
import LoadingSpinner from "../components/LoadingSpinner";
import toast from "react-hot-toast";
import { Save, Printer, Trash2, Plus, Loader2, FileText } from "lucide-react";

const emptyResume = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    summary: "",
  },
  education: [],
  experience: [],
  skills: [{ category: "Technical Skills", items: [] }],
  projects: [],
  certifications: [],
  languages: [],
  template: "modern",
};

export default function ResumeBuilderPage() {
  const [resume, setResume] = useState(emptyResume);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [skillInput, setSkillInput] = useState("");

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const { data } = await api.get("/resume");
        setResume({
          ...emptyResume,
          ...data,
          personalInfo: { ...emptyResume.personalInfo, ...data.personalInfo },
        });
      } catch (err) {
        if (err.response?.status !== 404) {
          toast.error("Failed to load saved resume");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchResume();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const { data } = await api.post("/resume", resume);
      setResume(data);
      toast.success("Resume saved!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save resume");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("Delete your saved resume?")) return;
    try {
      await api.delete("/resume");
      setResume(emptyResume);
      toast.success("Resume deleted");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to delete resume");
    }
  };

  const addSkillItem = () => {
    const val = skillInput.trim();
    if (!val) return;
    const skillsCopy = [...(resume.skills || [])];
    if (skillsCopy.length === 0) {
      skillsCopy.push({ category: "Skills", items: [val] });
    } else {
      skillsCopy[0].items = [...(skillsCopy[0].items || []), val];
    }
    setResume({ ...resume, skills: skillsCopy });
    setSkillInput("");
  };

  if (loading) return <LoadingSpinner text="Loading Resume Builder..." />;

  const templateStyles = {
    modern: "border-t-4 border-indigo-600",
    classic: "border-2 border-slate-800 font-serif",
    minimal: "border border-slate-200",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 no-print">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <FileText className="w-6 h-6 text-indigo-600" />
            ATS Resume Builder
          </h1>
          <p className="text-sm text-slate-500">
            Edit on the left, preview and print PDF on the right
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={resume.template}
            onChange={(e) => setResume({ ...resume, template: e.target.value })}
            className="px-3 py-2 rounded-xl border border-slate-300 text-sm bg-white"
          >
            <option value="modern">Modern Template</option>
            <option value="classic">Classic Template</option>
            <option value="minimal">Minimal Template</option>
          </select>
          <button
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold cursor-pointer"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            Save
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print / PDF
          </button>
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 text-sm font-medium cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Editor */}
        <div className="space-y-6 no-print">
          {/* Personal Info */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h2 className="font-bold text-slate-900">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                value={resume.personalInfo.fullName || ""}
                onChange={(e) =>
                  setResume({
                    ...resume,
                    personalInfo: {
                      ...resume.personalInfo,
                      fullName: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="email"
                placeholder="Email"
                value={resume.personalInfo.email || ""}
                onChange={(e) =>
                  setResume({
                    ...resume,
                    personalInfo: {
                      ...resume.personalInfo,
                      email: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Phone"
                value={resume.personalInfo.phone || ""}
                onChange={(e) =>
                  setResume({
                    ...resume,
                    personalInfo: {
                      ...resume.personalInfo,
                      phone: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <input
                type="text"
                placeholder="Location (City, Country)"
                value={resume.personalInfo.location || ""}
                onChange={(e) =>
                  setResume({
                    ...resume,
                    personalInfo: {
                      ...resume.personalInfo,
                      location: e.target.value,
                    },
                  })
                }
                className="px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
            </div>
            <textarea
              rows={3}
              placeholder="Professional Summary"
              value={resume.personalInfo.summary || ""}
              onChange={(e) =>
                setResume({
                  ...resume,
                  personalInfo: {
                    ...resume.personalInfo,
                    summary: e.target.value,
                  },
                })
              }
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          {/* Skills */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <h2 className="font-bold text-slate-900">Skills</h2>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="Add a skill..."
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && addSkillItem()}
                className="flex-1 px-3 py-2 rounded-lg border border-slate-300 text-sm"
              />
              <button
                type="button"
                onClick={addSkillItem}
                className="px-4 py-2 rounded-lg bg-indigo-50 text-indigo-700 font-semibold text-sm cursor-pointer"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {resume.skills?.[0]?.items?.map((item, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-medium flex items-center gap-1"
                >
                  {item}
                  <button
                    type="button"
                    onClick={() => {
                      const copy = [...resume.skills];
                      copy[0].items = copy[0].items.filter((_, i) => i !== idx);
                      setResume({ ...resume, skills: copy });
                    }}
                    className="text-rose-500 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Experience</h2>
              <button
                type="button"
                onClick={() =>
                  setResume({
                    ...resume,
                    experience: [
                      ...resume.experience,
                      { company: "", position: "", location: "", description: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {resume.experience.map((exp, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl space-y-2 relative">
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      experience: resume.experience.filter((_, i) => i !== idx),
                    })
                  }
                  className="absolute top-2 right-2 text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-2 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Position"
                    value={exp.position || ""}
                    onChange={(e) => {
                      const copy = [...resume.experience];
                      copy[idx].position = e.target.value;
                      setResume({ ...resume, experience: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Company"
                    value={exp.company || ""}
                    onChange={(e) => {
                      const copy = [...resume.experience];
                      copy[idx].company = e.target.value;
                      setResume({ ...resume, experience: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={exp.description || ""}
                  onChange={(e) => {
                    const copy = [...resume.experience];
                    copy[idx].description = e.target.value;
                    setResume({ ...resume, experience: copy });
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
            ))}
          </div>

          {/* Education */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Education</h2>
              <button
                type="button"
                onClick={() =>
                  setResume({
                    ...resume,
                    education: [
                      ...resume.education,
                      { institution: "", degree: "", fieldOfStudy: "", grade: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {resume.education.map((edu, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl space-y-2 relative">
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      education: resume.education.filter((_, i) => i !== idx),
                    })
                  }
                  className="absolute top-2 right-2 text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-2 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Degree"
                    value={edu.degree || ""}
                    onChange={(e) => {
                      const copy = [...resume.education];
                      copy[idx].degree = e.target.value;
                      setResume({ ...resume, education: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Institution"
                    value={edu.institution || ""}
                    onChange={(e) => {
                      const copy = [...resume.education];
                      copy[idx].institution = e.target.value;
                      setResume({ ...resume, education: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Field of Study"
                    value={edu.fieldOfStudy || ""}
                    onChange={(e) => {
                      const copy = [...resume.education];
                      copy[idx].fieldOfStudy = e.target.value;
                      setResume({ ...resume, education: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Grade / GPA"
                    value={edu.grade || ""}
                    onChange={(e) => {
                      const copy = [...resume.education];
                      copy[idx].grade = e.target.value;
                      setResume({ ...resume, education: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Projects */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Projects</h2>
              <button
                type="button"
                onClick={() =>
                  setResume({
                    ...resume,
                    projects: [
                      ...resume.projects,
                      { name: "", description: "", link: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {resume.projects.map((proj, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl space-y-2 relative">
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      projects: resume.projects.filter((_, i) => i !== idx),
                    })
                  }
                  className="absolute top-2 right-2 text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-2 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Project Name"
                    value={proj.name || ""}
                    onChange={(e) => {
                      const copy = [...resume.projects];
                      copy[idx].name = e.target.value;
                      setResume({ ...resume, projects: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="url"
                    placeholder="Project Link (optional)"
                    value={proj.link || ""}
                    onChange={(e) => {
                      const copy = [...resume.projects];
                      copy[idx].link = e.target.value;
                      setResume({ ...resume, projects: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
                <textarea
                  rows={2}
                  placeholder="Description"
                  value={proj.description || ""}
                  onChange={(e) => {
                    const copy = [...resume.projects];
                    copy[idx].description = e.target.value;
                    setResume({ ...resume, projects: copy });
                  }}
                  className="w-full px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Certifications</h2>
              <button
                type="button"
                onClick={() =>
                  setResume({
                    ...resume,
                    certifications: [
                      ...(resume.certifications || []),
                      { name: "", issuer: "", link: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {(resume.certifications || []).map((cert, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl space-y-2 relative">
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      certifications: resume.certifications.filter((_, i) => i !== idx),
                    })
                  }
                  className="absolute top-2 right-2 text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
                <div className="grid grid-cols-2 gap-2 pr-5">
                  <input
                    type="text"
                    placeholder="Certification Name"
                    value={cert.name || ""}
                    onChange={(e) => {
                      const copy = [...resume.certifications];
                      copy[idx].name = e.target.value;
                      setResume({ ...resume, certifications: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                  <input
                    type="text"
                    placeholder="Issuer (e.g. AWS, Google)"
                    value={cert.issuer || ""}
                    onChange={(e) => {
                      const copy = [...resume.certifications];
                      copy[idx].issuer = e.target.value;
                      setResume({ ...resume, certifications: copy });
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Languages */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900">Languages</h2>
              <button
                type="button"
                onClick={() =>
                  setResume({
                    ...resume,
                    languages: [
                      ...(resume.languages || []),
                      { name: "", proficiency: "Fluent" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </div>
            {(resume.languages || []).map((lang, idx) => (
              <div key={idx} className="p-3 bg-slate-50 rounded-xl flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Language (e.g. English)"
                  value={lang.name || ""}
                  onChange={(e) => {
                    const copy = [...resume.languages];
                    copy[idx].name = e.target.value;
                    setResume({ ...resume, languages: copy });
                  }}
                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
                <input
                  type="text"
                  placeholder="Proficiency (e.g. Native)"
                  value={lang.proficiency || ""}
                  onChange={(e) => {
                    const copy = [...resume.languages];
                    copy[idx].proficiency = e.target.value;
                    setResume({ ...resume, languages: copy });
                  }}
                  className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white"
                />
                <button
                  type="button"
                  onClick={() =>
                    setResume({
                      ...resume,
                      languages: resume.languages.filter((_, i) => i !== idx),
                    })
                  }
                  className="text-rose-500 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Live Preview */}
        <div
          className={`bg-white rounded-2xl shadow-sm p-8 min-h-[750px] ${
            templateStyles[resume.template] || templateStyles.modern
          }`}
        >
          <div className="border-b border-slate-200 pb-4 mb-5">
            <h2 className="text-2xl font-bold text-slate-900">
              {resume.personalInfo.fullName || "Your Name"}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              {[
                resume.personalInfo.email,
                resume.personalInfo.phone,
                resume.personalInfo.location,
              ]
                .filter(Boolean)
                .join("  •  ") || "email@example.com • +1 555 0100 • City"}
            </p>
          </div>

          {resume.personalInfo.summary && (
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1.5">
                Summary
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {resume.personalInfo.summary}
              </p>
            </div>
          )}

          {resume.skills?.[0]?.items?.length > 0 && (
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1.5">
                Skills
              </h3>
              <p className="text-sm text-slate-700">
                {resume.skills[0].items.join(" · ")}
              </p>
            </div>
          )}

          {resume.experience.length > 0 && (
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                Experience
              </h3>
              <div className="space-y-3">
                {resume.experience.map((exp, i) => (
                  <div key={i}>
                    <div className="flex justify-between text-sm font-semibold text-slate-900">
                      <span>{exp.position || "Role"}</span>
                      <span className="text-slate-500 font-normal">
                        {exp.company}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">
                      {exp.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.education.length > 0 && (
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                Education
              </h3>
              <div className="space-y-2">
                {resume.education.map((edu, i) => (
                  <div key={i} className="text-sm">
                    <span className="font-semibold text-slate-900">
                      {edu.degree}
                      {edu.fieldOfStudy ? ` (${edu.fieldOfStudy})` : ""}
                    </span>{" "}
                    <span className="text-slate-600">
                      {edu.institution ? `— ${edu.institution}` : ""}
                      {edu.grade ? ` · ${edu.grade}` : ""}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.projects.length > 0 && (
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                Projects
              </h3>
              <div className="space-y-2">
                {resume.projects.map((p, i) => (
                  <div key={i}>
                    <p className="text-sm font-semibold text-slate-900">
                      {p.name}
                    </p>
                    <p className="text-xs text-slate-600">{p.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {resume.certifications?.length > 0 && (
            <div className="mb-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-2">
                Certifications
              </h3>
              <div className="space-y-1">
                {resume.certifications.map((c, i) => (
                  <p key={i} className="text-xs text-slate-700">
                    <span className="font-semibold text-slate-900">{c.name}</span>
                    {c.issuer ? ` — ${c.issuer}` : ""}
                  </p>
                ))}
              </div>
            </div>
          )}

          {resume.languages?.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-indigo-600 mb-1.5">
                Languages
              </h3>
              <p className="text-xs text-slate-700">
                {resume.languages
                  .map((l) => (l.proficiency ? `${l.name} (${l.proficiency})` : l.name))
                  .join(" · ")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
