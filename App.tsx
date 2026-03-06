import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import rahulPhoto from "./assets/rahul-photo.jpg";

type ChatRole = "user" | "bot";

type ChatMessage = {
  id: number;
  role: ChatRole;
  text: string;
};

type SkillGroup = {
  title: string;
  items: string[];
  accent: string;
};

type Project = {
  title: string;
  description: string;
  technologies: string[];
};

type Achievement = {
  title: string;
  detail: string;
};

type TimelineStep = {
  phase: string;
  detail: string;
};

const navItems = [
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Achievements", "achievements"],
  ["Journey", "journey"],
  ["Contact", "contact"],
] as const;

const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Python", "Java", "C", "SQL"],
    accent: "from-sky-500/30 to-cyan-400/15",
  },
  {
    title: "Concepts",
    items: ["Data Structures", "Algorithms", "Problem Solving", "AIML"],
    accent: "from-violet-500/30 to-fuchsia-400/15",
  },
  {
    title: "Technologies",
    items: ["HTML", "CSS", "JavaScript", "Basic Web Development"],
    accent: "from-indigo-500/30 to-blue-400/15",
  },
];

const projects: Project[] = [
  {
    title: "Personal Portfolio Website",
    description:
      "A modern responsive portfolio website built to present my education, skills, coding progress, and developer identity in a polished professional format.",
    technologies: ["HTML", "TypeScript", "CSS"],
  },
  {
    title: "Alexa Beginner Project",
    description:
      "This project is a simple Voice Assistant built using Python libraries such as SpeechRecognition, pyttsx3, pywhatkit, Wikipedia, and pyjokes.",
    technologies: ["Python"],
  },
  {
    title: "Coding Practice Projects",
    description:
      "Problem-solving implementations and coding exercises that strengthen logic building, algorithmic understanding, and core programming confidence.",
    technologies: ["Python", "Java", "DSA"],
  },
];

const achievements: Achievement[] = [
  {
    title: "100+ LeetCode Problems Solved",
    detail:
      "I am regularly solves coding challenges to improve algorithmic thinking, coding speed, and comfort with core data structure patterns.",
  },
  {
    title: "100+ Day Coding Streak",
    detail:
      "A strong coding streak highlights daily consistency, discipline, and a long-term commitment to continuous improvement.",
  },
  {
    title: "Strong Problem Solving Fundamentals",
    detail:
      "Practice includes arrays, strings, binary search, linked lists, trees, and other must-know foundational interview topics.",
  },
];

const roadmap: TimelineStep[] = [
  {
    phase: "Learning Programming",
    detail:
      "Building a solid base in Python and Java while understanding the logic, syntax, and mindset behind programming.",
  },
  {
    phase: "Practicing Data Structures",
    detail:
      "Strengthening fundamentals with arrays, strings, linked lists, trees, and binary search through regular coding practice.",
  },
  {
    phase: "Building Projects",
    detail:
      "Applying concepts in real interface-based projects to improve implementation, design thinking, and frontend development skills.",
  },
  {
    phase: "Exploring Advanced Topics",
    detail:
      "Continuing the journey by growing in software development, computer science concepts, and broader technical problem solving.",
  },
];

const quickQuestions = [
  "Give me a summary",
  "What skills do you have?",
  "Tell me about Rahul",
  "What projects have you built?",
  "How can I contact Rahul?",
  "What are your achievements?",
];

const contactLinks = [
  {
    label: "Email",
    value: "rahulsmehra.29@gmail.com",
    href: "mailto:rahulsmehra.29@gmail.com",
  },
  {
    label: "GitHub",
    value: "https://github.com/rahulmehra2005",
    href: "https://github.com/rahulmehra2005",
  },
  {
    label: "LinkedIn",
    value: "https://www.linkedin.com/in/rahul-singh-mehra-296367350",
    href: "https://www.linkedin.com/in/rahul-singh-mehra-296367350",
  },
];

