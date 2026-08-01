/* i18n — EN source, FR parallel. data-i18n="key" on elements.
   EN default; auto-switch to FR when navigator.language starts with "fr".
   Choice persists in localStorage("lang"). */

const I18N = {
  en: {
    // meta
    "meta.index.title": "Pierre-Antoine Descôteaux — AI consulting for small and mid-sized organizations",
    "meta.index.desc": "Training, workflow automation and AI tool implementation for businesses and nonprofits in Quebec and Canada. Practical, honest, bilingual.",
    "meta.services.title": "Services — AI training, automation and implementation",
    "meta.services.desc": "Workshops, workflow automation, AI tool rollout and web tools for SMBs and nonprofits. Find what fits your organization.",

    // nav / footer
    "nav.home": "Home",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "nav.tag": "AI consulting",
    "footer.line": "AI consulting for organizations in Quebec and Canada.",
    "footer.contact": "Write to us",

    // hero
    "hero.lead": "We help small and mid-sized organizations in Quebec and Canada put AI to work: training your team, automating the repetitive stuff, and setting up tools that fit how you actually work.",
    "hero.cta1": "See what's possible",
    "hero.cta2": "Talk to us",

    // why now

    // what we do
    "what.eyebrow": "What we do",
    "what.title": "Four ways we help",
    "what.1.title": "Training & workshops",
    "what.1.body": "Hands-on sessions your team can use the next morning. From half-day intros to role-specific deep dives.",
    "what.2.title": "Workflows & automation",
    "what.2.body": "We find the repetitive work and make it disappear. Invoices, reports, data entry, follow-ups.",
    "what.3.title": "AI tools, set up right",
    "what.3.body": "Choosing the right tool is half the job. Getting people to actually use it is the other half. We do both.",
    "what.4.title": "Websites & digital tools",
    "what.4.body": "Sites and internal tools built quickly with AI, and owned entirely by you.",

    // who it's for
    "who.eyebrow": "Who it's for",
    "who.title": "Built for two kinds of organizations",
    "who.smb.title": "Businesses",
    "who.smb.body": "You want results, not a research project. We start with what saves time or money fastest, prove it works, then grow from there.",
    "who.smb.li1": "Manufacturing, services, retail, professional firms",
    "who.smb.li2": "First pilots that pay for themselves",
    "who.smb.li3": "Your team trained to run things without us",
    "who.npo.title": "Nonprofits & community organizations",
    "who.npo.body": "You need more capacity without more payroll. We know the sector, and we take the ethics questions as seriously as you do.",
    "who.npo.li1": "Training designed for tight budgets",
    "who.npo.li2": "Privacy and mission fit come first",
    "who.npo.li3": "Some training qualifies for government funding — we help you check",

    // how it works
    "how.eyebrow": "How it works",
    "how.title": "Start small. Prove it. Then grow.",
    "how.1.title": "Understand",
    "how.1.body": "We sit down with your team and look at how work actually happens. Then we point to the handful of places where AI would genuinely help. No jargon, no 40-page report.",
    "how.2.title": "Pilot",
    "how.2.body": "We start with one thing: a workshop, one automated process, one tool rolled out properly. Small enough to be safe, real enough to matter.",
    "how.3.title": "Level up",
    "how.3.body": "Once the first win lands, we build from there. Your team learns to run what we build. You own all of it.",

    // ethics
    "ethics.eyebrow": "Responsible AI",
    "ethics.title": "We take the ethics part seriously",
    "ethics.body": "Not as a marketing line. In practice it means being honest about what AI shouldn't do, protecting your data and your clients', and making sure the people whose work changes are in the room when decisions get made. If you work in the community sector, you already know why this matters.",

    // cta band
    "cta.title": "The first conversation is free",
    "cta.body": "Tell us what's eating your team's time. We'll tell you honestly whether AI can help. And if it can't, we'll say so.",
    "cta.btn": "Write to us",

    // ---- services page ----
    "svc.hero.title": "Services",
    "svc.hero.lead": "Everything below is something we can do with you today. Answer two quick questions and we'll point you at the best place to start — or just browse.",

    "survey.title": "Where should you start?",
    "survey.sub": "Two questions. Nothing is saved or sent anywhere.",
    "survey.q1": "What do you want AI to do for you?",
    "survey.g.train": "Train our people",
    "survey.g.automate": "Automate repetitive work",
    "survey.g.tools": "Implement AI tools",
    "survey.g.web": "Build web & digital tools",
    "survey.g.unsure": "Not sure yet",
    "survey.q2": "What matters most to you?",
    "survey.p.efficiency": "Efficiency & cost",
    "survey.p.people": "Bringing our team along",
    "survey.p.ethics": "Doing it responsibly",
    "survey.p.edge": "Staying competitive",
    "survey.note": "Recommendations update as you answer.",
    "survey.reset": "Clear answers",
    "survey.reco.label": "Recommended",
    "survey.banner.unsure": "Not sure is a fine place to start. Most organizations begin with a foundations workshop or a workflow audit — both are highlighted below.",

    "grp.training.title": "Training & workshops",
    "grp.workflow.title": "Workflows & automation",
    "grp.tools.title": "Tool implementation",
    "grp.web.title": "Web & digital tools",

    "s.found.title": "AI foundations for teams",
    "s.found.outcome": "A half-day that takes your whole team from \"AI is scary\" to \"here's what I'd use it for.\" Live demos with your real work situations.",
    "s.found.meta": "Half-day workshop · on-site or remote",
    "s.hands.title": "Hands-on with AI assistants",
    "s.hands.outcome": "A practical working session: everyone leaves with prompts, habits and shortcuts for their own job. No theory slides.",
    "s.hands.meta": "2–4 hours · small groups",
    "s.npo.title": "AI for nonprofits",
    "s.npo.outcome": "Grant writing, communications, admin work: where AI can add capacity in a nonprofit, and where it has no business being. Ethics built in, not bolted on.",
    "s.npo.meta": "Half-day · adapted to your mission",
    "s.policy.title": "Responsible AI & usage guidelines",
    "s.policy.outcome": "A working session that ends with a real, one-page AI policy for your organization: what's allowed, what isn't, and how to handle data.",
    "s.policy.meta": "2–3 hours · leadership & staff",
    "s.exec.title": "Leadership briefing",
    "s.exec.outcome": "Two hours for decision-makers: what AI changes in your industry, what it costs, what to ignore. Straight answers to direct questions.",
    "s.exec.meta": "2 hours · executive teams & boards",

    "s.audit.title": "Workflow audit & opportunity map",
    "s.audit.outcome": "We map how work flows through your organization and hand you a shortlist of automations ranked by effort and payoff.",
    "s.audit.meta": "1–2 weeks · report + working session",
    "s.build.title": "Automation build",
    "s.build.outcome": "Pick one process — invoicing, reporting, intake, follow-ups — and we build the automation, test it with your team, and document it.",
    "s.build.meta": "Scoped per project · you own the result",
    "s.assist.title": "Custom AI assistant setup",
    "s.assist.outcome": "An assistant that knows your documents, your tone and your rules. Set up in your tools, with your team trained to maintain it.",
    "s.assist.meta": "1–3 weeks · includes training",

    "s.select.title": "Tool selection & rollout",
    "s.select.outcome": "We cut through the vendor noise, pick the tool that fits your needs and budget, and run the rollout so it sticks.",
    "s.select.meta": "Scoped per project",
    "s.adopt.title": "Adoption & enablement support",
    "s.adopt.outcome": "You already have the tools. We make sure people use them: office hours, champions, refresher sessions, honest measurement.",
    "s.adopt.meta": "Monthly · flexible format",

    "s.web.title": "AI-built websites",
    "s.web.outcome": "A clean, fast site built in days instead of months. Bilingual if you need it. You keep full ownership, no platform lock-in.",
    "s.web.meta": "1–3 weeks · from brief to live",
    "s.proto.title": "Internal tools & prototypes",
    "s.proto.outcome": "That spreadsheet held together with tape? We turn it into a small internal tool your team actually enjoys using.",
    "s.proto.meta": "Scoped per project",

    "faq.title": "Common questions",
    "faq.1.q": "What does this cost?",
    "faq.1.a": "It depends on scope, and we know that answer is annoying. So: workshops are the most affordable way in, builds are scoped with a fixed price before we start, and you'll never get a surprise invoice. Ask us and you'll get a straight number.",
    "faq.2.q": "Do we need to be technical?",
    "faq.2.a": "No. Most of our work is with teams who have no technical staff at all. Everything we build comes with plain-language documentation and training.",
    "faq.3.q": "What about our data?",
    "faq.3.a": "We help you pick tools with sane privacy terms, keep sensitive data out of the wrong places, and comply with Quebec's Law 25. It's part of every mandate, not an add-on.",
    "faq.4.q": "Can we get funding for training?",
    "faq.4.a": "Sometimes, yes. Some workforce training in Quebec qualifies for government subsidy programs. We'll help you figure out if yours does.",

    "svc.cta.title": "Not sure where to start?",
    "svc.cta.body": "That's what the first conversation is for. It's free, and it ends with a concrete suggestion — even if the suggestion is \"you don't need us yet.\"",
    "svc.cta.btn": "Write to us",

    // fears (landing)
    "fears.eyebrow": "The honest part",
    "fears.title": "The fears are real. Let's talk about them.",
    "fears.intro": "Most conversations about AI skip this part. We'd rather start with it.",
    "fears.jobs.q": "Will AI replace our jobs?",
    "fears.jobs.a": "Some tasks will disappear. Whole jobs, much less often. What we actually see: the work shifts — less re-typing and copy-pasting, more judgment, more time with people. Our training exists so your team is the one holding the tool. And when a change to someone's role looks likely, we say it out loud instead of dancing around it.",
    "fears.trust.q": "Can we trust what it produces?",
    "fears.trust.a": "Not blindly, no. AI makes mistakes, and it makes them with a straight face. That's why every setup we do comes with verification habits and clear rules about what never goes out without human review. We'll show you where AI is dependable and where it isn't — both lists are long.",
    "fears.hard.q": "Is this too complicated for us?",
    "fears.hard.a": "If you can write an email, you can learn this. Most organizations are earlier in this than they think, and that's fine — the basics pay off within weeks, not years. Complicated comes later, if you ever need it at all.",

    // maturity levels (landing)
    "lvl.eyebrow": "Where are you on the curve?",
    "lvl.title": "Where are you on the AI ladder?",
    "lvl.intro": "Pick the sentence that sounds like your organization.",
    "lvl.1.tab": "We haven't really started",
    "lvl.1.looks": "AI is on your radar, but nobody's had the time to dig in. Maybe someone tried ChatGPT once.",
    "lvl.2.tab": "A few people use it",
    "lvl.2.looks": "Somebody on the team uses ChatGPT or Claude. Results depend entirely on who's asking.",
    "lvl.3.tab": "We use it every day",
    "lvl.3.looks": "Subscriptions are paid. People genuinely use it for their work. It feels like you're covered.",
    "lvl.4.tab": "We're pretty advanced",
    "lvl.4.looks": "Custom assistants, maybe a few automations. Someone internal genuinely gets it.",

    // new FAQ entries
    "faq.5.q": "Do we need expensive subscriptions?",
    "faq.5.a": "Usually no. Most AI tools are sold like office software: a monthly subscription per person, in the range of a streaming service to a phone plan. The \"pay per use\" costs you may have heard about (called tokens — how AI companies meter usage, a bit like kilowatt-hours for electricity) only matter once you run automations, and even then a typical small organization spends tens of dollars a month, not thousands. We put real numbers on this before you commit to anything.",
    "faq.6.q": "Our team already has ChatGPT or Claude. What would you add?",
    "faq.6.a": "Those subscriptions are the engine; most organizations drive them in first gear. On top of them we set up assistants that know your documents, reusable skills (saved instructions anyone on the team can rerun), and automations for recurring processes. That layer is where the hours come back — and it's what training covers, so your team can build it themselves.",
    "faq.7.q": "How fast do we see results?",
    "faq.7.a": "A workshop pays off the same week — people leave with working habits. Automations take two to six weeks depending on the process. What we don't promise: transformation overnight, or numbers we can't back up.",

    // training previews (grounded in Anthropic Academy curricula)
    "pv.title": "What's inside",
    "pv.found.1": "What generative AI actually is — and how it gets things wrong",
    "pv.found.2": "A simple working method: hand off the task, describe it well, judge the result, stay careful",
    "pv.found.3": "Live demos on your team's real tasks, not canned examples",
    "pv.found.4": "You leave with: every participant completes one real AI-assisted task, start to finish",
    "pv.hands.1": "Prompting that works: from vague ask to usable result",
    "pv.hands.2": "Organizing your AI work: projects, saved instructions, reusable setups",
    "pv.hands.3": "Practice rounds on each person's actual job",
    "pv.hands.4": "You leave with: your own prompts rewritten, and a workspace set up for your role",
    "pv.npo.1": "AI-assisted research and writing: grants, donor communications, reports",
    "pv.npo.2": "Privacy and data rules for community organizations",
    "pv.npo.3": "Making sense of program data with AI",
    "pv.npo.4": "You leave with: one documented AI workflow for a recurring task, like grant research",
    "pv.policy.1": "What to allow, what to ban, what always needs human review",
    "pv.policy.2": "Data privacy and Quebec's Law 25, in plain words",
    "pv.policy.3": "Being transparent with clients and staff about AI use",
    "pv.policy.4": "You leave with: a one-page AI policy draft for your organization",
    "pv.exec.1": "How AI actually works — enough to make decisions, zero jargon",
    "pv.exec.2": "Where it's dependable and where it fails, shown live",
    "pv.exec.3": "What adoption really costs, and what to measure",
    "pv.exec.4": "You leave with: an answer to \"which workflows first, and why\"",

    // v2 design keys
    "hero.t1": "AI feels like a lot.",
    "hero.t2": "It doesn't have to.",
    "stats.eyebrow": "What the data says",
    "stats.title": "A few honest numbers",
    "stats.1.n": "24%",
    "stats.1.t": "more productive — the measured gap between Canadian small businesses that use AI and those that don't (BDC, 2025)",
    "stats.2.n": "73%",
    "stats.2.t": "of Quebec businesses say they don't know where to start with AI (CPQ, 2024)",
    "stats.3.n": "64%",
    "stats.3.t": "of Canadian nonprofits that use AI have no usage policy at all (Imagine Canada, 2025)",
    "stats.note": "We exist for the second number — and to keep you out of the third.",
    "what.1.fmt": "2 h — half-day",
    "what.2.fmt": "Audit → build",
    "what.3.fmt": "Choose → roll out",
    "what.4.fmt": "Days, not months",
    "svc.more": "See details",
    "modal.cta": "Ask about this service",
    "modal.curriculum": "See the full curriculum",
    "nav.faq": "FAQ",

    // levels
    "level.start": "Getting started",
    "level.up": "Leveling up",
    "level.all": "All levels",

    // new services
    "grp.advisory.title": "Advisory & custom",
    "s.startup.title": "AI for startup founders",
    "s.startup.outcome": "Build, market and operate with a tiny team: where AI fits across your company, and how to keep quality under control while moving fast.",
    "s.startup.meta": "1.5–3 h · founders & small teams",
    "s.advisory.title": "Ongoing advisory",
    "s.advisory.outcome": "A standing line to someone who knows AI and knows your context. Questions by email or text, working sessions when you need them.",
    "s.advisory.meta": "Hourly, or a bank of hours",
    "pv.advisory.1": "Direct access by email or text, answers within a business day",
    "pv.advisory.2": "Working sessions on demand, no minimum engagement",
    "pv.advisory.3": "$185/h for businesses · $140/h for nonprofits",
    "pv.advisory.4": "A bank of hours brings the rate down — ask us",
    "s.custom.title": "Something we didn't list?",
    "s.custom.outcome": "Tell us what your team needs to learn or fix. If we can genuinely teach it or build it, we'll design a custom session. If we can't, we'll say so and point you to someone who can.",

    // approach FAQ
    "faq.8.q": "Do we have to buy new tools to work with you?",
    "faq.8.a": "No. We start with what you already have — most organizations pay for tools they barely use, and the first wins usually come from using those properly. When something new is genuinely needed, we'll recommend it and learn it alongside you. We know the AI space well, but we won't pretend to already master software we've never touched.",

    // demo (landing)
    "demo.eyebrow": "See it in action",
    "demo.title": "Watch a task disappear",
    "demo.intro": "Pick a task. This is the kind of result a trained team gets in under a minute — a real example, replayed here for show.",
    "demo.t1": "Reply to a tricky client email",
    "demo.t2": "Summarize a 30-page report",
    "demo.t3": "Turn messy notes into action items",
    "demo.o1": "Hi Martine, thanks for flagging this — you're right that the delivery slipped, and that's on us. Here's what I can do today: we ship the replacement tomorrow at no charge, and I'll call you Thursday to confirm it arrived. Thanks for your patience with us. — Marc",
    "demo.o2": "The report says three things. Revenue is stable but concentrated: two clients make up 61% of it. Costs rose 8%, almost entirely from shipping. And the team's top request — better scheduling — appears on 14 of 30 pages. Suggestion: fix scheduling first; it touches both other problems.",
    "demo.o3": "1. Marie calls the supplier about the January price change (by Friday). 2. Sam drafts the new onboarding checklist (next week). 3. Everyone sends holiday availability before Thursday. 4. Parked for next meeting: the website redesign and the Rimouski contract.",
    "demo.label": "Example output — generated with Claude once, replayed here",
    "demo.run": "Run it",

    // curriculum page
    "cur.back": "← All services",
    "cur.print": "Print or save as PDF",
    "cur.audience": "Who it's for",
    "cur.duration": "Duration",
    "cur.level": "Level",
    "cur.modules": "Curriculum",
    "cur.outcomes": "What you leave with",
    "cur.cta": "Book this training",

    // ---- S4: overrides (last key wins) + additions ----
    "level.start": "101 · Getting started",
    "grp.advisory.title": "Advisory",
    "nav.approach": "Approach",
    "nav.blog": "Articles",
    "ethics.link": "Read our AI use policy →",

    // demo v2 — beyond-casual examples
    "demo.intro": "Pick a task. This is what it looks like once things are set up properly — a step past chatting with a bot.",
    "demo.t1": "Pull order data out of a messy PDF invoice",
    "demo.o1": "Extracted 14 line items from the scanned invoice into your order sheet. Two flagged for review: SKU 4417 is priced 12% above the June agreement, and the shipping line appears twice. Total after corrections: $8,214.60. A draft email to the supplier about the price gap is waiting in your outbox.",
    "demo.t2": "Draft a grant section from program notes",
    "demo.o2": "Drafted the \"Community Impact\" section from your program notes, following the funder's required structure: 180 participants served, 72% completion rate, two testimonials pulled from your March report. Still missing before submission: the 2025 budget figure and one support letter — both flagged where they belong.",
    "demo.t3": "The Monday report that writes itself",
    "demo.o3": "Weekly ops report, generated Monday 7:00 — 42 orders (up 8%), three delayed shipments, all with the same carrier, follow-up drafted. One payroll anomaly: 6.5 h of overtime logged Saturday, unusual for this season. Full breakdown in the shared drive before anyone opened a laptop.",
    "demo.label": "Real examples of what set-up assistants and automations produce — replayed here",

    // why / dream section
    "dream.eyebrow": "Why bother",
    "dream.title": "What AI should actually do for you",
    "dream.1.tag": "The obvious one",
    "dream.1.title": "Automate the mundane",
    "dream.1.body": "Every organization has work nobody should still be doing by hand. It comes in three shapes:",
    "dream.2.tag": "The one that compounds",
    "dream.2.title": "Equip your people for the age of AI",
    "dream.2.body": "Expecting your team to \"figure out AI\" isn’t a plan. Training them properly is — done early and done honestly.",

    // levels v2 — keyword columns
    "lvl.have.label": "What you probably have",
    "lvl.miss.label": "What you're missing out on",
    "lvl.win.label": "What it unlocks",
    "lvl.svc.label": "Where we'd start:",
    "lvl.1.have1": "Curiosity, and a very full plate",
    "lvl.1.have2": "Maybe one ChatGPT try that went nowhere",
    "lvl.1.miss1": "Drafts in minutes instead of hours",
    "lvl.1.miss2": "Summaries of anything, on demand",
    "lvl.1.miss3": "Routine questions answered without interrupting anyone",
    "lvl.1.win1": "Hours back per person, per week",
    "lvl.1.win2": "A clear view of what's actually relevant for you",
    "lvl.2.have1": "One or two power users everyone leans on",
    "lvl.2.have2": "No shared rules — nobody knows what's safe to paste where",
    "lvl.2.miss1": "The rest of the team producing like your best user",
    "lvl.2.miss2": "Ground rules that make everyday use safe",
    "lvl.2.miss3": "Your power user freed from being the help desk",
    "lvl.2.win1": "Team-wide capability instead of personal heroics",
    "lvl.2.win2": "Employees who feel equipped, not left behind",
    "lvl.3.have1": "Paid subscriptions and real daily use",
    "lvl.3.have2": "Results that stop at \"a smarter search bar\"",
    "lvl.3.miss1": "Assistants that know your documents",
    "lvl.3.miss2": "Reusable skills — saved instructions anyone can rerun",
    "lvl.3.miss3": "Automations that run while nobody's watching",
    "lvl.3.win1": "The biggest wins per dollar on the whole curve",
    "lvl.3.win2": "Work that finishes itself before Monday coffee",
    "lvl.4.have1": "Custom setups, and someone internal who gets it",
    "lvl.4.have2": "Impressive pilots — and few numbers",
    "lvl.4.miss1": "Processes that run end-to-end",
    "lvl.4.miss2": "Honest measurement of what's actually saved",
    "lvl.4.miss3": "Internal tools instead of overloaded spreadsheets",
    "lvl.4.win1": "Compounding returns you can prove",
    "lvl.4.win2": "A stack your next hire inherits instead of relearning",
    // ---- S5 overhaul: automation shapes, flow diagram, worth section, equip bullets, ladder ----
    "dream.1.k1.t": "Deterministic workflows",
    "dream.1.k1.d": "A fixed recipe of steps, kicked off by a schedule or an event. Zapier and n8n territory.",
    "dream.1.k2.t": "Judgment-based",
    "dream.1.k2.d": "An assistant follows precise guidelines and decides within limits you set.",
    "dream.1.k2.ex": "Example: incoming requests get triaged and answers drafted — within guidelines you wrote.",
    "dream.1.k3.t": "Human-in-the-loop",
    "dream.1.k3.d": "A recipe that pauses and asks a human when it matters.",
    "dream.1.k3.ex": "Example: the monthly report assembles itself, then waits for your OK before it goes anywhere.",
    "flow.in": "An invoice lands in the inbox",
    "flow.s1": "Claude reads it and pulls out the details",
    "flow.s2a": "The PDF is renamed and filed",
    "flow.s2b": "A row is added to the ledger",
    "flow.out": "The right person gets a heads-up",
    "flow.caption": "A real recipe: one email in, four chores done, zero typing. Build it once, it runs every time.",
    "worth.eyebrow": "The filter",
    "worth.title": "What makes a task worth automating?",
    "worth.lead": "Not everything should be. The tasks worth it share four traits:",
    "worth.c1": "It repeats",
    "worth.c1.d": "Weekly, daily, every time a file shows up — frequency is where the hours hide.",
    "worth.c2": "You can describe the rules — or the judgment calls",
    "worth.c2.d": "If you can explain it to a new hire, you can explain it to an AI.",
    "worth.c3": "A mistake is cheap to catch",
    "worth.c3.d": "Good automations fail loudly and early — pick tasks where a slip is easy to spot.",
    "worth.c4": "A human still reviews what matters",
    "worth.c4.d": "The final call on anything important stays with a person. That’s by design.",
    "worth.link": "It’s one of the frameworks we teach — see our approach",
    "dream.2.b1": "Faster at their work today",
    "dream.2.b2": "More valuable in their careers",
    "dream.2.b3": "Adoption they lead — not something done to them",
    "lvl.subtitle": "No matter where you are, there’s value left to unlock.",
    "lvl.1.stage": "You’re starting your climb — the fastest wins on the whole ladder live here.",
    "lvl.2.stage": "You’ve got a foothold — now make it the whole team’s.",
    "lvl.3.stage": "A solid daily habit — the next rung up is where the big wins hide.",
    "lvl.4.stage": "Near the top — time to prove it, and build on it."
  },

  fr: {
    // meta
    "meta.index.title": "Pierre-Antoine Descôteaux — Consultation en IA pour PME et OBNL",
    "meta.index.desc": "Formation, automatisation et implantation d'outils d'IA pour les entreprises et OBNL du Québec et du Canada. Pratique, honnête, bilingue.",
    "meta.services.title": "Services — Formation, automatisation et implantation d'IA",
    "meta.services.desc": "Ateliers, automatisation de processus, implantation d'outils d'IA et outils web pour PME et OBNL. Trouvez par où commencer.",

    // nav / footer
    "nav.home": "Accueil",
    "nav.services": "Services",
    "nav.contact": "Contact",
    "nav.tag": "Consultation en IA",
    "footer.line": "Consultation en IA pour les organisations du Québec et du Canada.",
    "footer.contact": "Écrivez-nous",

    // hero
    "hero.lead": "Nous aidons les PME et les organismes du Québec et du Canada à mettre l'IA au travail : formation de vos équipes, automatisation des tâches répétitives et outils configurés pour votre réalité.",
    "hero.cta1": "Voir ce qui est possible",
    "hero.cta2": "Parlez-nous",

    // why now

    // what we do
    "what.eyebrow": "Ce qu'on fait",
    "what.title": "Quatre façons de vous aider",
    "what.1.title": "Formation et ateliers",
    "what.1.body": "Des sessions pratiques que votre équipe utilise dès le lendemain matin. De l'introduction d'une demi-journée à l'atelier spécialisé par rôle.",
    "what.2.title": "Processus et automatisation",
    "what.2.body": "On trouve le travail répétitif et on le fait disparaître. Factures, rapports, saisie de données, suivis.",
    "what.3.title": "Outils d'IA, bien implantés",
    "what.3.body": "Choisir le bon outil, c'est la moitié du travail. Faire en sorte que les gens s'en servent, c'est l'autre moitié. On fait les deux.",
    "what.4.title": "Sites web et outils numériques",
    "what.4.body": "Des sites et des outils internes construits rapidement avec l'IA, et qui vous appartiennent entièrement.",

    // who it's for
    "who.eyebrow": "Pour qui",
    "who.title": "Conçu pour deux types d'organisations",
    "who.smb.title": "Entreprises",
    "who.smb.body": "Vous voulez des résultats, pas un projet de recherche. On commence par ce qui sauve du temps ou de l'argent le plus vite, on le prouve, puis on bâtit à partir de là.",
    "who.smb.li1": "Manufacturier, services, commerce, firmes professionnelles",
    "who.smb.li2": "Des premiers projets pilotes qui se paient d'eux-mêmes",
    "who.smb.li3": "Votre équipe formée pour continuer sans nous",
    "who.npo.title": "OBNL et organismes communautaires",
    "who.npo.body": "Vous avez besoin de plus de capacité sans plus de masse salariale. On connaît le milieu, et on prend les questions d'éthique aussi au sérieux que vous.",
    "who.npo.li1": "Des formations pensées pour les petits budgets",
    "who.npo.li2": "La confidentialité et la mission passent en premier",
    "who.npo.li3": "Certaines formations sont admissibles à des subventions — on vous aide à vérifier",

    // how it works
    "how.eyebrow": "Comment ça marche",
    "how.title": "Commencer petit. Prouver que ça marche. Puis grandir.",
    "how.1.title": "Comprendre",
    "how.1.body": "On s'assoit avec votre équipe et on regarde comment le travail se fait réellement. Ensuite, on pointe les quelques endroits où l'IA aiderait vraiment. Pas de jargon, pas de rapport de 40 pages.",
    "how.2.title": "Piloter",
    "how.2.body": "On commence par une chose : un atelier, un processus automatisé, un outil bien déployé. Assez petit pour être sécuritaire, assez réel pour compter.",
    "how.3.title": "Progresser",
    "how.3.body": "Une fois le premier gain obtenu, on bâtit à partir de là. Votre équipe apprend à opérer ce qu'on construit. Tout vous appartient.",

    // ethics
    "ethics.eyebrow": "IA responsable",
    "ethics.title": "On prend l'éthique au sérieux",
    "ethics.body": "Pas comme argument de vente. Concrètement, ça veut dire être honnête sur ce que l'IA ne devrait pas faire, protéger vos données et celles de vos clients, et s'assurer que les personnes dont le travail change participent aux décisions. Si vous travaillez dans le milieu communautaire, vous savez déjà pourquoi ça compte.",

    // cta band
    "cta.title": "La première conversation est gratuite",
    "cta.body": "Dites-nous ce qui gruge le temps de votre équipe. On vous dira honnêtement si l'IA peut aider. Et si elle ne peut pas, on vous le dira aussi.",
    "cta.btn": "Écrivez-nous",

    // ---- services page ----
    "svc.hero.title": "Services",
    "svc.hero.lead": "Tout ce qui suit, on peut le faire avec vous dès aujourd'hui. Répondez à deux questions et on vous indique le meilleur point de départ — ou explorez librement.",

    "survey.title": "Par où commencer?",
    "survey.sub": "Deux questions. Rien n'est enregistré ni envoyé nulle part.",
    "survey.q1": "Que voulez-vous que l'IA fasse pour vous?",
    "survey.g.train": "Former nos équipes",
    "survey.g.automate": "Automatiser le travail répétitif",
    "survey.g.tools": "Implanter des outils d'IA",
    "survey.g.web": "Créer des outils web et numériques",
    "survey.g.unsure": "Pas encore certain",
    "survey.q2": "Qu'est-ce qui compte le plus pour vous?",
    "survey.p.efficiency": "Efficacité et coûts",
    "survey.p.people": "Embarquer notre équipe",
    "survey.p.ethics": "Le faire de façon responsable",
    "survey.p.edge": "Rester compétitif",
    "survey.note": "Les recommandations se mettent à jour au fil de vos réponses.",
    "survey.reset": "Effacer les réponses",
    "survey.reco.label": "Recommandé",
    "survey.banner.unsure": "Ne pas savoir, c'est un bon point de départ. La plupart des organisations commencent par un atelier de base ou un audit de processus — les deux sont mis en évidence ci-dessous.",

    "grp.training.title": "Formation et ateliers",
    "grp.workflow.title": "Processus et automatisation",
    "grp.tools.title": "Implantation d'outils",
    "grp.web.title": "Web et outils numériques",

    "s.found.title": "Fondations de l'IA pour les équipes",
    "s.found.outcome": "Une demi-journée qui amène toute votre équipe de « l'IA me fait peur » à « voici ce que je ferais avec ». Démonstrations en direct avec vos vraies situations de travail.",
    "s.found.meta": "Atelier d'une demi-journée · sur place ou à distance",
    "s.hands.title": "Pratique avec les assistants d'IA",
    "s.hands.outcome": "Une session de travail concrète : chacun repart avec des requêtes, des habitudes et des raccourcis pour son propre travail. Pas de théorie.",
    "s.hands.meta": "2 à 4 heures · petits groupes",
    "s.npo.title": "L'IA pour les OBNL",
    "s.npo.outcome": "Demandes de subventions, communications, administration : où l'IA peut ajouter de la capacité dans un organisme, et où elle n'a pas sa place. L'éthique est intégrée, pas ajoutée après coup.",
    "s.npo.meta": "Demi-journée · adapté à votre mission",
    "s.policy.title": "IA responsable et lignes directrices",
    "s.policy.outcome": "Une session de travail qui se termine avec une vraie politique d'IA d'une page pour votre organisation : ce qui est permis, ce qui ne l'est pas, et comment gérer les données.",
    "s.policy.meta": "2 à 3 heures · direction et personnel",
    "s.exec.title": "Breffage pour la direction",
    "s.exec.outcome": "Deux heures pour les décideurs : ce que l'IA change dans votre secteur, ce que ça coûte, ce qu'il faut ignorer. Des réponses franches à des questions directes.",
    "s.exec.meta": "2 heures · directions et conseils d'administration",

    "s.audit.title": "Audit de processus et carte des opportunités",
    "s.audit.outcome": "On cartographie comment le travail circule dans votre organisation et on vous remet une courte liste d'automatisations classées par effort et par gain.",
    "s.audit.meta": "1 à 2 semaines · rapport + session de travail",
    "s.build.title": "Construction d'automatisation",
    "s.build.outcome": "Choisissez un processus — facturation, rapports, admissions, suivis — et on construit l'automatisation, on la teste avec votre équipe et on la documente.",
    "s.build.meta": "Cadré par projet · le résultat vous appartient",
    "s.assist.title": "Assistant d'IA sur mesure",
    "s.assist.outcome": "Un assistant qui connaît vos documents, votre ton et vos règles. Installé dans vos outils, avec votre équipe formée pour l'entretenir.",
    "s.assist.meta": "1 à 3 semaines · formation incluse",

    "s.select.title": "Choix d'outils et déploiement",
    "s.select.outcome": "On coupe à travers le bruit des fournisseurs, on choisit l'outil qui correspond à vos besoins et votre budget, et on mène le déploiement pour que ça tienne.",
    "s.select.meta": "Cadré par projet",
    "s.adopt.title": "Soutien à l'adoption",
    "s.adopt.outcome": "Vous avez déjà les outils. On s'assure que les gens s'en servent : heures de bureau, champions internes, sessions de rappel, mesure honnête.",
    "s.adopt.meta": "Mensuel · format flexible",

    "s.web.title": "Sites web construits avec l'IA",
    "s.web.outcome": "Un site propre et rapide, construit en jours plutôt qu'en mois. Bilingue si vous en avez besoin. Vous en gardez la pleine propriété, sans dépendance à une plateforme.",
    "s.web.meta": "1 à 3 semaines · du brief à la mise en ligne",
    "s.proto.title": "Outils internes et prototypes",
    "s.proto.outcome": "Ce fichier Excel qui tient avec de la broche? On le transforme en petit outil interne que votre équipe a du plaisir à utiliser.",
    "s.proto.meta": "Cadré par projet",

    "faq.title": "Questions fréquentes",
    "faq.1.q": "Combien ça coûte?",
    "faq.1.a": "Ça dépend de l'ampleur, et on sait que cette réponse est agaçante. Alors : les ateliers sont la porte d'entrée la plus abordable, les projets de construction ont un prix fixe établi avant de commencer, et vous ne recevrez jamais de facture surprise. Demandez-nous et vous aurez un chiffre clair.",
    "faq.2.q": "Faut-il être technique?",
    "faq.2.a": "Non. La plupart de nos mandats sont avec des équipes qui n'ont aucun personnel technique. Tout ce qu'on construit vient avec de la documentation en langage clair et de la formation.",
    "faq.3.q": "Et nos données?",
    "faq.3.a": "On vous aide à choisir des outils avec des conditions de confidentialité sensées, à garder les données sensibles hors des mauvais endroits, et à respecter la Loi 25 du Québec. Ça fait partie de chaque mandat, ce n'est pas une option.",
    "faq.4.q": "Peut-on obtenir du financement pour la formation?",
    "faq.4.a": "Parfois, oui. Certaines formations de main-d'œuvre au Québec sont admissibles à des programmes de subventions. On vous aide à vérifier si c'est votre cas.",

    "svc.cta.title": "Pas certain par où commencer?",
    "svc.cta.body": "C'est exactement à ça que sert la première conversation. Elle est gratuite, et elle se termine avec une suggestion concrète — même si la suggestion est « vous n'avez pas encore besoin de nous ».",
    "svc.cta.btn": "Écrivez-nous",

    // fears (landing)
    "fears.eyebrow": "Parlons franchement",
    "fears.title": "Les peurs sont réelles. Parlons-en.",
    "fears.intro": "La plupart des conversations sur l'IA sautent cette partie. Nous, on préfère commencer par là.",
    "fears.jobs.q": "Est-ce que l'IA va remplacer nos emplois?",
    "fears.jobs.a": "Certaines tâches vont disparaître. Des emplois entiers, beaucoup plus rarement. Ce qu'on observe vraiment : le travail se déplace — moins de retranscription et de copier-coller, plus de jugement, plus de temps avec les gens. Notre formation existe pour que ce soit votre équipe qui tienne l'outil. Et quand un changement de rôle est probable, on le dit clairement au lieu de tourner autour.",
    "fears.trust.q": "Peut-on se fier à ce que ça produit?",
    "fears.trust.a": "Pas aveuglément, non. L'IA fait des erreurs, et elle les fait avec aplomb. C'est pourquoi chaque implantation qu'on fait vient avec des habitudes de vérification et des règles claires sur ce qui ne sort jamais sans révision humaine. On vous montre où l'IA est fiable et où elle ne l'est pas — les deux listes sont longues.",
    "fears.hard.q": "Est-ce trop compliqué pour nous?",
    "fears.hard.a": "Si vous savez écrire un courriel, vous pouvez apprendre ça. La plupart des organisations sont moins avancées qu'elles le pensent, et c'est correct — les bases rapportent en semaines, pas en années. Le compliqué vient plus tard, si vous en avez besoin un jour.",

    // maturity levels (landing)
    "lvl.eyebrow": "Où en êtes-vous?",
    "lvl.title": "Où en êtes-vous sur l’échelle de l’IA?",
    "lvl.intro": "Choisissez la phrase qui ressemble à votre organisation.",
    "lvl.1.tab": "On n'a pas vraiment commencé",
    "lvl.1.looks": "L'IA est sur votre radar, mais personne n'a eu le temps de creuser. Quelqu'un a peut-être essayé ChatGPT une fois.",
    "lvl.2.tab": "Quelques personnes s'en servent",
    "lvl.2.looks": "Quelqu'un dans l'équipe utilise ChatGPT ou Claude. Les résultats dépendent entièrement de qui pose la question.",
    "lvl.3.tab": "On s'en sert tous les jours",
    "lvl.3.looks": "Les abonnements sont payés. Les gens s'en servent vraiment pour leur travail. Vous avez l'impression d'être couverts.",
    "lvl.4.tab": "On est pas mal avancés",
    "lvl.4.looks": "Des assistants sur mesure, peut-être quelques automatisations. Quelqu'un à l'interne comprend vraiment.",

    // new FAQ entries
    "faq.5.q": "Faut-il des abonnements coûteux?",
    "faq.5.a": "Habituellement, non. La plupart des outils d'IA se vendent comme des logiciels de bureau : un abonnement mensuel par personne, entre le prix d'un service de diffusion et celui d'un forfait cellulaire. Les coûts « à l'usage » dont vous avez peut-être entendu parler (les jetons — la façon dont les compagnies d'IA mesurent l'utilisation, un peu comme les kilowattheures pour l'électricité) ne comptent que lorsque vous roulez des automatisations, et même là, une petite organisation typique dépense des dizaines de dollars par mois, pas des milliers. On met des chiffres réels là-dessus avant que vous ne vous engagiez.",
    "faq.6.q": "Notre équipe a déjà ChatGPT ou Claude. Qu'est-ce que vous ajouteriez?",
    "faq.6.a": "Ces abonnements sont le moteur; la plupart des organisations roulent en première vitesse. Par-dessus, on installe des assistants qui connaissent vos documents, des compétences réutilisables (des instructions sauvegardées que n'importe qui peut relancer) et des automatisations pour les processus récurrents. C'est cette couche-là qui redonne des heures — et c'est ce que la formation couvre, pour que votre équipe puisse la bâtir elle-même.",
    "faq.7.q": "En combien de temps voit-on des résultats?",
    "faq.7.a": "Un atelier rapporte la semaine même — les gens repartent avec des habitudes qui fonctionnent. Les automatisations prennent de deux à six semaines selon le processus. Ce qu'on ne promet pas : une transformation du jour au lendemain, ni des chiffres qu'on ne peut pas appuyer.",

    // training previews
    "pv.title": "Ce que ça couvre",
    "pv.found.1": "Ce qu'est vraiment l'IA générative — et comment elle se trompe",
    "pv.found.2": "Une méthode de travail simple : confier la tâche, bien la décrire, juger le résultat, rester vigilant",
    "pv.found.3": "Démonstrations en direct sur les vraies tâches de votre équipe, pas des exemples préfabriqués",
    "pv.found.4": "Vous repartez avec : chaque participant complète une vraie tâche assistée par l'IA, du début à la fin",
    "pv.hands.1": "Des requêtes qui fonctionnent : d'une demande vague à un résultat utilisable",
    "pv.hands.2": "Organiser son travail avec l'IA : projets, instructions sauvegardées, montages réutilisables",
    "pv.hands.3": "Des exercices pratiques sur le vrai travail de chaque personne",
    "pv.hands.4": "Vous repartez avec : vos propres requêtes retravaillées, et un espace de travail monté pour votre rôle",
    "pv.npo.1": "Recherche et rédaction assistées : subventions, communications aux donateurs, rapports",
    "pv.npo.2": "Règles de confidentialité et de données pour les organismes communautaires",
    "pv.npo.3": "Donner du sens aux données de vos programmes avec l'IA",
    "pv.npo.4": "Vous repartez avec : un flux de travail documenté pour une tâche récurrente, comme la recherche de subventions",
    "pv.policy.1": "Quoi permettre, quoi interdire, ce qui exige toujours une révision humaine",
    "pv.policy.2": "La confidentialité des données et la Loi 25 du Québec, en mots simples",
    "pv.policy.3": "Être transparent avec vos clients et votre personnel sur l'usage de l'IA",
    "pv.policy.4": "Vous repartez avec : une ébauche de politique d'IA d'une page pour votre organisation",
    "pv.exec.1": "Comment l'IA fonctionne vraiment — juste assez pour décider, zéro jargon",
    "pv.exec.2": "Où elle est fiable et où elle échoue, démontré en direct",
    "pv.exec.3": "Ce que l'adoption coûte réellement, et quoi mesurer",
    "pv.exec.4": "Vous repartez avec : une réponse à « quels processus en premier, et pourquoi »",

    // v2 design keys
    "hero.t1": "L'IA, ça semble compliqué.",
    "hero.t2": "Ça n'a pas à l'être.",
    "stats.eyebrow": "Ce que disent les chiffres",
    "stats.title": "Quelques chiffres honnêtes",
    "stats.1.n": "24 %",
    "stats.1.t": "plus productives — l'écart mesuré entre les PME canadiennes qui utilisent l'IA et les autres (BDC, 2025)",
    "stats.2.n": "73 %",
    "stats.2.t": "des entreprises québécoises disent ne pas savoir par où commencer avec l'IA (CPQ, 2024)",
    "stats.3.n": "64 %",
    "stats.3.t": "des OBNL canadiens qui utilisent l'IA n'ont aucune politique d'utilisation (Imagine Canada, 2025)",
    "stats.note": "On existe pour le deuxième chiffre — et pour vous garder hors du troisième.",
    "what.1.fmt": "2 h — demi-journée",
    "what.2.fmt": "Audit → construction",
    "what.3.fmt": "Choisir → déployer",
    "what.4.fmt": "Des jours, pas des mois",
    "svc.more": "Voir les détails",
    "modal.cta": "Demander des infos",
    "modal.curriculum": "Voir le programme complet",
    "nav.faq": "FAQ",

    // levels
    "level.start": "Pour commencer",
    "level.up": "Pour progresser",
    "level.all": "Tous les niveaux",

    // new services
    "grp.advisory.title": "Conseil et sur mesure",
    "s.startup.title": "L'IA pour fondateurs de startup",
    "s.startup.outcome": "Bâtir, vendre et opérer avec une petite équipe : où l'IA s'insère dans votre entreprise, et comment garder le contrôle de la qualité en allant vite.",
    "s.startup.meta": "1,5 à 3 h · fondateurs et petites équipes",
    "s.advisory.title": "Conseil continu",
    "s.advisory.outcome": "Une ligne directe vers quelqu'un qui connaît l'IA et qui connaît votre contexte. Questions par courriel ou texto, sessions de travail au besoin.",
    "s.advisory.meta": "À l'heure, ou banque d'heures",
    "pv.advisory.1": "Accès direct par courriel ou texto, réponse en un jour ouvrable",
    "pv.advisory.2": "Sessions de travail sur demande, sans engagement minimum",
    "pv.advisory.3": "185 $/h pour les entreprises · 140 $/h pour les OBNL",
    "pv.advisory.4": "Une banque d'heures fait baisser le taux — demandez-nous",
    "s.custom.title": "Quelque chose qu'on n'a pas listé?",
    "s.custom.outcome": "Dites-nous ce que votre équipe a besoin d'apprendre ou de régler. Si on peut vraiment l'enseigner ou le construire, on conçoit une session sur mesure. Sinon, on vous le dit et on vous réfère à quelqu'un qui peut.",

    // approach FAQ
    "faq.8.q": "Faut-il acheter de nouveaux outils pour travailler avec vous?",
    "faq.8.a": "Non. On commence avec ce que vous avez déjà — la plupart des organisations paient pour des outils qu'elles utilisent à peine, et les premiers gains viennent habituellement de là. Quand quelque chose de nouveau est vraiment nécessaire, on le recommande et on l'apprend avec vous. On connaît bien l'univers de l'IA, mais on ne prétendra jamais maîtriser un logiciel qu'on n'a jamais touché.",

    // demo (landing)
    "demo.eyebrow": "Voyez-le en action",
    "demo.title": "Regardez une tâche disparaître",
    "demo.intro": "Choisissez une tâche. Voici le genre de résultat qu'une équipe formée obtient en moins d'une minute — un vrai exemple, rejoué ici pour la démonstration.",
    "demo.t1": "Répondre à un courriel client délicat",
    "demo.t2": "Résumer un rapport de 30 pages",
    "demo.t3": "Transformer des notes en actions",
    "demo.o1": "Bonjour Martine, merci de nous l'avoir signalé — vous avez raison, la livraison a glissé, et c'est notre responsabilité. Voici ce que je peux faire aujourd'hui : on expédie le remplacement demain sans frais, et je vous appelle jeudi pour confirmer que tout est arrivé. Merci de votre patience. — Marc",
    "demo.o2": "Le rapport dit trois choses. Les revenus sont stables mais concentrés : deux clients en représentent 61 %. Les coûts ont monté de 8 %, presque entièrement à cause du transport. Et la demande numéro un de l'équipe — un meilleur horaire — revient sur 14 des 30 pages. Suggestion : régler l'horaire d'abord; ça touche les deux autres problèmes.",
    "demo.o3": "1. Marie appelle le fournisseur au sujet du changement de prix de janvier (d'ici vendredi). 2. Sam rédige la nouvelle liste d'accueil (semaine prochaine). 3. Tout le monde envoie ses disponibilités des Fêtes avant jeudi. 4. Reporté à la prochaine rencontre : la refonte du site et le contrat de Rimouski.",
    "demo.label": "Exemple de résultat — généré une fois avec Claude, rejoué ici",
    "demo.run": "Lancer",

    // curriculum page
    "cur.back": "← Tous les services",
    "cur.print": "Imprimer ou sauvegarder en PDF",
    "cur.audience": "Pour qui",
    "cur.duration": "Durée",
    "cur.level": "Niveau",
    "cur.modules": "Programme",
    "cur.outcomes": "Ce que vous en retirez",
    "cur.cta": "Réserver cette formation",

    // ---- S4: overrides (last key wins) + additions ----
    "level.start": "101 · Pour commencer",
    "grp.advisory.title": "Conseil",
    "nav.approach": "Approche",
    "nav.blog": "Articles",
    "ethics.link": "Lire notre politique d'utilisation de l'IA →",

    // demo v2
    "demo.intro": "Choisissez une tâche. Voici ce que ça donne une fois que les choses sont bien montées — un cran au-dessus de jaser avec un robot.",
    "demo.t1": "Extraire les données d'une facture PDF en désordre",
    "demo.o1": "14 lignes extraites de la facture numérisée vers votre feuille de commandes. Deux signalées pour révision : le produit 4417 est facturé 12 % au-dessus de l'entente de juin, et la ligne de transport apparaît deux fois. Total après corrections : 8 214,60 $. Un brouillon de courriel au fournisseur sur l'écart de prix vous attend.",
    "demo.t2": "Rédiger une section de subvention à partir de notes",
    "demo.o2": "Section « Impact communautaire » rédigée à partir de vos notes de programme, dans la structure exigée par le bailleur : 180 personnes rejointes, taux de complétion de 72 %, deux témoignages tirés de votre rapport de mars. Il manque encore avant le dépôt : le chiffre du budget 2025 et une lettre d'appui — les deux sont signalés à leur place.",
    "demo.t3": "Le rapport du lundi qui s'écrit tout seul",
    "demo.o3": "Rapport hebdomadaire, généré lundi 7 h — 42 commandes (en hausse de 8 %), trois livraisons en retard, toutes chez le même transporteur, suivi rédigé. Une anomalie de paie : 6,5 h supplémentaires samedi, inhabituel pour la saison. Le détail complet est dans le lecteur partagé avant que quiconque ouvre son portable.",
    "demo.label": "Exemples réels de ce que produisent des assistants et automatisations bien montés — rejoués ici",

    // why / dream
    "dream.eyebrow": "Pourquoi s'y mettre",
    "dream.title": "Ce que l'IA devrait vraiment faire pour vous",
    "dream.1.tag": "La plus évidente",
    "dream.1.title": "Automatiser le répétitif",
    "dream.1.body": "Chaque organisation a du travail que personne ne devrait encore faire à la main. Ça vient en trois formes :",
    "dream.2.tag": "Celle qui se multiplie",
    "dream.2.title": "Outillez vos gens pour l'ère de l'IA",
    "dream.2.body": "S'attendre à ce que votre équipe « se débrouille avec l'IA », ce n'est pas un plan. Bien la former, oui — tôt et honnêtement.",

    // levels v2
    "lvl.have.label": "Ce que vous avez probablement",
    "lvl.miss.label": "Ce qui vous échappe",
    "lvl.win.label": "Ce que ça débloque",
    "lvl.svc.label": "Par où on commencerait :",
    "lvl.1.have1": "De la curiosité, et une assiette très pleine",
    "lvl.1.have2": "Peut-être un essai de ChatGPT qui n'a rien donné",
    "lvl.1.miss1": "Des brouillons en minutes plutôt qu'en heures",
    "lvl.1.miss2": "Des résumés de n'importe quoi, sur demande",
    "lvl.1.miss3": "Des réponses aux questions courantes sans déranger personne",
    "lvl.1.win1": "Des heures récupérées par personne, par semaine",
    "lvl.1.win2": "Une vue claire de ce qui est pertinent pour vous",
    "lvl.2.have1": "Un ou deux « power users » sur qui tout le monde s'appuie",
    "lvl.2.have2": "Aucune règle commune — personne ne sait ce qui est correct de coller où",
    "lvl.2.miss1": "Le reste de l'équipe qui produit comme votre meilleur utilisateur",
    "lvl.2.miss2": "Des règles de base qui rendent l'usage quotidien sécuritaire",
    "lvl.2.miss3": "Votre power user libéré de son rôle de service d'aide",
    "lvl.2.win1": "Une capacité d'équipe plutôt que des exploits individuels",
    "lvl.2.win2": "Des employés qui se sentent outillés, pas laissés derrière",
    "lvl.3.have1": "Des abonnements payés et un usage quotidien réel",
    "lvl.3.have2": "Des résultats qui s'arrêtent à « une meilleure barre de recherche »",
    "lvl.3.miss1": "Des assistants qui connaissent vos documents",
    "lvl.3.miss2": "Des compétences réutilisables — des instructions sauvegardées que chacun peut relancer",
    "lvl.3.miss3": "Des automatisations qui roulent pendant que personne ne regarde",
    "lvl.3.win1": "Les plus gros gains par dollar de toute la courbe",
    "lvl.3.win2": "Du travail qui se finit tout seul avant le café du lundi",
    "lvl.4.have1": "Des montages sur mesure, et quelqu'un à l'interne qui comprend",
    "lvl.4.have2": "Des pilotes impressionnants — et peu de chiffres",
    "lvl.4.miss1": "Des processus qui roulent du début à la fin",
    "lvl.4.miss2": "Une mesure honnête de ce qui est réellement sauvé",
    "lvl.4.miss3": "Des outils internes plutôt que des fichiers Excel surchargés",
    "lvl.4.win1": "Des rendements composés que vous pouvez prouver",
    "lvl.4.win2": "Un système que votre prochaine embauche hérite au lieu de réapprendre",
    // ---- S5 overhaul ----
    "dream.1.k1.t": "Workflows déterministes",
    "dream.1.k1.d": "Une recette fixe d’étapes, déclenchée par un horaire ou un événement. Le territoire de Zapier et n8n.",
    "dream.1.k2.t": "Avec jugement",
    "dream.1.k2.d": "Un assistant suit des lignes directrices précises et décide à l’intérieur de limites que vous fixez.",
    "dream.1.k2.ex": "Exemple : les demandes entrantes sont triées et des réponses rédigées — selon des balises que vous avez écrites.",
    "dream.1.k3.t": "Humain dans la boucle",
    "dream.1.k3.d": "Une recette qui s’arrête et demande à un humain quand ça compte.",
    "dream.1.k3.ex": "Exemple : le rapport mensuel s’assemble tout seul, puis attend votre OK avant de partir.",
    "flow.in": "Une facture arrive dans la boîte courriel",
    "flow.s1": "Claude la lit et extrait les détails",
    "flow.s2a": "Le PDF est renommé et classé",
    "flow.s2b": "Une ligne s’ajoute au registre",
    "flow.out": "La bonne personne reçoit un avis",
    "flow.caption": "Une vraie recette : un courriel entre, quatre corvées faites, zéro saisie. On la bâtit une fois, elle roule à chaque fois.",
    "worth.eyebrow": "Le filtre",
    "worth.title": "Qu’est-ce qui vaut la peine d’être automatisé?",
    "worth.lead": "Pas tout. Les tâches qui en valent la peine partagent quatre traits :",
    "worth.c1": "Ça se répète",
    "worth.c1.d": "Chaque semaine, chaque jour, chaque fois qu’un fichier arrive — c’est dans la fréquence que se cachent les heures.",
    "worth.c2": "Vous pouvez décrire les règles — ou les critères de décision",
    "worth.c2.d": "Si vous pouvez l’expliquer à une nouvelle recrue, vous pouvez l’expliquer à une IA.",
    "worth.c3": "Une erreur se repère facilement",
    "worth.c3.d": "Les bonnes automatisations échouent tôt et fort — choisissez des tâches où un raté saute aux yeux.",
    "worth.c4": "Un humain révise ce qui compte",
    "worth.c4.d": "La décision finale sur tout ce qui est important reste à une personne. C’est voulu.",
    "worth.link": "C’est un des cadres qu’on enseigne — voir notre approche",
    "dream.2.b1": "Plus rapides dans leur travail dès aujourd’hui",
    "dream.2.b2": "Plus précieux dans leur carrière",
    "dream.2.b3": "Une adoption qu’ils mènent — pas quelque chose qu’on leur impose",
    "lvl.subtitle": "Peu importe où vous êtes, il reste de la valeur à débloquer.",
    "lvl.1.stage": "Vous commencez votre montée — les gains les plus rapides de toute l’échelle sont ici.",
    "lvl.2.stage": "Vous avez une prise — reste à en faire l’affaire de toute l’équipe.",
    "lvl.3.stage": "Une solide habitude quotidienne — le prochain barreau, c’est là que les gros gains se cachent.",
    "lvl.4.stage": "Près du sommet — le temps de le prouver et de bâtir dessus."
  }
};

function detectLang() {
  const saved = localStorage.getItem("lang");
  if (saved === "en" || saved === "fr") return saved;
  return (navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en";
}

function applyLang(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  // meta
  const page = document.body.dataset.page || "index";
  document.title = dict["meta." + page + ".title"] || document.title;
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", dict["meta." + page + ".desc"] || "");
  // toggle label shows the OTHER language
  document.querySelectorAll(".lang-toggle").forEach(b => { b.textContent = lang === "en" ? "FR" : "EN"; });
  // recommended badge label (services page, CSS attr)
  document.querySelectorAll(".svc").forEach(el => el.setAttribute("data-reco-label", dict["survey.reco.label"]));
  localStorage.setItem("lang", lang);
  document.dispatchEvent(new CustomEvent("langchange", { detail: { lang } }));
}

document.addEventListener("DOMContentLoaded", () => {
  applyLang(detectLang());
  document.querySelectorAll(".lang-toggle").forEach(btn => {
    btn.addEventListener("click", () => {
      applyLang(document.documentElement.lang === "en" ? "fr" : "en");
    });
  });
});
