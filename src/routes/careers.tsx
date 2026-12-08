import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { X, Palette, Phone, ArrowRight } from "lucide-react";
import { SectionHead } from "./index";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Dealatecorp Innovations Pvt Ltd" },
      { name: "description", content: "Join Dealatecorp Innovations. Apply for our Graphic Designer and Female Telecaller openings." },
    ],
  }),
  component: CareersPage,
});

const openings = [
  { title: "Graphic Designer", icon: Palette, desc: "Adobe Photoshop, Illustrator, Canva, Figma, CorelDRAW, InDesign, typography, branding, visual design." },
  { title: "Female Telecaller", icon: Phone, desc: "Female Telecaller responsible for it sales calls, lead generation, customer engagement, and follow-ups." },
];

function CareersPage() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <>
      <section className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Careers</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight md:text-6xl">
              We're <span className="text-gradient">hiring.</span>
            </h1>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Join Dealatecorp Innovations Pvt Ltd and build your career with modern technologies.
              We welcome passionate freshers and experienced professionals ready to innovate, learn
              and grow with us.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Freshers welcome", "Experienced roles", "Hybrid setup", "Learning stipend"].map((t) => (
                <span key={t} className="rounded-full border border-foreground/15 bg-foreground/[0.03] px-3 py-1 text-xs">
                  {t}
                </span>
              ))}
            </div>
            <button
              onClick={() => setSelected("Open Application")}
              className="mt-8 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-glow"
              style={{ background: "var(--gradient-brand)" }}
            >
              Apply Now <ArrowRight size={16} />
            </button>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative">
            <div className="overflow-hidden rounded-3xl border border-foreground/10 shadow-soft">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80"
                alt="Team collaborating"
                className="h-[460px] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-x mt-24">
        <SectionHead eyebrow="Current openings" title={<>Roles we're <span className="text-gradient">hiring for</span></>} />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {openings.map((o, i) => (
            <motion.div
              key={o.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 6) * 0.05 }}
              className="group flex flex-col rounded-2xl border border-foreground/10 bg-background p-6 shadow-card transition-all hover:-translate-y-1"
            >
              <div className="mb-4 inline-grid h-11 w-11 place-items-center rounded-xl text-white shadow-glow" style={{ background: "var(--gradient-brand)" }}>
                <o.icon size={18} />
              </div>
              <div className="font-semibold">{o.title}</div>
              <p className="mt-2 flex-1 text-sm text-muted-foreground">{o.desc}</p>
              <button
                onClick={() => setSelected(o.title)}
                className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
              >
                Apply Now
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      <ApplyModal open={!!selected} position={selected ?? ""} onClose={() => setSelected(null)} />
    </>
  );
}

function ApplyModal({ open, position, onClose }: { open: boolean; position: string; onClose: () => void }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/career-application", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          position,
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          qualification: fd.get("qualification"),
          experience: fd.get("experience"),
          message: fd.get("message"),
          resumeLink: fd.get("resumeLink"),
        }),
      });
      if (!response.ok) throw new Error("We couldn't send your application. Please try again shortly.");
      onClose();
      window.alert("Your application has been sent. Thank you!");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Could not send your application.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass relative my-auto max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-3xl p-6 shadow-soft md:p-8"
          >
            <button onClick={onClose} className="absolute right-4 top-4 rounded-full p-2 text-muted-foreground hover:bg-foreground/5" aria-label="Close">
              <X size={16} />
            </button>
            <div className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">Apply now</div>
            <h3 className="mt-1 text-2xl font-semibold">{position}</h3>
            <form onSubmit={handleSubmit} className="mt-5 grid gap-3">
              <Input name="name" placeholder="Full name" required />
              <Input name="email" type="email" placeholder="Email address" required />
              <Input name="phone" placeholder="Phone number" required />
              <Input name="qualification" placeholder="Qualification" required />
              <Input name="experience" placeholder="Experience (e.g. 2 years / Fresher)" required />
              <textarea
                name="message"
                placeholder="Short message"
                rows={3}
                className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-2.5 text-sm outline-none focus:border-primary"
              />
              <Input name="resumeLink" type="url" placeholder="Resume Link" required />
              <button
                type="submit"
                disabled={submitting}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-glow"
                style={{ background: "var(--gradient-brand)" }}
              >
                {submitting ? "Submitting…" : "Submit Application"}
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Your application will be sent directly to our HR team.
              </p>
              {error && <p role="alert" className="text-center text-sm text-red-700">{error}</p>}
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-xl border border-foreground/15 bg-background/60 px-4 py-2.5 text-sm outline-none focus:border-primary"
    />
  );
}
