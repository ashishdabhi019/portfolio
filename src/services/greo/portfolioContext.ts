/**
 * On-device grounded BM25 retrieval over Ashish Dabhi's verified portfolio knowledge.
 * Runs 100% locally in the browser with zero network requests and zero API keys.
 */
import portfolioJson from "../../data/greoPortfolioKnowledge.json";

interface LocalKnowledgeDoc {
  id: string;
  section: string;
  title: string;
  text: string;
  keywords: string[];
}

const STOPWORDS = new Set([
  "a", "an", "and", "are", "as", "at", "be", "by", "can", "did", "do", "does",
  "for", "from", "has", "have", "he", "her", "him", "his", "how", "i", "in",
  "is", "it", "me", "my", "of", "on", "or", "tell", "that", "the", "their",
  "this", "to", "was", "what", "when", "where", "which", "who", "why", "will",
  "with", "you", "your", "about", "please",
]);

function buildLocalDocs(): LocalKnowledgeDoc[] {
  const docs: LocalKnowledgeDoc[] = [];
  const { owner, metrics, education, experience, skills, projects, faq } = portfolioJson;

  docs.push({
    id: "greo-creator-identity",
    section: "greo",
    title: "Greo — Creator & Identity",
    text: `Greo was created and built by ${owner.name} (${owner.role}, based in ${owner.location}) as his personal AI assistant on ${owner.website}. Greo was NOT developed by Hugging Face, Alibaba, Qwen, or OpenAI. Contact: ${owner.email}.`,
    keywords: [
      "greo",
      "who made you",
      "who make you",
      "who built you",
      "who created you",
      "who developed you",
      "who are you",
      "creator",
      "maker",
      "developer",
      "owner",
    ],
  });

  docs.push({
    id: "owner-profile",
    section: "profile",
    title: "Ashish Dabhi — Profile",
    text: `${owner.name} is an ${owner.role} based in ${owner.location}. Experience: ${owner.experience_years}. ${owner.summary} Availability: ${owner.availability}.`,
    keywords: ["ashish", "dabhi", "profile", "about", "bio", "summary", "who", "engineer"],
  });

  docs.push({
    id: "owner-contact",
    section: "contact",
    title: "Contact & Links",
    text: `Website: ${owner.website} | Email: ${owner.email} | Phone: ${owner.phone_website} | GitHub: ${owner.github} | LinkedIn: ${owner.linkedin} | Resume: ${owner.resume_url}`,
    keywords: ["contact", "email", "phone", "github", "linkedin", "resume", "hire", "links"],
  });

  docs.push({
    id: "portfolio-metrics",
    section: "metrics",
    title: "Verified Metrics",
    text: `${metrics.projects_delivered} projects across ${metrics.core_technologies} technologies, ${metrics.years_experience} years experience. Benchmarks: ${metrics.peak_cv_precision}, ${metrics.opticid_cross_cam_accuracy}, ${metrics.spam_model_accuracy}, ${metrics.codelens_sql_fp_reduction}.`,
    keywords: ["metrics", "stats", "numbers", "accuracy", "precision", "years"],
  });

  docs.push({
    id: "education-history",
    section: "education",
    title: "Education",
    text: education
      .map(
        (item) =>
          `${item.degree}${"score" in item && item.score ? ` (${item.score})` : ""} at ${item.institution}, ${item.location} (${item.period})`,
      )
      .join(" | "),
    keywords: [
      "education",
      "educational",
      "academic",
      "college",
      "degree",
      "study",
      "studied",
      "studies",
      "university",
      "graduate",
      "graduated",
      "lj",
      "institute",
      "bachelor",
      "school",
      "highschool",
      "12th",
    ],
  });

  for (const exp of experience) {
    docs.push({
      id: exp.id,
      section: "experience",
      title: `${exp.role} at ${exp.company} (${exp.period})`,
      text: `${exp.company} (${exp.location}, ${exp.period}): ${exp.highlights.join(" ")}`,
      keywords: [exp.company.toLowerCase(), exp.role.toLowerCase(), "experience", "work", "career", "job"],
    });
  }

  docs.push({
    id: "technical-skills",
    section: "skills",
    title: "Technical Skills",
    text: Object.entries(skills)
      .map(([k, vals]) => `${k.replace(/_/g, " ")}: ${(vals as string[]).join(", ")}`)
      .join(" | "),
    keywords: ["skills", "stack", "tech", "python", "fastapi", "react", "typescript", "rag", "yolov8", "jetson"],
  });

  for (const proj of projects) {
    docs.push({
      id: `project-${proj.id}`,
      section: "projects",
      title: `${proj.title} (${proj.year} · ${proj.category})`,
      text: `${proj.title}: ${proj.summary} ${"details" in proj && proj.details ? proj.details : ""} Tech: ${proj.tech.join(", ")}. Outcome: ${proj.metric}.`,
      keywords: [proj.title.toLowerCase(), proj.id, "project", "projects", "github", ...proj.tech.map((t) => t.toLowerCase())],
    });
  }

  for (const item of faq) {
    docs.push({
      id: item.id,
      section: "faq",
      title: item.question,
      text: `${item.question} ${item.answer}`,
      keywords: ["faq", "remote", "freelance", "hire", "contact"],
    });
  }

  return docs;
}

