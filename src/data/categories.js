export const categories = [
  {
    id: 'ai-chatbots',
    slug: 'ai-chatbots',
    name: 'AI Chatbots',
    shortName: 'Chatbots',
    icon: 'MessageSquare',
    description:
      'Conversational assistants for reasoning, web-grounded answers, brainstorming, document analysis, and everyday problem solving.',
    longDescription:
      'General-purpose conversational AI platforms that combine large language models with search, multimodal inputs, and tool use. Ideal for quick research, drafting, learning, and complex reasoning.',
    accent: 'from-violet-500/20 to-indigo-500/5',
    iconColor: 'text-violet-400',
  },
  {
    id: 'ai-writing',
    slug: 'ai-writing',
    name: 'AI Writing',
    shortName: 'Writing',
    icon: 'PenLine',
    description:
      'Editing, paraphrasing, drafting, and tone-refinement tools built for clearer emails, articles, essays, and business copy.',
    longDescription:
      'Writing companions that catch grammar issues, tighten clarity, adapt voice across channels, and help overcome blank-page friction while keeping you in editorial control.',
    accent: 'from-blue-500/20 to-cyan-500/5',
    iconColor: 'text-blue-400',
  },
  {
    id: 'ai-image-generation',
    slug: 'ai-image-generation',
    name: 'AI Image Generation',
    shortName: 'Images',
    icon: 'Image',
    description:
      'Text-to-image generators, illustration studios, and creative suites for typography-accurate visuals, brand art, and concepting.',
    longDescription:
      'Visual generation tools capable of producing photorealistic scenes, crisp vector graphics, social visuals, and commercially safer creative assets directly from text prompts.',
    accent: 'from-fuchsia-500/20 to-purple-500/5',
    iconColor: 'text-fuchsia-400',
  },
  {
    id: 'ai-video-generation',
    slug: 'ai-video-generation',
    name: 'AI Video Generation',
    shortName: 'Video',
    icon: 'Video',
    description:
      'Cinematic text-to-video models, motion editors, and AI presenter platforms for explainers, trailers, and localized training.',
    longDescription:
      'Tools that transform scripts, prompts, and reference stills into dynamic video clips, talking-head explainers, and multilingual marketing assets without heavy studio gear.',
    accent: 'from-indigo-500/20 to-blue-500/5',
    iconColor: 'text-indigo-400',
  },
  {
    id: 'ai-coding',
    slug: 'ai-coding',
    name: 'AI Coding',
    shortName: 'Coding',
    icon: 'Code2',
    description:
      'AI-native code editors, autocomplete assistants, cloud sandboxes, and UI generators that accelerate software engineering.',
    longDescription:
      'Developer tools built to understand entire repositories, scaffold full-stack apps, catch bugs, explain unfamiliar codebases, and automate repetitive boilerplate.',
    accent: 'from-sky-500/20 to-indigo-500/5',
    iconColor: 'text-sky-400',
  },
  {
    id: 'ai-productivity',
    slug: 'ai-productivity',
    name: 'AI Productivity',
    shortName: 'Productivity',
    icon: 'Zap',
    description:
      'Meeting recorders, slide builders, visual explainers, and connected workspace assistants that eliminate manual busywork.',
    longDescription:
      'Everyday workflow boosters that summarize calls, turn raw notes into polished presentations or diagrams, and help teams spend less time organizing and more time shipping.',
    accent: 'from-violet-500/20 to-purple-500/5',
    iconColor: 'text-violet-300',
  },
  {
    id: 'ai-research',
    slug: 'ai-research',
    name: 'AI Research',
    shortName: 'Research',
    icon: 'BookOpen',
    description:
      'Citation-backed literature search engines, PDF synthesis workspaces, and academic discovery tools grounded in real sources.',
    longDescription:
      'Built for students, analysts, and scientists who need traceable citations, structured paper reviews, and source-grounded answers instead of unverified guesses.',
    accent: 'from-emerald-500/15 to-teal-500/5',
    iconColor: 'text-emerald-400',
  },
  {
    id: 'ai-design',
    slug: 'ai-design',
    name: 'AI Design',
    shortName: 'Design',
    icon: 'Palette',
    description:
      'Wireframing, prototyping, web layout, logo, and color-palette tools that speed up product and brand design workflows.',
    longDescription:
      'Design-focused platforms combining intelligent layout generation with interactive canvases, helping founders and product teams move rapidly from concept to polished interface.',
    accent: 'from-purple-500/20 to-pink-500/5',
    iconColor: 'text-purple-400',
  },
  {
    id: 'ai-audio-music',
    slug: 'ai-audio-music',
    name: 'AI Audio & Music',
    shortName: 'Audio & Music',
    icon: 'AudioLines',
    description:
      'Voice synthesis, podcast cleanup, speech-to-text transcription, and original song generation powered by neural audio models.',
    longDescription:
      'Create studio-clean voiceovers, remove background noise, transcribe multilingual recordings with high accuracy, or explore musical compositions from simple text prompts.',
    accent: 'from-cyan-500/15 to-blue-500/5',
    iconColor: 'text-cyan-400',
  },
  {
    id: 'ai-education',
    slug: 'ai-education',
    name: 'AI Education',
    shortName: 'Education',
    icon: 'GraduationCap',
    description:
      'Interactive tutors, adaptive language apps, step-by-step math solvers, and study companions for lifelong learners.',
    longDescription:
      'Learning platforms designed to guide reasoning step by step, personalize practice schedules, turn notes into quizzes, and clarify difficult subjects across grade levels.',
    accent: 'from-amber-500/15 to-orange-500/5',
    iconColor: 'text-amber-400',
  },
  {
    id: 'ai-marketing',
    slug: 'ai-marketing',
    name: 'AI Marketing',
    shortName: 'Marketing',
    icon: 'Megaphone',
    description:
      'SEO optimization, ad creative generation, campaign planning, and brand-voice content suites for growth and marketing teams.',
    longDescription:
      'Platforms tailored for organic search, paid acquisition, CRM campaigns, and consistent multi-channel messaging backed by competitive and audience data.',
    accent: 'from-rose-500/15 to-purple-500/5',
    iconColor: 'text-rose-400',
  },
  {
    id: 'ai-automation',
    slug: 'ai-automation',
    name: 'AI Automation',
    shortName: 'Automation',
    icon: 'Workflow',
    description:
      'Visual workflow builders and AI agent platforms that connect your favorite apps to run multi-step processes automatically.',
    longDescription:
      'No-code and low-code automation ecosystems that pair LLM reasoning with API integrations, letting individuals and teams automate triage, enrichment, reporting, and ops.',
    accent: 'from-indigo-500/20 to-violet-500/5',
    iconColor: 'text-indigo-300',
  },
];

export const categoryById = Object.fromEntries(categories.map((cat) => [cat.id, cat]));
export const categoryBySlug = Object.fromEntries(categories.map((cat) => [cat.slug, cat]));
