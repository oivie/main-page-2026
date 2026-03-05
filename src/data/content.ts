export const content = {
  name: "Elena Pashkova",
  targetDirection: "AI Systems / Product Strategy",
  positioning:
    "Cross-functional AI builder who ships end-to-end — from problem framing to production systems. Comfortable across product, engineering, and operations; focused on reliability, auditability, and measurable impact.",
  photo: "/photo-placeholder.svg", // replace with your own image

  meta: {
    location: "Toronto, ON, Canada",
    email: "elena.pash23@gmail.com",
    headline:
      "Systems-minded AI builder bridging research and production with clear human boundaries.",
    focusAreas: ["ML systems", "Agentic workflows", "Verifiable AI / zkML", "RAG & eval"],
  },

  proofStrip: [
    { label: "Focus",     value: "Production AI", note: "Reliability & auditability" },
    { label: "Stack",     value: "Python + APIs",  note: "LLM systems & tooling"     },
    { label: "Community", value: "0 → 25K",        note: "Discord growth"            },
    { label: "Reach",     value: "+900%",           note: "X / Twitter engagement"   },
  ],

  links: [
    {
      label: "LinkedIn",
      href: "https://linkedin.com/in/elena-pashkova-developer",
      icon: "linkedin",
    },
    {
      label: "GitHub",
      href: "https://github.com/oivie",
      icon: "github",
    },
    {
      label: "Hugging Face",
      href: "[ADD_LINK]",
      icon: "huggingface",
    },
    {
      label: "Medium",
      href: "[ADD_LINK]",
      icon: "medium",
    },
    {
      label: "X / Twitter",
      href: "[ADD_LINK]",
      icon: "twitter",
    },
  ],

  now: {
    title: "Now",
    bullets: [
      "Building AI-native workflows with explicit human-in-the-loop boundaries.",
      "Exploring agentic patterns (tool use, orchestration, escalation) for real operations.",
      "Writing on verifiable AI, production risk, and systems governance.",
    ],
  },

  whatIDo: [
    "Build production-minded AI workflows — with a focus on reliability, auditability, and human boundaries.",
    "Translate research into shippable systems and clear narratives that cross the gap between labs and teams.",
    "Hands-on ML systems work: LLM / RAG pipelines, evaluation, optimization, and deployment tradeoffs.",
  ],

  highlights: [
    {
      text: "Core stack: Python · SQL · APIs · ONNX · Docker · Azure/AWS · Streamlit · PyTorch · JavaScript React · Node · Java / Spring · TypeScript · Pandas · NumPy",
      tag: "Stack",
    },
    {
      text: "Contributed to JSTProve / DSperse — evaluation, robustness testing, edge-case coverage, documentation",
      tag: "Systems",
    },
    {
      text: "Published writing on verifiable AI, inference supply/demand, and production risk boundaries",
      tag: "Writing",
    },
    {
      text: "Grew community 0 → 25K Discord members by shaping a consistent technical narrative and onboarding flow",
      tag: "Impact",
    },
    {
      text: "Increased Twitter / X engagement by 900% through clear storytelling and technical education loops",
      tag: "Impact",
    },
  ],

  featured: {
    title: "Featured build",
    name: "AI Decision Boundary Assistant",
    href: "[ADD_LINK]",
    description:
      "AI-native workflow that converts messy threads into structured, human-approved decision logs with evidence, risks, and explicit accountability gates.",
    whyItMatters:
      "Scales decision hygiene in high-stakes environments while keeping humans responsible for consequential commitments.",
    tags: ["HITL", "Audit-ready", "Conservative prompts", "Schema outputs"],
    actions: [
      { label: "Demo", href: "[ADD_LINK]" },
      { label: "Code", href: "[ADD_LINK]" },
      { label: "Write-up", href: "[ADD_LINK]" },
    ],
  },

  experience: [
    {
      role: "AI Researcher",
      company: "Inference Labs",
      location: "Hamilton, ON · Hybrid",
      period: "Mar 2025 – Present · 1 yr 1 mo",
      bullets: [
        "Researched and produced public education on zkML, verifiable AI, decentralized inference, cryptography, and AI agents — translating complex systems into clear narratives for technical and non-technical audiences.",
        "Benchmarked compressed models (quantization, pruning, distillation) across Apple Silicon + Windows devices, profiling latency, accuracy, memory, and throughput to guide real-world inference tradeoffs.",
        "Supported internal zkML proof infrastructure: testing circuit compatibility, identifying failure modes under cryptographic constraints, and integrating performance optimizations into proof generation workflows.",
        "Owned end-to-end editorial execution: topic selection, technical framing, drafting, reviews, publishing, and repurposing across X / Medium / Discord.",
        "Grew community engagement from early-stage discussions to thousands of interactions; multiple posts gaining meaningful distribution across AI/Web3 circles.",
        "Drove marketing + community ops: campaign planning, partnerships coordination, scheduling/cadence, and community feedback loops to sharpen positioning.",
        "Contributed to early zkML research direction; built and tested model pipelines across practical formats/runtimes (ONNX-style workflows); evaluated performance bottlenecks for local inference.",
        "Conducted ongoing market + competitor research across AI/Web3 to inform positioning, messaging angles, and community strategy.",
      ],
      subroles: [
        { title: "Artificial Intelligence Researcher", period: "Oct 2025 – Present · 6 mos" },
        { title: "Junior AI Researcher",               period: "Mar 2025 – Oct 2025 · 8 mos" },
      ],
      skills: ["zkML", "Verifiable AI", "ONNX", "Model compression", "LLM systems", "Community ops", "Technical writing"],
    },
    {
      role: "Project Lead & Full-Stack Developer",
      company: "OracleLens (Capstone)",
      location: "Toronto, ON",
      period: "2024",
      bullets: [
        "Led end-to-end delivery for a platform project, translating stakeholder needs into prioritized requirements and an execution plan.",
        "Worked across frontend and backend stacks, improved stability in an existing codebase, and supported reporting / analytics for operational visibility.",
      ],
      skills: ["Angular", "TypeScript", "Java/Spring", "Agile delivery", "Stakeholder alignment"],
    },
    {
      role: "Engineering Associate & Operations",
      company: "Mosspark",
      location: "Toronto, ON",
      period: "2024",
      bullets: [
        "Shipped product improvements across web and cloud tooling, collaborating with stakeholders to improve user workflows and operational reliability.",
        "Built and optimized frontend features and supported AI-enabled integrations within existing systems.",
      ],
      skills: ["TypeScript", "React/Flutter", "Azure", "Product ops"],
    },
    {
      role: "Data Engineer & Full-Stack Developer",
      company: "Freelance",
      location: "Global",
      period: "2021 – 2024",
      bullets: [
        "Delivered data pipelines, dashboards, and API integrations for clients, translating business goals into maintainable technical implementations.",
        "Built automation and reporting workflows using Python / SQL and BI tools to support decision-making.",
      ],
      skills: ["Python", "SQL", "ETL", "APIs", "Power BI/Tableau"],
    },
  ],

  publicationFilters: ["All", "Verifiable AI", "Evaluation", "Markets", "X threads"],

  publications: [
    {
      title:
        "TruthTensor: LLM Evaluation in Prediction Markets Under Drift and Market Baseline",
      href: "https://huggingface.co/blog/inferencelabs/truthtensor",
      label: "Community article · Hugging Face",
      summary:
        "How prediction markets expose LLM evaluation drift — and why market baselines change what \"good\" means over time.",
      tags: ["Evaluation", "Markets", "Verifiable AI"],
      year: "2026",
      pinned: true,
    },
    {
      title:
        "Demand for Inference: Designing Healthy, Scalable Networks in Verifiable AI",
      href: "https://inference-labs.medium.com/demand-for-inference-designing-healthy-scalable-networks-in-verifiable-ai-88508c6b76d6",
      label: "Medium",
      summary:
        "What makes inference networks degrade — and how to design for scale without sacrificing auditability.",
      tags: ["Verifiable AI"],
      year: "2025",
      pinned: true,
    },
    {
      title: "When a Vision System Is Wrong",
      href: "https://x.com/inference_labs/status/2027081684047294906?s=20",
      label: "X thread",
      summary:
        "What failure looks like when computer vision goes wrong in production — and what it reveals about trust boundaries.",
      tags: ["X threads", "Production risk"],
      year: "2026",
    },
    {
      title: "[ADD] Production Boundaries: Where AI Must Stop",
      href: "[ADD_LINK]",
      label: "Medium",
      summary:
        "A practical framework for human accountability, escalation, and refusal modes in high-stakes workflows.",
      tags: ["Production risk", "Verifiable AI"],
      year: "2025",
    },
    {
      title: "[ADD] Designing Human-in-the-Loop Systems That Scale",
      href: "[ADD_LINK]",
      label: "X thread",
      summary:
        "Patterns for approval queues, confidence gating, and tool-driven orchestration without over-automation.",
      tags: ["X threads", "Evaluation"],
      year: "2026",
    },
  ],

  projectFilters: ["All", "2026", "2025", "2024", "2023"],

  projects: [
    {
      year: 2026,
      title: "zkML Audit Pipeline",
      href: "[ADD_LINK]",
      github: "[ADD_LINK]",
      outcome:
        "End-to-end pipeline for generating and verifying proof artifacts over ML model inference (auditability-first).",
      tech: "Python · ONNX · Proof tooling · Docker",
      tags: ["zkML", "Auditability", "Systems"],
      featured: false,
    },
    {
      year: 2025,
      title: "AI Decision Boundary Assistant",
      href: "[ADD_LINK]",
      github: "[ADD_LINK]",
      outcome:
        "Turns messy conversations into structured, human-approved decision logs with evidence, risks, and explicit accountability.",
      tech: "Streamlit · LLM API · Pydantic / JSON Schema",
      tags: ["HITL", "Workflow", "Governance"],
      featured: true,
    },
    {
      year: 2025,
      title: "JSTProve / DSperse",
      href: "internal",
      github: "[ADD_LINK]",
      outcome:
        "Robustness testing, evaluation artifacts, and documentation for verifiable ML systems.",
      tech: "Python · ONNX · Testing Harness",
      tags: ["Evaluation", "Reliability", "Documentation"],
      featured: true,
    },
    {
      year: 2024,
      title: "OracleLens Capstone",
      href: "[ADD_LINK]",
      github: "https://github.com/oivie",
      outcome:
        "Commodity exchange platform delivery; reporting and operational visibility for decision-making.",
      tech: "Angular · TypeScript · Java / Spring",
      tags: ["Delivery", "Full-stack", "Analytics"],
    },
    {
      year: 2024,
      title: "Mosspark",
      href: "[ADD_LINK]",
      github: "[ADD_LINK]",
      outcome:
        "Frontend build + AI chatbot integration for a live product; improved workflows and reliability.",
      tech: "TypeScript · React/Flutter · Azure",
      tags: ["Frontend", "Integration", "Ops"],
    },
    {
      year: 2023,
      title: "Freelance ETL & Dashboards",
      href: "[ADD_LINK]",
      github: "[ADD_LINK]",
      outcome:
        "ETL pipelines and BI dashboards shipped for multiple clients to support operational decisions.",
      tech: "SQL · Python · Power BI / Tableau",
      tags: ["Data", "Automation", "BI"],
    },
  ],

  openSource: {
    title: "Open Source / Hugging Face",
    profileHref: "[ADD_LINK]",
    note: "Hugging Face profile — link coming soon",
    repos: [
      {
        title: "zkml-decision-audit",
        href: "[ADD_LINK]",
        summary:
          "Prototype library for exploring proof-backed decision boundaries and audit-style outputs.",
        tags: ["zkML", "Tooling"],
      },
      {
        title: "llm-eval-toolkit",
        href: "[ADD_LINK]",
        summary:
          "Lightweight evaluation harness for production LLM reliability and boundary testing.",
        tags: ["Evaluation", "Reliability"],
      },
    ],
  },

  education: [
    {
      school: "Humber Polytechnic",
      degree: "Post-Graduate Certificate — IT Solutions",
      year: "2024",
      notes: ["Toronto, Canada"],
    },
    {
      school: "Plekhanov State University",
      degree: "Master's — Economics & Finance",
      year: "",
      notes: ["Moscow, Russia"],
    },
    {
      school: "Plekhanov State University",
      degree: "Bachelor's — Economics",
      year: "",
      notes: ["Moscow, Russia"],
    },
  ],

  contact: {
    title: "Let's build",
    text: "Interested in collaborating or working together? Let's talk.",
    email: "elena.pash23@gmail.com",
    buttonLabel: "Email me",
  },
};