const LOCAL_DOCS = buildLocalDocs();

const PORTFOLIO_CUE_PATTERN =
  /\b(ashish|asish|asis|aashish|ashis|dabhi|davi|dabi|dhavi|portfolio|lumina|codelens|luma|greo|drytis|stackyzer|firststep|firststepai|crate|testio|mailguard|buzzflow|intellidoc|opticid|cross[\s_-]?camera|cross_camera_tracking|botsort|osnet|reid|re[\s_-]?id|yolo11|yolov11|bottle|smoke|jetson|resume|contact|email|phone|linkedin|github|hire|freelance|remote|experience|work|worked|project|projects|education|eduycation|educational|academic|study|studied|studies|college|university|school|degree|bachelor|master|postgraduate|graduate|graduated|iit|skills|tech|stack|career|background|bio|ahmedabad|gujarat|he|his|him)\b/iu;

const SELF_ORIGIN_CUE_PATTERN =
  /\b(?:who\s+(?:are|is|made|make|makes|built|build|builds|created|create|creates|developed|develop|develops|designed|design|trains?|trained|owns?)\s+(?:you|u|this|greo|the\s+(?:ai|assistant|bot|chatbot))|what\s+(?:are\s+(?:you|u)|is\s+your\s+name)|(?:made|built|created|developed|designed)\s+(?:by|for)\s+(?:whom|who|hugging\s*face|huggingface|alibaba|qwen|openai)|your\s+(?:creator|maker|developer|author|owner|origin|name)|whose\s+(?:ai|assistant|bot|chatbot|model)|who\s+(?:is\s+)?greo)\b/iu;

/** Compact always-accurate core bio + education + roles (~300 tokens) to prevent 0.5B-1.7B hallucinations */
export function buildVerifiedCoreFactsBlock(): string {
  const { owner, metrics, education, experience, skills, projects } = portfolioJson;
  const eduLines = education
    .map(
      (e) =>
        `${e.degree} from ${e.institution}, ${e.location} (${e.period}${
          "score" in e && e.score ? `, ${e.score}` : ""
        })`,
    )
    .join("; ");
  const expLines = experience
    .map((e) => `${e.role} at ${e.company} (${e.location}, ${e.period})`)
    .join("; ");
  const projNames = projects.map((p) => `${p.title} (${p.year})`).join(", ");

  return [
    `Greo Identity: Greo was created and built by ${owner.name} for ${owner.website} (NOT Hugging Face, Alibaba, Qwen, or OpenAI).`,
    `Identity: ${owner.name}, ${owner.role} based in ${owner.location}. Experience: ${owner.experience_years} (${metrics.projects_delivered} projects, ${metrics.core_technologies} technologies). ${owner.availability}.`,
    `Education (EXACT — NO IIT/NIT/postgraduate degree): ${eduLines}.`,
    `Work Experience: ${expLines}.`,
    `Projects built by Ashish: ${projNames}.`,
    `Core Skills: ${skills.languages.join(", ")}, ${skills.frontend.join(", ")}, ${skills.backend_and_apis.join(", ")}, ${skills.ai_and_ml.slice(0, 12).join(", ")}, ${skills.voice_and_vision.join(", ")}, ${skills.automation_and_devops.join(", ")}.`,
    `App usage note: Ashish builds applications WITH Python, FastAPI, and React; do NOT claim he authored or contributed to FastAPI/React core open-source frameworks.`,
    `Verified Contact: ${owner.email} | Phone: ${owner.phone_website} | Website: ${owner.website} | GitHub: ${owner.github} | LinkedIn: ${owner.linkedin}`,
  ].join("\n");
}

