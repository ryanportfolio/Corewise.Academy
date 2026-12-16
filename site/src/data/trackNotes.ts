// Per-track editorial matter for the track pages: a title tagline, field
// notes, chalk lines quoted from the guides, and the primary sources the
// track's guides teach from. Quotes are verbatim from the named guide.
export interface TrackNotes {
  tagline: string;
  notes: string[];
  quotes: { text: string; guideTitle: string; href: string }[];
  links: { href: string; label: string }[];
}

export const TRACK_NOTES: Record<string, TrackNotes> = {
  foundations: {
    tagline: 'how AI models work',
    notes: [
      'Compare models on a task you already know how to check. Use the same inputs and record what each answer costs.',
      'Before switching, check the release notes for changes to pricing, settings and tool support.',
    ],
    quotes: [
      {
        text: 'Before moving to a model in the July 2026 lineup, check your model ID, remove unsupported settings, and count tokens on a representative prompt.',
        guideTitle: 'The new Claude lineup and what it breaks',
        href: '/guides/new-claude-lineup/',
      },
      {
        text: 'Two vendors, one instruction: say less.',
        guideTitle: 'Prompt advice from Anthropic and OpenAI',
        href: '/guides/one-prompting-playbook/',
      },
      {
        text: 'Save the method you want to reuse.',
        guideTitle: 'Save a model’s working method as a skill',
        href: '/guides/rent-the-model-own-the-method/',
      },
    ],
    links: [
      { href: 'https://docs.claude.com/en/docs/about-claude/models/overview', label: 'Anthropic · Claude models overview' },
      { href: 'https://platform.openai.com/docs/models', label: 'OpenAI · model reference' },
      { href: 'https://arxiv.org/abs/1706.03762', label: 'Vaswani et al. · “Attention Is All You Need” (arXiv)' },
      { href: 'https://en.wikipedia.org/wiki/Large_language_model', label: 'Wikipedia · large language model' },
      { href: 'https://www.anthropic.com/news', label: 'Anthropic · release announcements' },
    ],
  },
  prompting: {
    tagline: 'briefing the model',
    notes: [
      'Tell the model what a good answer should include. Give it the source material it needs and an example of the result you want.',
      'If a long conversation gets expensive, check how much the model rereads on each turn.',
    ],
    quotes: [
      {
        text: 'Include the details a new colleague would need.',
        guideTitle: 'Brief the model like a brilliant new hire',
        href: '/guides/brief-the-model/',
      },
      {
        text: 'Say when to use a tool.',
        guideTitle: 'Update Claude prompts and API settings',
        href: '/guides/stop-shouting-at-the-model/',
      },
      {
        text: 'Keep the warnings and cut the running commentary.',
        guideTitle: 'Thinking on a budget',
        href: '/guides/thinking-on-a-budget/',
      },
    ],
    links: [
      { href: 'https://docs.claude.com/en/docs/build-with-claude/prompt-engineering/overview', label: 'Anthropic · prompt engineering documentation' },
      { href: 'https://platform.openai.com/docs/guides/prompt-engineering', label: 'OpenAI · prompt engineering guide' },
      { href: 'https://arxiv.org/abs/2005.14165', label: 'Brown et al. · “Language Models are Few-Shot Learners” (arXiv)' },
      { href: 'https://en.wikipedia.org/wiki/Prompt_engineering', label: 'Wikipedia · prompt engineering' },
      { href: 'https://www.anthropic.com/engineering', label: 'Anthropic · engineering blog' },
    ],
  },
  agents: {
    tagline: 'reliable autonomy',
    notes: [
      'Automate a step you can check. Give the agent access only to the files and tools it needs.',
      'For longer jobs, decide where the agent should save progress and when it must stop for your approval.',
    ],
    quotes: [
      {
        text: 'Find the step that limits the result before you automate it.',
        guideTitle: 'Automate the step that slows you down',
        href: '/guides/automate-the-bottleneck/',
      },
      {
        text: 'Check what a skill can do before you install it.',
        guideTitle: 'Expertise you can install',
        href: '/guides/expertise-you-can-install/',
      },
      {
        text: 'Save only what the next session needs.',
        guideTitle: 'Give your agent a memory',
        href: '/guides/give-your-agent-a-memory/',
      },
    ],
    links: [
      { href: 'https://www.anthropic.com/engineering/building-effective-agents', label: 'Anthropic · building effective agents' },
      { href: 'https://modelcontextprotocol.io/', label: 'Model Context Protocol · official site' },
      { href: 'https://arxiv.org/abs/2210.03629', label: 'Yao et al. · “ReAct: Synergizing Reasoning and Acting” (arXiv)' },
      { href: 'https://github.com/anthropics/claude-code', label: 'Anthropic · Claude Code repository' },
      { href: 'https://en.wikipedia.org/wiki/Intelligent_agent', label: 'Wikipedia · intelligent agent' },
    ],
  },
  building: {
    tagline: 'shipping AI features',
    notes: [
      'Test a small version of the feature with real examples before adding more options.',
      'If you’re building a dashboard, for instance, check its totals against a few records you’ve counted by hand.',
    ],
    quotes: [
      {
        text: 'Choose a design idea that guides real layout decisions.',
        guideTitle: 'The design concept does the work',
        href: '/guides/the-design-concept-does-the-work/',
      },
      {
        text: 'Save repeatable fixes in your project template.',
        guideTitle: 'Every new repo starts with your lessons',
        href: '/guides/firmware-not-folklore/',
      },
      {
        text: 'Check what a skill can do before you install it.',
        guideTitle: 'Expertise you can install',
        href: '/guides/expertise-you-can-install/',
      },
    ],
    links: [
      { href: 'https://docs.claude.com/', label: 'Anthropic · Claude developer documentation' },
      { href: 'https://platform.openai.com/docs/', label: 'OpenAI · developer documentation' },
      { href: 'https://arxiv.org/abs/2312.10997', label: 'Gao et al. · “Retrieval-Augmented Generation for LLMs: A Survey” (arXiv)' },
      { href: 'https://en.wikipedia.org/wiki/Retrieval-augmented_generation', label: 'Wikipedia · retrieval-augmented generation' },
      { href: 'https://astro.build/', label: 'Astro · the framework this site ships on' },
    ],
  },
  practice: {
    tagline: 'daily habits and judgment',
    notes: [
      'Pick a task you already do and try it with AI. Keep a copy of the original so you can compare the results.',
      'Count the time you spend reviewing and fixing the work when you decide whether to use AI again.',
    ],
    quotes: [
      {
        text: 'Keep the warnings and cut the running commentary.',
        guideTitle: 'Thinking on a budget',
        href: '/guides/thinking-on-a-budget/',
      },
      {
        text: 'Check the report against the results.',
        guideTitle: 'Guardrails for hours-long agent runs',
        href: '/guides/guardrails-for-long-runs/',
      },
      {
        text: 'Save the method you want to reuse.',
        guideTitle: 'Save a model’s working method as a skill',
        href: '/guides/rent-the-model-own-the-method/',
      },
    ],
    links: [
      { href: 'https://www.anthropic.com/engineering', label: 'Anthropic · engineering blog' },
      { href: 'https://en.wikipedia.org/wiki/Automation_bias', label: 'Wikipedia · automation bias' },
      { href: 'https://arxiv.org/abs/2107.03374', label: 'Chen et al. · “Evaluating LLMs Trained on Code” (arXiv)' },
      { href: 'https://docs.claude.com/', label: 'Anthropic · Claude developer documentation' },
      { href: 'https://platform.openai.com/docs/guides/prompt-engineering', label: 'OpenAI · prompt engineering guide' },
    ],
  },
};
