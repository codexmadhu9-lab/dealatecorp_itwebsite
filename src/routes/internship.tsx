import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/internship")({
  head: () => ({
    meta: [
      { title: "Internship Programs — Dealatecorp Innovations" },
      { name: "description", content: "Apply for a hands-on internship at Dealatecorp Innovations." },
    ],
  }),
  component: InternshipPage,
});

const courses = ["Web Development", "UI/UX Design", "Artificial Intelligence", "Data Analytics"];

function InternshipPage() {
  const [course, setCourse] = useState<string | null>(null);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#101820] text-white">
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(4,14,25,.9),rgba(4,14,25,.53)),url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=2000&q=85')] bg-cover bg-center grayscale" />
        <div className="container-x flex min-h-[540px] items-center py-20">
          <div className="max-w-2xl rounded-3xl border border-white/15 bg-white/10 p-8 backdrop-blur-md md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-200">Learn by building</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-6xl">Internship application</h1>
            <p className="mt-5 max-w-xl leading-relaxed text-white/75">
              Choose a course and apply for a practical internship with the Dealatecorp team. Our HR team will follow up using the contact details you provide.
            </p>
            <a href="#courses" className="mt-8 inline-flex items-center gap-3 rounded-full bg-indigo-700 px-6 py-4 font-semibold text-white transition hover:bg-indigo-600">
              Choose a course <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section id="courses" className="container-x py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Internships</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold md:text-4xl">Choose a course and apply</h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">Tell us a little about yourself. All six fields are required to submit your application.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((item) => (
            <article key={item} className="flex min-h-48 flex-col rounded-2xl border border-foreground/10 bg-white p-6 shadow-card">
              <h3 className="text-xl font-semibold">{item}</h3>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">Build practical skills with guidance from our team.</p>
              <button onClick={() => setCourse(item)} className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-foreground px-4 py-2.5 text-sm font-semibold text-background">
                Apply now <ArrowRight size={16} />
              </button>
            </article>
          ))}
        </div>
      </section>
      <CourseApplicationModal course={course} onClose={() => setCourse(null)} />
    </>
  );
}

function CourseApplicationModal({ course, onClose }: { course: string | null; onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/career-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, applicationType: "internship", course }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "We couldn't send your application. Please try again shortly.");
      setSent(true);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not send your application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {course && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/65 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.98 }}
            onClick={(event) => event.stopPropagation()}
            className="my-auto max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl"
            role="dialog" aria-modal="true" aria-labelledby="application-title"
          >
            <div className="sticky top-0 z-10 flex items-start justify-between bg-[#26389f] px-6 py-6 text-white md:px-9 md:py-7">
              <div>
                <h2 id="application-title" className="text-3xl font-semibold md:text-5xl">Course application</h2>
                <p className="mt-2 text-sm text-white/90 md:text-base">All six fields are required.</p>
              </div>
              <button type="button" onClick={onClose} className="ml-4 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-indigo-800" aria-label="Close application form"><X size={24} /></button>
            </div>
            {sent ? (
              <div className="p-8 text-center md:p-12">
                <h3 className="text-2xl font-semibold">Application submitted</h3>
                <p className="mt-3 text-muted-foreground">Thank you. Your application has been sent to our HR team.</p>
                <button onClick={onClose} className="mt-7 rounded-full bg-indigo-700 px-6 py-3 font-semibold text-white">Close</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid gap-x-7 gap-y-5 p-6 md:grid-cols-2 md:p-9">
                <label className="grid gap-2 text-sm font-medium text-foreground">Full name
                  <input name="name" autoComplete="name" required className={fieldClass} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">Email address
                  <input name="email" type="email" autoComplete="email" required className={fieldClass} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">College or university
                  <input name="college" required className={fieldClass} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">Phone number
                  <input name="phone" type="tel" autoComplete="tel" required className={fieldClass} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">Course
                  <input value={course ?? ""} readOnly className={`${fieldClass} bg-slate-50`} />
                </label>
                <label className="grid gap-2 text-sm font-medium text-foreground">Current year of study
                  <select name="year" required defaultValue="" className={fieldClass}>
                    <option value="" disabled>Select your year</option>
                    <option>1st year</option><option>2nd year</option><option>3rd year</option><option>4th year</option><option>Graduate</option>
                  </select>
                </label>
                {error && <p role="alert" className="md:col-span-2 text-sm text-red-700">{error}</p>}
                <button disabled={submitting} type="submit" className="rounded-full bg-indigo-700 px-6 py-3.5 font-semibold text-white transition hover:bg-indigo-600 disabled:cursor-wait disabled:opacity-60 md:col-span-2">
                  {submitting ? "Submitting…" : "Submit application"}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const fieldClass = "h-12 w-full rounded-none border border-neutral-400 bg-white px-3 outline-none transition focus:border-indigo-700 focus:ring-2 focus:ring-indigo-700/20";
