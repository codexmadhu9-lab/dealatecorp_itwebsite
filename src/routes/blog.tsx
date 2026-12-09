import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, CalendarDays, Clock3, Lightbulb } from "lucide-react";
import { canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => ({
    links: [canonicalLink("/blog")],
    meta: [
      { title: "Blog — Dealatecorp Innovations Pvt Ltd" },
      {
        name: "description",
        content:
          "Ideas and practical perspectives on enterprise software, AI, cloud and digital transformation from Dealatecorp Innovations.",
      },
    ],
  }),
  component: BlogPage,
});

const post = {
  category: "Digital transformation",
  date: "December 9, 2026",
  readTime: "5 min read",
  title: "Making digital transformation work in everyday business",
  excerpt:
    "Technology creates value when it makes real work simpler. Start with the people, decisions and processes that shape a working day, then build around what they need.",
};

function BlogPage() {
  return (
    <main>
      <section className="container-x pt-28 md:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative overflow-hidden rounded-3xl border border-foreground/10 bg-foreground/[0.025] px-6 py-14 md:px-14 md:py-20"
        >
          <div className="absolute inset-0 -z-10 bg-mesh opacity-60" />
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
            Dealatecorp journal
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">
            Ideas for technology that moves <span className="text-gradient">business forward.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Practical perspectives on software, AI, cloud and the people behind digital change.
          </p>
          <a
            href="#latest-article"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.03]"
          >
            Read the latest article <ArrowDown size={16} />
          </a>
        </motion.div>
      </section>

      <section id="latest-article" className="container-x mt-16 scroll-mt-28 md:mt-20">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">Latest article</p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">From the Dealatecorp team</h2>
          </div>
          <span className="hidden rounded-full border border-foreground/10 px-4 py-2 text-sm text-muted-foreground sm:inline-flex">
            01 story
          </span>
        </div>

        <article className="overflow-hidden rounded-3xl border border-foreground/10 bg-background shadow-card">
          <div className="grid lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative isolate flex min-h-72 flex-col justify-between overflow-hidden bg-[#071827] p-7 text-white md:min-h-96 md:p-10">
              <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(34,211,238,.45),transparent_38%),radial-gradient(circle_at_90%_85%,rgba(79,70,229,.55),transparent_42%)]" />
              <div className="absolute inset-0 -z-10 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.16) 1px, transparent 1px)", backgroundSize: "36px 36px" }} />
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white/85 backdrop-blur">
                <Lightbulb size={14} /> {post.category}
              </div>
              <div className="mt-12">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-100/75">People · process · technology</p>
                <p className="mt-3 max-w-sm text-3xl font-semibold leading-tight md:text-4xl">
                  Better technology begins with better questions.
                </p>
              </div>
            </div>

            <div className="flex flex-col p-7 md:p-10">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2"><CalendarDays size={14} /> {post.date}</span>
                <span className="inline-flex items-center gap-2"><Clock3 size={14} /> {post.readTime}</span>
              </div>
              <h3 className="mt-5 text-2xl font-semibold leading-tight md:text-3xl">{post.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">{post.excerpt}</p>
              <a href="#article-content" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3">
                Read article <ArrowRight size={16} />
              </a>
              <div className="mt-auto border-t border-foreground/10 pt-7">
                <p className="text-sm font-semibold">Dealatecorp Innovations</p>
                <p className="mt-1 text-xs text-muted-foreground">Enterprise software, AI and digital transformation</p>
              </div>
            </div>
          </div>
        </article>
      </section>

      <article id="article-content" className="container-x mt-16 scroll-mt-28 pb-8 md:mt-24">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">{post.category}</p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-5xl">{post.title}</h2>
            <p className="mt-5 border-l-2 border-primary pl-5 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>

            <div className="prose-blog mt-10 space-y-6 text-base leading-8 text-muted-foreground">
              <p>
                Digital transformation is often described as a technology project. In practice, it is a change in how people do their work: how a team finds information, serves a customer, makes a decision or hands a task to the next person.
              </p>
              <h3 id="start-with-the-work" className="pt-3 text-2xl font-semibold leading-tight text-foreground">Start with the work, not the tool</h3>
              <p>
                Before choosing a platform, map the current workflow. Where do delays happen? Which steps rely on copying information between systems? What do customers or employees have to repeat? A clear picture of those friction points helps a team define what a useful improvement should look like.
              </p>
              <p>
                The best first step is usually focused. Improve one important journey, agree on how to measure the result, and learn from the people who use it every day. That gives the next phase a real foundation instead of a list of features without a shared purpose.
              </p>
              <h3 id="connect-systems" className="pt-3 text-2xl font-semibold leading-tight text-foreground">Make data and systems work together</h3>
              <p>
                Useful software fits into the wider environment around it. Teams need reliable data, sensible access controls and integrations that reduce duplicate work. Planning these foundations early makes it easier to extend a solution as needs change.
              </p>
              <p>
                Automation and AI can help with repetitive tasks, search and decision support. They work best when the process is understood, the information is dependable, and people can review important outcomes. Start with a clear use case and keep a human owner accountable for the result.
              </p>
              <h3 id="measure-impact" className="pt-3 text-2xl font-semibold leading-tight text-foreground">Measure impact and keep improving</h3>
              <p>
                Track outcomes that matter to the people involved: time saved, fewer errors, faster service or a clearer view of operations. Pair those measures with feedback from users. The combination helps teams see what is working and where a small adjustment can make the experience better.
              </p>
              <p>
                Technology moves business forward when it solves a real problem and continues to adapt as the business changes. Start with people and processes, build the right foundations, and improve through evidence. That is how a digital initiative becomes part of everyday progress.
              </p>
            </div>
          </div>

          <aside className="h-fit rounded-2xl border border-foreground/10 bg-foreground/[0.025] p-6 lg:sticky lg:top-28">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">In this article</p>
            <nav aria-label="Article contents" className="mt-4 space-y-3 text-sm">
              <a className="block text-foreground hover:text-primary" href="#article-content">Overview</a>
              <a className="block text-muted-foreground hover:text-primary" href="#start-with-the-work">Start with the work</a>
              <a className="block text-muted-foreground hover:text-primary" href="#connect-systems">Connect data and systems</a>
              <a className="block text-muted-foreground hover:text-primary" href="#measure-impact">Measure impact</a>
            </nav>
          </aside>
        </div>
      </article>
    </main>
  );
}