const initialMessages: ChatMessage[] = [
  {
    id: 1,
    role: "bot",
    text:
      "Hi, I'm Vector — Rahul's Chatbot. I can explain Rahul's summary, education, skills, projects, achievements, roadmap, technologies, contact details, and more.",
  },
];

function getBotReply(message: string) {
  const normalized = message.toLowerCase().trim();

  if (
    normalized.includes("summary") ||
    normalized.includes("everything") ||
    normalized.includes("overview") ||
    normalized.includes("all")
  ) {
    return "Rahul Singh Mehra is a Computer Science Student and a 2nd Year M.Tech Integrated (CSE) student at NIET Greater Noida. He works with Python, Java, DSA, problem solving, and basic web development. He has solved 100+ LeetCode problems, earned a 50+ day coding streak, and is building projects while exploring software development step by step. You can also ask me about education, skills, achievements, projects, roadmap, technologies, or contact details.";
  }

  if (
    normalized.includes("who is rahul") ||
    normalized.includes("about rahul") ||
    normalized.includes("tell me about") ||
    normalized.includes("intro") ||
    normalized.includes("introduction")
  ) {
    return "Rahul Singh Mehra is a computer science student focused on learning programming, strengthening problem solving, and building modern web experiences. He is currently studying 2nd Year M.Tech Integrated (CSE) at NIET Greater Noida.";
  }

  if (
    normalized.includes("education") ||
    normalized.includes("college") ||
    normalized.includes("study") ||
    normalized.includes("student")
  ) {
    return "Rahul is a 2nd Year M.Tech Integrated (CSE) student at NIET Greater Noida. His academic journey is centered around computer science fundamentals, coding practice, and practical development skills.";
  }

  if (normalized.includes("skill") || normalized.includes("technology") || normalized.includes("tech stack") || normalized.includes("tech")) {
    return "Rahul works with Python, Java, Data Structures, Algorithms, Problem Solving, HTML, CSS, JavaScript, and basic web development. His current focus is building strong foundations and applying them in projects.";
  }

  if (normalized.includes("language") || normalized.includes("python") || normalized.includes("java")) {
    return "Rahul's current programming languages include Python and Java. He uses them to practice logic building, problem solving, and core computer science concepts.";
  }

  if (
    normalized.includes("learn") ||
    normalized.includes("learning") ||
    normalized.includes("roadmap") ||
    normalized.includes("journey") ||
    normalized.includes("future")
  ) {
    return "Rahul's learning journey includes learning programming, practicing data structures, building projects, and exploring advanced topics. He is continuously improving problem solving and growing step by step as a developer.";
  }

  if (normalized.includes("project") || normalized.includes("build") || normalized.includes("portfolio")) {
    return "Rahul's showcased projects include a Personal Portfolio Website, Web Development Projects, and Programming Practice Projects. These reflect his progress in frontend development, practical coding, and problem solving.";
  }

  if (
    normalized.includes("achievement") ||
    normalized.includes("leetcode") ||
    normalized.includes("streak") ||
    normalized.includes("experience") ||
    normalized.includes("coding")
  ) {
    return "Rahul has solved 100+ LeetCode problems and earned a 50+ day coding streak badge. His practice includes arrays, strings, binary search, linked lists, trees, and other fundamental problem-solving topics.";
  }

  if (
    normalized.includes("dsa") ||
    normalized.includes("data structure") ||
    normalized.includes("algorithm") ||
    normalized.includes("problem solving")
  ) {
    return "Rahul actively practices Data Structures and Algorithms to improve logical thinking. His current focus areas include arrays, strings, binary search, linked lists, trees, and core coding fundamentals.";
  }

  if (normalized.includes("contact") || normalized.includes("email") || normalized.includes("github") || normalized.includes("linkedin")) {
    return "You can contact Rahul through rahulsmehra.29@gmail.com. His portfolio also includes placeholder GitHub and LinkedIn links: https://github.com/rahulmehra2005 and https://www.linkedin.com/in/rahul-singh-mehra-296367350";
  }

  if (normalized.includes("deploy") || normalized.includes("deployment") || normalized.includes("host") || normalized.includes("netlify") || normalized.includes("vercel") || normalized.includes("github pages")) {
    return "This portfolio is deployment-ready for GitHub Pages, Netlify, and Vercel. Since it is a frontend project, it can be published easily on modern static hosting platforms.";
  }

  if (normalized.includes("photo") || normalized.includes("image") || normalized.includes("profile picture")) {
    return "The portfolio now includes a dedicated profile photo placeholder area in the hero section, so Rahul can easily add a personal image later.";
  }

  return "I'm still learning! You can explore the portfolio sections or ask me about Rahul's summary, education, skills, projects, achievements, roadmap, technologies, photo area, deployment, or contact details.";
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.45em] text-sky-300 md:text-base lg:text-lg">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      <p className="mt-4 text-xs leading-7 text-slate-300 md:text-sm lg:text-base">
        {description}
      </p>
    </div>
  );
}

