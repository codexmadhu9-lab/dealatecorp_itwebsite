import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, CalendarDays, Clock3 } from "lucide-react";
import { canonicalLink } from "@/lib/seo";

export const Route = createFileRoute("/blog")({
  head: () => ({
    links: [canonicalLink("/blog")],
    meta: [
      { title: "Blog | Dealatecorp Innovations Pvt Ltd" },
      {
        name: "description",
        content:
          "A beginner's guide to software careers, IT training, technical skills and job placements.",
      },
    ],
  }),
  component: BlogPage,
});

type Article = {
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  subtitle: string;
  excerpt: string;
  intro: string;
  image?: string;
  posterTitle: string;
  posterKicker: string;
  posterTone: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
};

const articles: Article[] = [
  {
    slug: "start-your-software-career",
    category: "Career guide",
    date: "Date to be announced",
    readTime: "10 min read",
    title:
      "Start Your Software Career: The Complete Beginner's Guide to IT Training, Skills and Job Placements",
    subtitle: "Your step-by-step path from first lesson to first job",
    excerpt:
      "Software is one of the most stable and rewarding career paths today, and you do not need a computer science degree to begin. You need a clear direction, structured training and steady practice.",
    intro: "This guide walks you through each step, from your first lesson to your first job.",
    image: "/images/software-career-guide.png",
    posterTitle: "Start your\nsoftware career.",
    posterKicker: "CAREER GUIDE · 01",
    posterTone: "blue",
    sections: [
      {
        heading: "Why Choose a Career in Software?",
        paragraphs: [
          "The IT services industry hires across development, testing, consulting and AI. Every enterprise software development company needs skilled people, and the career offers strong salary growth, remote work options and constant learning. Many beginners start by searching for IT services near me to find local employers, training partners and internships, which makes workshops, mentors and hiring events easier to reach.",
        ],
      },
      {
        heading: "Step 1: Understand the Major Career Paths",
        paragraphs: [
          "Choose one direction first. You can widen your skills later.",
          "Web and application development: building what users see and the systems behind it. Data, AI and machine learning: organisations rely on ML development services and AI software development services to automate decisions and predict trends. CRM and cloud: Salesforce is a leading platform and a good entry point without heavy coding. Quality and testing: every product must be tested before release, making it one of the easiest ways in.",
        ],
      },
      {
        heading: "Step 2: Build Your Foundation",
        paragraphs: [
          "Learn how computers think: variables, loops, conditions, functions, data structures and simple algorithms. Practise small programs daily. Learn how databases store information and how Git tracks your work. A strong base makes every later course easier.",
        ],
      },
      {
        heading: "Step 3: Learn Front End Development",
        paragraphs: [
          "Front end development is the visible layer of any website or app. Start with HTML for structure, CSS for design and JavaScript for interactivity, then move to a framework such as React. Build a portfolio page, a to-do app or a landing page. These projects give employers something to see in minutes.",
        ],
      },
      {
        heading: "Step 4: Master Backend Development",
        paragraphs: [
          "Backend development covers servers, databases, security, logins and APIs. It turns you from a page designer into a complete developer. Understand how a request travels from browser to server and how data is stored safely.",
          "Python is clean and beginner friendly. Python backend development with Django or Flask lets you build APIs and automation tools, and Python web development is a practical specialisation for websites and portals. Java is the backbone of banking, insurance, telecom and large enterprise systems, and opens doors to stable, long-term roles.",
        ],
      },
      {
        heading: "Step 5: Choose a Full Stack Course",
        paragraphs: [
          "Full stack developers know both front end and back end, which employers value highly. A Python full stack developer course covers front end tools, Python, databases and deployment in one path and suits beginners who want flexible, modern skills. A full stack Java developer course combines Java, databases, front end tools and enterprise frameworks, and suits those aiming for large companies. When comparing programmes, look for hands-on projects, experienced trainers and regular assessments rather than theory alone.",
        ],
      },
      {
        heading: "Step 6: Explore Salesforce",
        paragraphs: [
          "Salesforce offers high demand and a clear growth path. Salesforce developer training teaches Apex, Lightning components and integrations, and Salesforce classes online let students and working professionals learn at their own pace. With experience you can move into Salesforce consultant services, advising businesses on setting up and scaling their CRM. Certifications add credibility.",
        ],
      },
      {
        heading: "Step 7: Add Generative AI Skills",
        paragraphs: [
          "AI is changing how software is designed, written and tested. Generative AI training explains how language models work, how to write effective prompts and how to build AI features into real applications. Generative AI courses go deeper into model integration, workflow automation and responsible AI use. These skills make you more productive in any software role.",
        ],
      },
      {
        heading: "Step 8: Consider a Software Testing Course",
        paragraphs: [
          "Not everyone starts as a developer. A software testing course teaches manual testing, automation tools, bug reporting and test planning. Testers are essential to every release, and many later move into development, automation engineering or quality leadership.",
        ],
      },
      {
        heading: "Step 9: Build a Portfolio of Real Projects",
        paragraphs: [
          "Employers trust proof more than promises. Create three to five projects, such as a responsive business website, a Python API, a small Salesforce app or a simple AI tool. Host the code on GitHub and explain the problem each project solves. A clean portfolio often matters more than a long list of certificates.",
        ],
      },
      {
        heading: "Step 10: Prepare for Placements and Interviews",
        paragraphs: [
          "Choose an institute that supports placements with resume building, mock interviews, aptitude practice and company connections. Good job placement assistance includes communication training, not just referrals. Revise core concepts, practise coding questions and rehearse explaining your projects out loud, because confidence matters as much as technical knowledge.",
        ],
      },
      {
        heading: "Step 11: Apply Smartly and Keep Learning",
        paragraphs: [
          "Build a professional resume and a complete LinkedIn profile, then apply to internships and trainee roles at IT companies, startups and product firms. Treat your first job as a classroom, keep earning relevant certifications and stay current with industry trends.",
        ],
      },
      {
        heading: "Common Mistakes to Avoid",
        paragraphs: [],
        bullets: [
          "Jumping between technologies without finishing any.",
          "Watching tutorials without building projects.",
          "Choosing a course only for low cost, without checking the syllabus or trainers.",
          "Ignoring soft skills such as communication and teamwork.",
          'Waiting to feel "ready" before applying.',
        ],
      },
      {
        heading: "Final Thoughts",
        paragraphs: [
          "A software career is built one step at a time. Pick a path, learn the fundamentals, specialise with the right course, build real projects and prepare seriously for placements. Whether you choose Python, Java, Salesforce, testing or AI, consistency matters more than speed.",
        ],
      },
    ],
  },
];

