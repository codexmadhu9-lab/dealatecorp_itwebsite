import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { CalendarDays, Clock3, ArrowUpRight } from "lucide-react";
import { canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => ({
    links: [canonicalLink("/blog")],
    meta: [
      { title: "Blog — Dealatecorp Innovations Pvt Ltd" },
      {
        name: "description",
        content:
          "Practical perspectives on enterprise software, AI, cloud and digital transformation from the Dealatecorp team.",
      },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  return (
    <main className="blog-page pb-20 pt-4 md:pb-28 md:pt-8">
      <div className="container-x">
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="blog-card mx-auto max-w-[760px] overflow-hidden rounded-[28px]"
        >
          <div className="blog-cover relative isolate overflow-hidden">
            <img
              src="/dela.webp"
              alt="A warm, glowing view of modern technology and ideas coming together"
              className="absolute inset-0 -z-20 h-full w-full object-cover object-[68%_center]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#271b11]/55 via-[#4a2c12]/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-t from-[#1d160f]/55 to-transparent" />
            <div className="flex h-full flex-col justify-between p-6 text-white sm:p-9 md:p-11">
              <span className="w-fit rounded-full border border-white/45 bg-black/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] backdrop-blur-sm">
                Dealatecorp Journal
              </span>
              <div className="max-w-lg">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">
                  People · process · technology
                </p>
                <p className="mt-3 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                  Better technology begins with better questions.
                </p>
              </div>
            </div>
          </div>

          <div className="blog-copy px-6 py-7 sm:px-9 sm:py-9 md:px-12 md:py-10">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[15px] text-[#765e4d]">
              <span className="inline-flex items-center gap-3">
                <CalendarDays size={20} strokeWidth={1.8} className="text-[#e9a600]" />
                9th December 2026
              </span>
              <span className="inline-flex items-center gap-2 text-sm text-[#927d6d]">
                <Clock3 size={15} /> 5 min read
              </span>
            </div>

            <h1 className="blog-title mt-5 text-[27px] font-medium leading-[1.35] sm:text-3xl md:text-[36px]">
              Making digital transformation work in everyday business
            </h1>
            <p className="blog-lede mt-6 text-[17px] leading-[1.8] sm:text-[19px]">
              Technology creates value when it makes real work simpler. Start with the people,
              decisions and processes that shape a working day, then build around what they need.
            </p>

            <div className="blog-body mt-7 space-y-5 text-[16px] leading-[1.85] sm:text-[17px]">
              <p>
                Digital transformation is often described as a technology project. In practice,
                it is a change in how people do their work: how a team finds information, serves a
                customer, makes a decision or hands a task to the next person.
              </p>
              <h2>Start with the work, then choose the tools</h2>
              <p>
                Before choosing a platform, map the current workflow. Where do delays happen?
                Which steps rely on copying information between systems? What do customers or
                employees have to repeat? A clear picture of those friction points helps a team
                define what a useful improvement should look like.
              </p>
              <p>
                The best first step is usually focused. Improve one important journey, agree on
                how to measure the result, and learn from the people who use it every day. That
                gives the next phase a real foundation instead of a list of features without a
                shared purpose.
              </p>
              <h2>Make data and systems work together</h2>
              <p>
                Useful software fits into the wider environment around it. Teams need reliable
                data, sensible access controls and integrations that reduce duplicate work.
                Planning these foundations early makes it easier to extend a solution as needs
                change.
              </p>
              <p>
                Automation and AI can help with repetitive tasks, search and decision support.
                They work best when the process is understood, the information is dependable,
                and people can review important outcomes. Start with a clear use case and keep a
                human owner accountable for the result.
              </p>
              <h2>Measure impact and keep improving</h2>
              <p>
                Track outcomes that matter to the people involved: time saved, fewer errors,
                faster service or a clearer view of operations. Pair those measures with feedback
                from users. The combination helps teams see what is working and where a small
                adjustment can make the experience better.
              </p>
              <p>
                Technology moves business forward when it solves a real problem and continues to
                adapt as the business changes. Start with people and processes, build the right
                foundations, and improve through evidence. That is how a digital initiative
                becomes part of everyday progress.
              </p>
            </div>

            <div className="blog-author mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#eadfce] pt-6">
              <div>
                <p className="font-semibold text-[#523c2d]">Dealatecorp Innovations</p>
                <p className="mt-1 text-sm text-[#8b7666]">Ideas for thoughtful digital growth</p>
              </div>
              <a
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#f9edda] px-4 py-2.5 text-sm font-medium text-[#76502c] transition-colors hover:bg-[#f3dfbd]"
              >
                Talk to our team <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </motion.article>
      </div>
    </main>
  );
}
