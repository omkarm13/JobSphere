import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../api/axios";
import {
  INDUSTRIES,
  JOB_TYPES,
  LOCATION_TYPES,
  HIRING_FOR_OPTIONS,
} from "../../constants/options";
import LoadingSpinner from "../../components/LoadingSpinner";
import toast from "react-hot-toast";
import { Loader2, Save } from "lucide-react";

export default function PostJobPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(isEdit);
  const [submitting, setSubmitting] = useState(false);

  const [skillInput, setSkillInput] = useState("");
  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: [],
    eligibility: {
      hiringFor: "Both",
      minExperience: 0,
      maxExperience: 5,
      education: [],
    },
    compensation: {
      salary: { min: "", max: "" },
      isNegotiable: false,
    },
    location: {
      type: "Remote",
      city: "",
      country: "",
    },
    industry: INDUSTRIES[0],
    jobType: JOB_TYPES[0],
    deadline: "",
    status: "Published",
  });

  useEffect(() => {
    if (!isEdit) return;
    const fetchJob = async () => {
      try {
        const { data } = await api.get(`/jobPost/getJob/${id}`);
        setForm({
          title: data.title || "",
          description: data.description || "",
          skills: data.skills || [],
          eligibility: {
            hiringFor: data.eligibility?.hiringFor || "Both",
            minExperience: data.eligibility?.minExperience ?? 0,
            maxExperience: data.eligibility?.maxExperience ?? 5,
            education: data.eligibility?.education || [],
          },
          compensation: {
            salary: {
              min: data.compensation?.salary?.min ?? "",
              max: data.compensation?.salary?.max ?? "",
            },
            isNegotiable: Boolean(data.compensation?.isNegotiable),
          },
          location: {
            type: data.location?.type || "Remote",
            city: data.location?.city || "",
            country: data.location?.country || "",
          },
          industry: data.industry || INDUSTRIES[0],
          jobType: data.jobType || JOB_TYPES[0],
          deadline: data.deadline ? data.deadline.slice(0, 10) : "",
          status: data.status || "Published",
        });
      } catch {
        toast.error("Failed to load job details");
        navigate("/recruiter/jobs");
      } finally {
        setLoading(false);
      }
    };
    fetchJob();
  }, [id, isEdit, navigate]);

  const addSkill = () => {
    const s = skillInput.trim();
    if (s && !form.skills.includes(s)) {
      setForm({ ...form, skills: [...form.skills, s] });
      setSkillInput("");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.skills.length === 0) {
      toast.error("Please add at least one required skill");
      return;
    }

    const payload = {
      ...form,
      compensation: {
        salary: {
          min: form.compensation.salary.min
            ? Number(form.compensation.salary.min)
            : undefined,
          max: form.compensation.salary.max
            ? Number(form.compensation.salary.max)
            : undefined,
        },
        isNegotiable: form.compensation.isNegotiable,
      },
    };

    setSubmitting(true);
    try {
      if (isEdit) {
        const { data } = await api.put(`/jobPost/updateJob/${id}`, payload);
        toast.success(data.message || "Job updated!");
      } else {
        const { data } = await api.post("/jobPost/create", payload);
        toast.success(data.message || "Job created!");
      }
      navigate("/recruiter/jobs");
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to save job post");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Loading job post..." />;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">
        {isEdit ? "Edit Job Post" : "Post a New Job"}
      </h1>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Job Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. Senior React Developer"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description *
            </label>
            <textarea
              rows={5}
              required
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Describe the role, responsibilities, and team..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Industry *
            </label>
            <select
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {INDUSTRIES.map((i) => (
                <option key={i} value={i}>
                  {i}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Job Type *
            </label>
            <select
              value={form.jobType}
              onChange={(e) => setForm({ ...form, jobType: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {JOB_TYPES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Skills */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Required Skills *
          </label>
          <div className="flex gap-2 mb-2">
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
              placeholder="Type a skill and press Enter"
              className="flex-1 px-3.5 py-2 rounded-xl border border-slate-300 text-sm"
            />
            <button
              type="button"
              onClick={addSkill}
              className="px-4 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-semibold text-sm cursor-pointer"
            >
              Add
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {form.skills.map((s) => (
              <span
                key={s}
                className="px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 text-xs font-semibold flex items-center gap-1.5"
              >
                {s}
                <button
                  type="button"
                  onClick={() =>
                    setForm({
                      ...form,
                      skills: form.skills.filter((item) => item !== s),
                    })
                  }
                  className="hover:text-rose-600 cursor-pointer"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Location */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Work Mode *
            </label>
            <select
              value={form.location.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  location: { ...form.location, type: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {LOCATION_TYPES.map((lt) => (
                <option key={lt} value={lt}>
                  {lt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              City
            </label>
            <input
              type="text"
              value={form.location.city}
              onChange={(e) =>
                setForm({
                  ...form,
                  location: { ...form.location, city: e.target.value },
                })
              }
              placeholder="New York"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Country *
            </label>
            <input
              type="text"
              required
              value={form.location.country}
              onChange={(e) =>
                setForm({
                  ...form,
                  location: { ...form.location, country: e.target.value },
                })
              }
              placeholder="USA"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        {/* Eligibility & Compensation */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Hiring For *
            </label>
            <select
              value={form.eligibility.hiringFor}
              onChange={(e) =>
                setForm({
                  ...form,
                  eligibility: {
                    ...form.eligibility,
                    hiringFor: e.target.value,
                  },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              {HIRING_FOR_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Min Experience (yrs)
            </label>
            <input
              type="number"
              min={0}
              value={form.eligibility.minExperience}
              onChange={(e) =>
                setForm({
                  ...form,
                  eligibility: {
                    ...form.eligibility,
                    minExperience: Number(e.target.value),
                  },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Max Experience (yrs)
            </label>
            <input
              type="number"
              min={0}
              value={form.eligibility.maxExperience}
              onChange={(e) =>
                setForm({
                  ...form,
                  eligibility: {
                    ...form.eligibility,
                    maxExperience: Number(e.target.value),
                  },
                })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Min Salary
            </label>
            <input
              type="number"
              value={form.compensation.salary.min}
              onChange={(e) =>
                setForm({
                  ...form,
                  compensation: {
                    ...form.compensation,
                    salary: {
                      ...form.compensation.salary,
                      min: e.target.value,
                    },
                  },
                })
              }
              placeholder="60000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Max Salary
            </label>
            <input
              type="number"
              value={form.compensation.salary.max}
              onChange={(e) =>
                setForm({
                  ...form,
                  compensation: {
                    ...form.compensation,
                    salary: {
                      ...form.compensation.salary,
                      max: e.target.value,
                    },
                  },
                })
              }
              placeholder="120000"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 py-2.5 text-sm text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={form.compensation.isNegotiable}
              onChange={(e) =>
                setForm({
                  ...form,
                  compensation: {
                    ...form.compensation,
                    isNegotiable: e.target.checked,
                  },
                })
              }
              className="rounded border-slate-300 text-indigo-600"
            />
            Salary is negotiable
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Application Deadline *
            </label>
            <input
              type="date"
              required
              value={form.deadline}
              onChange={(e) => setForm({ ...form, deadline: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Publish Status
            </label>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white"
            >
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Education Requirements */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <div className="flex items-center justify-between">
            <label className="block text-sm font-medium text-slate-700">
              Education Requirements (Optional)
            </label>
            <button
              type="button"
              onClick={() =>
                setForm({
                  ...form,
                  eligibility: {
                    ...form.eligibility,
                    education: [
                      ...(form.eligibility.education || []),
                      { degree: [""], field: [""], minPercentage: [] },
                    ],
                  },
                })
              }
              className="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
            >
              + Add Requirement
            </button>
          </div>
          {(form.eligibility.education || []).map((edu, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 sm:grid-cols-4 gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 items-center"
            >
              <input
                type="text"
                placeholder="Degree (e.g. B.Tech, BCA)"
                value={Array.isArray(edu.degree) ? edu.degree.join(", ") : edu.degree || ""}
                onChange={(e) => {
                  const copy = [...form.eligibility.education];
                  copy[idx] = {
                    ...copy[idx],
                    degree: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  };
                  setForm({
                    ...form,
                    eligibility: { ...form.eligibility, education: copy },
                  });
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <input
                type="text"
                placeholder="Field (e.g. CS, IT)"
                value={Array.isArray(edu.field) ? edu.field.join(", ") : edu.field || ""}
                onChange={(e) => {
                  const copy = [...form.eligibility.education];
                  copy[idx] = {
                    ...copy[idx],
                    field: e.target.value.split(",").map((s) => s.trim()).filter(Boolean),
                  };
                  setForm({
                    ...form,
                    eligibility: { ...form.eligibility, education: copy },
                  });
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <input
                type="number"
                min={0}
                max={100}
                placeholder="Min %"
                value={Array.isArray(edu.minPercentage) ? (edu.minPercentage[0] ?? "") : ""}
                onChange={(e) => {
                  const copy = [...form.eligibility.education];
                  copy[idx] = {
                    ...copy[idx],
                    minPercentage: e.target.value ? [Number(e.target.value)] : [],
                  };
                  setForm({
                    ...form,
                    eligibility: { ...form.eligibility, education: copy },
                  });
                }}
                className="px-3 py-2 rounded-lg border border-slate-300 text-xs bg-white"
              />
              <button
                type="button"
                onClick={() => {
                  const copy = form.eligibility.education.filter((_, i) => i !== idx);
                  setForm({
                    ...form,
                    eligibility: { ...form.eligibility, education: copy },
                  });
                }}
                className="text-xs font-medium text-rose-600 hover:underline text-left sm:text-center cursor-pointer"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="flex justify-end pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm cursor-pointer disabled:opacity-60"
          >
            {submitting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {isEdit ? "Update Job Post" : "Create Job Post"}
          </button>
        </div>
      </form>
    </div>
  );
}