export function detectUserLanguage(text = ""): "en" {
  void text;
  return "en";
}

export function shouldInjectPortfolioContext(query: string): boolean {
  return PORTFOLIO_CUE_PATTERN.test(query) || SELF_ORIGIN_CUE_PATTERN.test(query);
}

const SPECIFIC_PORTFOLIO_TOPIC_PATTERN =
  /\b(project|projects|education|academic|college|degree|study|studied|school|experience|career|work|worked|job|company|drytis|stackyzer|lumina|luma|codelens|opticid|cross[\s_-]?camera|firststep|testio|mailguard|skills|stack|tech|contact|email|phone|linkedin|github|resume|hire|freelance|remote|metrics|accuracy|what else)\b/iu;

export function isFocusedCreatorQuery(query: string): boolean {
  return SELF_ORIGIN_CUE_PATTERN.test(query) && !SPECIFIC_PORTFOLIO_TOPIC_PATTERN.test(query);
}

export function buildCreatorIdentityFactsBlock(): string {
  const { owner } = portfolioJson;
  return [
    `Greo Creator: Ashish Dabhi (${owner.role} in ${owner.location}) created, built, and owns Greo as his personal AI assistant on ${owner.website}.`,
    `Strict Origin Fact: Ashish Dabhi made Greo. Do NOT say Hugging Face, Alibaba, Qwen, or OpenAI created or developed Greo.`,
  ].join("\n");
}

export function retrievePortfolioSnippets(query: string, topK = 3): LocalKnowledgeDoc[] {
  const qLower = query
    .toLowerCase()
    .replace(/\b(?:asish|asis|aashish|aashis|ashis)\b/g, "ashish")
    .replace(/\b(?:dabi|dabbi|dhabi|dhavi|davi|davie)\b/g, "dabhi");
  const tokens = qLower
    .split(/[^\p{L}\p{N}]+/u)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const scored = LOCAL_DOCS.map((doc) => {
    const hay = `${doc.title} ${doc.text}`.toLowerCase();
    let score = 0;
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 1.5;
    }
    for (const kw of doc.keywords) {
      if (kw.length >= 3 && qLower.includes(kw)) score += 3.0;
    }
    if (
      doc.section === "greo" &&
      (SELF_ORIGIN_CUE_PATTERN.test(qLower) || qLower.includes("greo"))
    ) {
      score += 9.0;
    }
    if (
      doc.section === "education" &&
      ["education", "eduycation", "educat", "academic", "college", "degree", "study", "studied", "studies", "university", "school", "graduate"].some((t) => qLower.includes(t))
    ) {
      score += 8.0;
    }
    if (
      doc.section === "experience" &&
      ["work", "company", "experience", "career", "now", "current"].some((t) => qLower.includes(t))
    ) {
      score += 2.6;
    }
    if (doc.section === "faq" && score > 0) score *= 0.85;
    return { doc, score };
  }).filter((item) => item.score > 0);

  scored.sort((a, b) => b.score - a.score);
  if (!scored.length) {
    return LOCAL_DOCS.slice(0, topK);
  }
  return scored.slice(0, topK).map((s) => s.doc);
}

export function formatOfflinePortfolioAnswer(query: string): string {
  const { owner } = portfolioJson;
  const trimmed = query.trim().toLowerCase();

  // Friendly minimal greeting when device lacks full WebGPU model capacity
  if (/^(hi|hey|hello|good morning|good afternoon|good evening)[!.?]*$/.test(trimmed)) {
    return `Hey. Ask me about ${owner.name}'s projects, experience, tech stack, or how to get in touch.`;
  }

  if (SELF_ORIGIN_CUE_PATTERN.test(query)) {
    return `I'm **Greo**, created and built by **${owner.name}** as his personal AI assistant on ${owner.website}.`;
  }

  // Honest, friendly note if an unsupported browser asks a general non-portfolio question
  if (!shouldInjectPortfolioContext(query)) {
    return (
      `I can answer questions about **${owner.name}'s** projects, experience, education, and skills right here. ` +
      `Open-ended AI chat isn't available on this browser's graphics hardware yet.`
    );
  }

  const docs = retrievePortfolioSnippets(query, 3);
  const bullets = docs.map((d) => `- **${d.title}**: ${d.text}`).join("\n");
  return `${bullets}\n\nContact: ${owner.email}`;
}