export function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const messageEndRef = useRef<HTMLDivElement | null>(null);

  const stats = useMemo(
    () => [
      { label: "LeetCode Problems", value: "100+" },
      { label: "Coding Streak", value: "100+ Days" },
      { label: "Current Focus", value: "DSA + Web Dev + AIML" },
    ],
    []
  );

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isChatOpen]);

  const sendMessage = (content: string) => {
    const nextMessage = content.trim();
    if (!nextMessage) return;

    const timestamp = Date.now();

    setMessages((current) => [
      ...current,
      { id: timestamp, role: "user", text: nextMessage },
      { id: timestamp + 1, role: "bot", text: getBotReply(nextMessage) },
    ]);
    setInput("");
  };

  const handleChatSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#050816] text-slate-100 selection:bg-sky-500/30 selection:text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-10%] top-0 h-80 w-80 rounded-full bg-sky-500/20 blur-3xl" />
        <div className="absolute right-[-8%] top-1/3 h-96 w-96 rounded-full bg-violet-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(circle_at_center,black,transparent_80%)]" />
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/75 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <a href="#home" className="text-xl font-bold tracking-wide text-white">
               <span className="text-sky-400">PORTFOLIO</span>
            </a>
            <nav className="flex flex-wrap gap-3 text-base font-medium text-slate-200 md:justify-end">
              {navItems.map(([label, id]) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 transition hover:border-sky-400/40 hover:bg-sky-400/10 hover:text-white"
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <main className="relative z-10">
        <section id="home" className="mx-auto max-w-7xl scroll-mt-36 px-6 pb-20 pt-16 lg:px-8 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
            <div>

              <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-white md:text-5xl">
                Hi, I&apos;m <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-violet-400 bg-clip-text text-transparent">Rahul Singh Mehra.</span>
              </h1>
              <h2 className="mt-4 text-2xl font-semibold text-slate-100 md:text-3xl">
                Computer Science Student passionate about programming and continuous learning.
              </h2>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 md:text-lg">
                I&apos;m Rahul Singh Mehra, a 2nd Year M.Tech Integrated (CSE) student at NIET Greater Noida. I enjoy learning programming, improving my DSA skills, and creating clean web experiences that reflect my progress as a student developer.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-indigo-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-500/20 transition hover:-translate-y-0.5 hover:shadow-sky-500/30"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-sky-400/40 hover:bg-white/10"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="relative lg:justify-self-end">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-sky-500/20 via-indigo-500/15 to-violet-500/20 blur-2xl" />
              <div className="relative flex h-80 w-full max-w-sm items-center justify-center overflow-hidden rounded-[2rem] border border-dashed border-sky-400/40 bg-slate-900/80 p-4 text-center text-sm text-slate-300 shadow-2xl shadow-sky-950/30 backdrop-blur-xl sm:h-96 sm:p-5">
                <div className="flex-1 flex items-center justify-center">
                  <img
                    src={rahulPhoto}
                    alt="Rahul Singh Mehra"
                    className="w-64 h-90 rounded-3xl object-cover border border-cyan-400/60 shadow-[0_0_40px_rgba(34,211,238,0.45)]"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] border border-sky-400/20 bg-gradient-to-r from-sky-500/10 via-slate-900/80 to-violet-500/10 p-6 text-center shadow-lg shadow-sky-950/20">
            <p className="text-2xl font-bold tracking-tight text-white md:text-3xl">
              Learning, building, and growing through coding, problem solving and software development.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-3xl font-bold text-white">{stat.value}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="about" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16 lg:px-8">
          <SectionHeading
            eyebrow="About Me"
            title="A student developer focused on steady progress"
            description="My journey in computer science is driven by consistency, curiosity, and practical learning. I am enjoying understanding how code works, solving algorithmic problems, and applying ideas through simple but meaningful web projects."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Programming Mindset",
                text: "I am building confidence in programming through Python and Java while improving logical thinking with regular coding practice.",
              },
              {
                title: "Problem Solver",
                text: "I actively solves coding questions to strengthen data structures, algorithms, and analytical thinking fundamentals.",
              },
              {
                title: "Future Ready",
                text: "I am exploring software development step by step with the goal of becoming a capable and versatile developer.",
              },
            ].map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-white/5 p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/8"
              >
                <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-base leading-8 text-slate-300 md:text-lg">{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16 lg:px-8">
          <SectionHeading
            eyebrow="Skills"
            title="Core strengths I am developing"
            description="My current toolkit combines programming languages, problem-solving concepts, and frontend technologies that support my growth as a computer science student and aspiring developer."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <article
                key={group.title}
                className="overflow-hidden rounded-3xl border border-white/10 bg-slate-900/70 shadow-lg shadow-black/20 backdrop-blur-sm"
              >
                <div className={`h-2 bg-gradient-to-r ${group.accent}`} />
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 transition hover:border-sky-400/30 hover:bg-sky-400/10"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16 lg:px-8">
          <SectionHeading
            eyebrow="Projects"
            title="Projects that reflect my learning journey"
            description="These showcase cards highlight the types of projects I am building while improving frontend development, practical implementation, and confidence as a learner."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="group rounded-3xl border border-white/10 bg-gradient-to-b from-white/6 to-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-sky-400/30"
              >
                <div className="inline-flex rounded-full border border-sky-400/20 bg-sky-400/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.2em] text-sky-300">
                  Featured Project
                </div>
                <h3 className="mt-5 text-2xl font-bold text-white">{project.title}</h3>
                <p className="mt-3 text-base leading-8 text-slate-300 md:text-lg">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-300">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href="https://github.com/rahulmehra2005"
                  className="mt-6 inline-flex items-center rounded-xl border border-white/10 px-4 py-2 text-sm font-medium text-white transition hover:border-sky-400/40 hover:bg-sky-400/10"
                >
                  GitHub Link
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="achievements" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16 lg:px-8">
          <SectionHeading
            eyebrow="Achievements"
            title="Coding consistency and problem-solving growth"
            description="I am steadily improving through coding platforms, daily consistency, and repeated practice of the fundamentals that matter most in computer science."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="grid gap-6">
              {achievements.map((achievement) => (
                <article
                  key={achievement.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:border-violet-400/30 hover:bg-white/8"
                >
                  <h3 className="text-2xl font-bold text-white">{achievement.title}</h3>
                  <p className="mt-3 text-base leading-8 text-slate-300 md:text-lg">{achievement.detail}</p>
                </article>
              ))}
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-6 backdrop-blur-sm">
              <h3 className="text-2xl font-bold text-white">Problem Solving Focus Areas</h3>
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {["Arrays", "Strings", "Search Algorithms", "Linked Lists", "Trees", "Queue", "Sorting Algorithms", "Fundamentals","SQL"].map((topic) => (
                  <div
                    key={topic}
                    className="rounded-2xl border border-white/8 bg-white/5 px-4 py-4 text-center text-sm font-medium text-slate-200"
                  >
                    {topic}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="journey" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16 lg:px-8">
          <SectionHeading
            eyebrow="Learning Journey"
            title="A roadmap shaped by practice and curiosity"
            description="Every stage of my learning path adds a new layer of confidence, from programming basics to DSA practice, project building, and broader software development exploration."
          />

          <div className="mt-12 space-y-6">
            {roadmap.map((step, index) => (
              <article
                key={step.phase}
                className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 md:grid-cols-[80px_1fr] md:items-start"
              >
                <div className="flex md:justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-violet-500 text-lg font-bold text-white shadow-lg shadow-sky-900/30">
                    0{index + 1}
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">{step.phase}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-300 md:text-base">{step.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl scroll-mt-36 px-6 py-16 lg:px-8">
          <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-sky-500/10 via-slate-900/80 to-violet-500/10 p-8 md:p-10">
            <SectionHeading
              eyebrow="Contact"
              title="Let's connect and grow together"
              description="I am currently learning, building, and improving every day. You can reach out through the contact links below for opportunities, collaboration, or networking."
            />

            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  className="rounded-3xl border border-white/10 bg-black/20 p-5 transition hover:border-sky-400/30 hover:bg-black/30"
                >
                  <p className="text-xs uppercase tracking-[0.25em] text-sky-300/70">{link.label}</p>
                  <p className="mt-3 break-all text-base font-semibold text-white">{link.value}</p>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-400 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Rahul Singh Mehra. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-4">
          </div>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-50 flex max-w-[calc(100vw-2rem)] flex-col items-end gap-3">
        <div
          className={`w-[min(410px,calc(100vw-2rem))] origin-bottom-right overflow-hidden rounded-[1.6rem] border border-white/10 bg-slate-950/95 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 ${isChatOpen ? "pointer-events-auto translate-y-0 scale-100 opacity-100" : "pointer-events-none translate-y-6 scale-95 opacity-0"
            }`}
        >
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <div>
              <h3 className="text-base font-bold text-white">Vector</h3>
              <p className="text-xs text-slate-400">Rahul&apos;s Chatbot</p>
            </div>
            <button
              type="button"
              onClick={() => setIsChatOpen(false)}
              className="rounded-full border border-white/10 px-3 py-1 text-xs text-slate-300 transition hover:border-sky-400/30 hover:text-white"
            >
              Close
            </button>
          </div>

          <div className="max-h-[26rem] space-y-4 overflow-y-auto px-4 py-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-6 ${message.role === "user"
                    ? "rounded-br-md bg-gradient-to-r from-sky-500 to-indigo-500 text-white"
                    : "rounded-bl-md border border-white/10 bg-white/6 text-slate-200"
                    }`}
                >
                  {message.text}
                </div>
              </div>
            ))}
            <div ref={messageEndRef} />
          </div>

          <div className="border-t border-white/10 px-4 py-3">
            <div className="mb-3 flex flex-wrap gap-2">
              {quickQuestions.map((question) => (
                <button
                  key={question}
                  type="button"
                  onClick={() => sendMessage(question)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:border-sky-400/30 hover:bg-sky-400/10 hover:text-white"
                >
                  {question}
                </button>
              ))}
            </div>

            <form onSubmit={handleChatSubmit} className="flex items-center gap-2">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask about summary, contact, skills, projects..."
                className="h-11 flex-1 rounded-xl border border-white/10 bg-white/5 px-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-sky-400/40"
              />
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-sky-500 to-violet-500 px-4 text-sm font-semibold text-white transition hover:brightness-110"
              >
                Send
              </button>
            </form>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsChatOpen((open) => !open)}
          className="group inline-flex items-center gap-3 rounded-full border border-sky-400/30 bg-gradient-to-r from-sky-500 to-violet-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-sky-900/30 transition duration-300 hover:-translate-y-0.5 hover:shadow-sky-900/40"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-base">✦</span>
          <span>{isChatOpen ? "Hide Vector" : "Chat with Vector"}</span>
        </button>
      </div>
    </div>
  );
}
