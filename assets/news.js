/* ==========================================================================
   Sinmido AI Tools Portal — Claude 最新情報
   --------------------------------------------------------------------------
   ⚠️ このファイルは自動生成です。手で編集しないでください。
      GitHub Actions（.github/workflows/update-news.yml）が毎日つくり直します。
      手元で作り直すときは  python tools/fetch_news.py

   最終取得: 2026-12-18
   ========================================================================== */

var NEWS_META = {
  "updated": "2026-12-18T10:04:54+09:00",
  "lang": "en",
  "sources": [
    {
      "id": "anthropic",
      "label": "Anthropic 公式",
      "url": "https://www.anthropic.com/news"
    },
    {
      "id": "claudecode",
      "label": "Claude Code の更新",
      "url": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md"
    }
  ]
};

var NEWS = [
  {
    "id": "claudecode:2026-12-14",
    "src": "claudecode",
    "date": "2026-12-17",
    "cat": "Release notes",
    "catJa": "更新",
    "title": "Claude Code の更新（12/14〜12/17）",
    "summary": "6 回リリース（v2.1.347〜v2.1.352）。新機能 32件・修正 185件・改善 197件。",
    "bullets": [
      "Added /code-review --stack to review a branch and those it is stacked on in one run, with findings grouped by branch. With --comment, each finding goes to its own branch's pull request",
      "Added support in settings files for deny and ask rules on one parameter of an MCP tool, such as mcp__github__create_pull_request(repo:acme*)",
      "Added pluginRedirects managed setting: organizations can move users from a plugin to a vetted copy in a marketplace they manage, keeping its enabled state and non-secret options"
    ],
    "url": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
    "srcJa": true
  },
  {
    "id": "claudecode:2026-12-07",
    "src": "claudecode",
    "date": "2026-12-11",
    "cat": "Release notes",
    "catJa": "更新",
    "title": "Claude Code の更新（12/7〜12/11）",
    "summary": "5 回リリース（v2.1.339〜v2.1.346）。新機能 26件・修正 167件・改善 283件。",
    "bullets": [
      "Added sandbox.allowNewRepositories for macOS: with it on, sandboxed commands can clone or create git repositories inside your project",
      "Added a warning to claude plugin uninstall and /plugin when a plugin's saved options or secrets may not have been deleted, with what to do next",
      "Added OTEL_LOG_SYSTEM_PROMPTS, which puts custom and appended system prompts on OpenTelemetry trace spans in terminal and SDK sessions; off by default"
    ],
    "url": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
    "srcJa": true
  },
  {
    "id": "claudecode:2026-11-30",
    "src": "claudecode",
    "date": "2026-12-04",
    "cat": "Release notes",
    "catJa": "更新",
    "title": "Claude Code の更新（11/30〜12/4）",
    "summary": "5 回リリース（v2.1.333〜v2.1.337）。新機能 80件・修正 390件・改善 508件。",
    "bullets": [
      "Added overflowY=\"scroll\" for a mod's pane, unbound chords in ui.key, a spinner for a running Progress, and clickable file paths in a mod's Markdown",
      "Added /plugin install <git address> in the terminal: type or paste a git@, https:// or owner/repo address to install a plugin and use it right away",
      "Added picture cards for mods: in the terminal, a Button can hold Box and Image elements as one control"
    ],
    "url": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
    "srcJa": true
  },
  {
    "id": "claudecode:2026-11-23",
    "src": "claudecode",
    "date": "2026-11-24",
    "cat": "Release notes",
    "catJa": "更新",
    "title": "Claude Code の更新（11/23〜11/24）",
    "summary": "2 回リリース（v2.1.331〜v2.1.332）。新機能 16件・修正 99件・改善 170件。",
    "bullets": [
      "Added skills from MCP servers (beta). They show as server:skill in the / menu; other skills keep their names",
      "Added a PreSkillShellCommand hook event that can refuse a skill or command's inline shell commands as it loads; on 2.1.331 and older, a settings file naming it opens a dialog at start",
      "Added \"Always deliver\" to the prompt for held messages from other sessions"
    ],
    "url": "https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md",
    "srcJa": true
  },
  {
    "id": "anthropic:s1-sec",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Anthropic files S-1 with the SEC for proposed initial public offering",
    "summary": "Today, Anthropic, PBC filed a registration statement on Form S-1 with the U.S. Securities and Exchange Commission relating to its proposed initial public offering of its Class A common stock.",
    "url": "https://www.anthropic.com/news/s1-sec"
  },
  {
    "id": "anthropic:roadshow-launch",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Anthropic launches roadshow for proposed initial public offering",
    "summary": "Today Anthropic, PBC launched the roadshow for its proposed initial public offering of its Class A common stock.",
    "url": "https://www.anthropic.com/news/roadshow-launch"
  },
  {
    "id": "anthropic:risk-report-updates",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Updating the alignment and AI R&D risk assessments from our August Risk Report",
    "summary": "We’re publishing two updates to our August 2026 Risk Report, on catastrophic risk from misalignment and from automated AI research and development.",
    "url": "https://www.anthropic.com/news/risk-report-updates"
  },
  {
    "id": "anthropic:public-benefit-fund",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Investing in the public benefit",
    "summary": "We’re committing a portion of Anthropic’s shares to the Anthropic Public Benefit Fund, a new entity with a structure that increases the stake as the company grows.",
    "url": "https://www.anthropic.com/news/public-benefit-fund"
  },
  {
    "id": "anthropic:policy-principles-embedded-evaluators",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Policy principles for embedding independent evaluators in frontier AI companies",
    "summary": "Seven principles for laws that would embed independent evaluators inside frontier AI companies, covering access, independence, public reporting, and government action.",
    "url": "https://www.anthropic.com/news/policy-principles-embedded-evaluators"
  },
  {
    "id": "anthropic:open-call-guest-investigators-life-sciences",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Open call for guest investigators in the life sciences",
    "summary": "Today, we’re inviting members of the life sciences community to apply to work with us on special projects.",
    "url": "https://www.anthropic.com/news/open-call-guest-investigators-life-sciences"
  },
  {
    "id": "anthropic:model-hardware-standard-arm",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Advancing the Model Hardware Standard with Arm",
    "summary": "We’re working with Arm and HHMI Janelia to expand the range of physical devices AI agents can operate through the Model Hardware Standard.",
    "url": "https://www.anthropic.com/news/model-hardware-standard-arm"
  },
  {
    "id": "anthropic:joint-statement-post-quantum-cryptography",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Joint statement on transition to post-quantum cryptography",
    "summary": "",
    "url": "https://www.anthropic.com/news/joint-statement-post-quantum-cryptography"
  },
  {
    "id": "anthropic:joint-statement-cryptography",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Joint statement from Anthropic and OpenAI on recent advances in cryptography",
    "summary": "We're publishing a joint statement with OpenAI on recent advances in cryptography, including weaknesses our researchers separately found while testing unreleased models, and why we support the US government's call to move quickly to post-quantum standards.",
    "url": "https://www.anthropic.com/news/joint-statement-cryptography"
  },
  {
    "id": "anthropic:ipo-close",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Anthropic announces closing of initial public offering, including full exercise of underwriters’ option to purchase additional shares, and closing of concurrent private placement",
    "summary": "Today Anthropic, PBC announced the closing of its initial public offering of an aggregate of 1,127,000,000 shares of its Class A common stock at a public offering price of $83.00 per share, including the full exercise by the underwriters of their option to purchase an additional 147,000,000 shares of Class A common stock from Anthropic at the initial public offering price.",
    "url": "https://www.anthropic.com/news/ipo-close"
  },
  {
    "id": "anthropic:expanding-partnership-gsa",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Expanding our partnership with GSA to bring Claude to all levels of government",
    "summary": "",
    "url": "https://www.anthropic.com/news/expanding-partnership-gsa"
  },
  {
    "id": "anthropic:donating-agent-skills-to-the-agentic-ai-foundation",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Donating Agent Skills to the Agentic AI Foundation",
    "summary": "",
    "url": "https://www.anthropic.com/news/donating-agent-skills-to-the-agentic-ai-foundation"
  },
  {
    "id": "anthropic:disrupting-deceptive-recruitment-russia",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Disrupting the use of Claude in a deceptive recruitment operation for Russia’s war in Ukraine",
    "summary": "Our report details how Claude was used in an operation to deceptively recruit foreign nationals for Russia’s war against Ukraine, and how we responded.",
    "url": "https://www.anthropic.com/news/disrupting-deceptive-recruitment-russia"
  },
  {
    "id": "anthropic:christopher-stubbs-joins-long-term-benefit-trust",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Physicist Christopher Stubbs joins Anthropic's Long-Term Benefit Trust",
    "summary": "Dr. Christopher Stubbs, an experimental physicist and former Dean of Science at Harvard University, has joined Anthropic’s Long-Term Benefit Trust. He brings to the Trust decades of scientific expertise across observational cosmology and precision measurement. He has also advised the US government on national security and arms control. “I am honored to join Anthropic’s Long-Term Benefit Trust and to help the company deliver on its public benefit mission,” said Stubbs. “I use AI tools in my research every day and see what they make possible, and as an educator I have confronted some of the hard questions they raise. As a grandfather, I want to help ensure that AI is developed and deployed for the long-term benefit of humanity.” Stubbs is the Samuel C. Moncher Professor of Physics and of Astronomy at Harvard, where he served as Dean of Science from 2018 to 2024. In 1998, as a member of the High-Z Supernova Search Team, he helped discover the accelerating expansion of the universe, work that later earned the team the Breakthrough Prize in Fundamental Physics. He was also the inaugural project scientist for what is now the Vera C. Rubin Observatory, which started a 10-year survey of the southern sky in June. One of its aims is to study the accelerating expansion he helped discover. More recently, he’s written about how to keep AI-assisted research reproducible when models can give different answers to the same question. He’s a member of JASON, an independent group of scientists who have advised the US government on defense and technology since 1960. \"When Chris found evidence that the universe was expanding at a rate no one expected, he and his team followed the data even when it went against the prevailing wisdom of the field. As AI starts to transform how science itself is done, Chris’s intellectual honesty, rigor, and commitment to the truth are the values we want shaping the future of this technology, and I’m grateful he’s bringing his deep expertise to the Trust,\" said Daniela Amodei, Co-founder and President of Anthropic. Anthropic is a Public Benefit Corporation, which means we’re structured to balance commercial growth with our public benefit purpose. The Trust exists to help us hold that balance over the long term. It has the authority to appoint a majority of Anthropic’s board, and Trustees advise the board and our leadership on critical decisions, particularly those involving risks and societal impacts of AI. This week we published our first Public Benefit Report [link], a public account of how we’re working toward our mission and where we’re falling short. The Trustees helped define the five mission pillars it measures us against, and the report closes with their assessment of our progress to date. Subject to stockholder approval, we’ve also committed to setting aside a portion of Anthropic’s shares to Anthropic Public Benefit Fund, a new entity with a structure that increases the stake as the company grows. “Anthropic's Public Benefit Report sets out what we’re all working toward: helping the world build powerful AI safely, and making sure the technology drives advances that meaningfully improve people’s lives and society as a whole,” added Neil Buddy Shah, Chair of the Long-Term Benefit Trust. “Both goals depend on a deep understanding of frontier science and leading with integrity. Not only has Chris worked on some of the hardest problems in science, but he has consistently been a high-integrity leader of large, complex, collaborative scientific endeavors across academia, government, and the national laboratories. That will be of great value to the Trust as we support Anthropic in developing AI for the long-term benefit of humanity.” Stubbs, the Trust’s first physicist, joins Shah, national security expert Richard Fontaine, and former Federal Reserve Chair Ben Bernanke. Trustees are independent of the company’s management and investors.",
    "url": "https://www.anthropic.com/news/christopher-stubbs-joins-long-term-benefit-trust"
  },
  {
    "id": "anthropic:anthropic-prices-initial-public-offering",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "Anthropic prices initial public offering",
    "summary": "Today Anthropic, PBC priced its initial public offering of its Class A common stock.",
    "url": "https://www.anthropic.com/news/anthropic-prices-initial-public-offering"
  },
  {
    "id": "anthropic:ai-for-science-expands-foundations-research-institutions",
    "src": "anthropic",
    "date": "",
    "cat": "",
    "catJa": "ニュース",
    "title": "AI for Science expands to foundations and research institutions",
    "summary": "We’re highlighting 20 scientific foundations, institutions, and research groups from around the world that we’ve partnered with in an expansion of our AI for Science program.",
    "url": "https://www.anthropic.com/news/ai-for-science-expands-foundations-research-institutions"
  }
];