function BlogPage() {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  if (selectedArticle) {
    return (
      <main className="container-x pb-20 pt-8 md:pb-28 md:pt-12">
        <article className="mx-auto max-w-4xl">
          <button
            type="button"
            onClick={() => setSelectedArticle(null)}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            All articles
          </button>
          {selectedArticle.image ? (
            <img
              src={selectedArticle.image}
              alt="Software developer working at dual monitors in an office"
              className="blog-detail-image"
            />
          ) : (
            <div
              className={`blog-poster blog-poster-${selectedArticle.posterTone} blog-detail-poster`}
            >
              <div className="blog-poster-grid" aria-hidden="true" />
              <span className="blog-poster-kicker">{selectedArticle.posterKicker}</span>
              <span className="blog-poster-heading">{selectedArticle.posterTitle}</span>
              <span className="blog-poster-mark" aria-hidden="true">
                <BookOpen size={38} strokeWidth={1.25} />
              </span>
            </div>
          )}
          <div className="px-1 pt-8 sm:px-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
              <span className="rounded-full bg-primary/10 px-3 py-1 font-medium text-primary">
                {selectedArticle.category}
              </span>
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={15} aria-hidden="true" />
                {selectedArticle.date}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock3 size={15} aria-hidden="true" />
                {selectedArticle.readTime}
              </span>
            </div>
            <h1 className="mt-5 text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl md:text-5xl">
              {selectedArticle.title}
            </h1>
            <p className="mt-4 max-w-3xl text-lg font-medium leading-relaxed text-foreground">
              {selectedArticle.subtitle}
            </p>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {selectedArticle.excerpt}
            </p>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
              {selectedArticle.intro}
            </p>
            <div className="blog-body mt-10 max-w-3xl space-y-8">
              {selectedArticle.sections.map((section) => (
                <section key={section.heading}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-6">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
    );
  }

  return (
    <main className="container-x pb-20 pt-8 md:pb-28 md:pt-12">
      <header className="mb-8 flex flex-col justify-between gap-4 border-b border-border pb-7 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">
            Ideas &amp; perspectives
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            The Dealatecorp journal
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
            Notes on technology, thoughtful design and building better digital experiences.
          </p>
        </div>
        <span className="text-sm text-muted-foreground">{articles.length} articles</span>
      </header>

      <section
        aria-label="Latest articles"
        className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 md:gap-7"
      >
        {articles.map((article, index) => (
          <article
            key={article.slug}
            className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card"
          >
            <button
              type="button"
              onClick={() => setSelectedArticle(article)}
              className={`blog-poster blog-poster-${article.posterTone} w-full text-left`}
              aria-label={`Read ${article.title}`}
            >
              {article.image ? (
                <img src={article.image} alt="" className="blog-card-image" />
              ) : (
                <>
                  <span className="blog-poster-grid" aria-hidden="true" />
                  <span className="blog-poster-kicker">{article.posterKicker}</span>
                  <span className="blog-poster-heading">{article.posterTitle}</span>
                  <span className="blog-poster-mark" aria-hidden="true">
                    <BookOpen size={31} strokeWidth={1.25} />
                  </span>
                  <span className="blog-poster-index">0{index + 1}</span>
                </>
              )}
            </button>
            <div className="flex flex-1 flex-col p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <CalendarDays size={15} className="text-primary" aria-hidden="true" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock3 size={15} className="text-primary" aria-hidden="true" />
                  {article.readTime}
                </span>
              </div>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
                {article.category}
              </p>
              <h2 className="mt-2 text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl">
                {article.title}
              </h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted-foreground sm:text-base">
                {article.excerpt}
              </p>
              <button
                type="button"
                onClick={() => setSelectedArticle(article)}
                className="mt-6 inline-flex w-fit items-center gap-2 rounded-full py-2 text-sm font-semibold text-primary transition-colors hover:text-primary/75"
              >
                Read article{" "}
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
