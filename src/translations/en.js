import { YEARS_EXPERIENCE } from "../data/portfolio";

const en = {
  header: {
    terminalTitle: "Terminal mode",
    themeTitle: "Toggle dark / light",
  },

  hero: {
    tagline:
      "AI Architect & engineering leader — LLM agents, RAG and AI-native products, built on solid full-stack engineering.",
    meta: `// Campinas, São Paulo, Brazil · AI Manager at a US company, remote · ${YEARS_EXPERIENCE}+ years shipping`,
  },

  now: {
    hint: "building with AI",
    p1: "AI Manager at Softwrench, leading new products and AI initiatives. Lead developer and architect of Softwrench AI, the next generation of Softwrench: a complete rewrite of the company's software that I led and built in 3 months through heavy orchestration of AI agents. Next up: becoming an experienced Forward Deployed Engineer.",
    p2: "Also built: an internal multi-agent AI assistant (RAG, MCP) and an AI speaker platform that took 2nd place at the SuperViz Hackathon 2.0.",
  },

  experience: {
    hint: "2019 — now",
    entries: [
      {
        period: "2021 — now",
        role: "AI Manager",
        company: "@ Softwrench",
        meta: "remote · scottsdale, AZ",
        steps: [
          {
            role: "AI Manager",
            period: "dec 2026 — now",
            description:
              "Leading my own squad, new products and AI initiatives. Led and built a complete rewrite of the company's software in 3 months through heavy orchestration of AI agents: Softwrench AI, the next generation of Softwrench, where I'm lead developer and architect.",
          },
          {
            role: "Technical Lead",
            period: "2025 — nov 2026",
            description:
              "Led 6+ engineers on a CMMS covering O&M and more. Drove the shift to AI-native: 70% faster delivery, bug rate from 44% to 23% and client portfolio up 300%. Built the internal AI assistant that supports onboarding and helped headcount grow 67% across all squads.",
          },
          {
            role: "Full-stack → Senior Engineer",
            period: "2021 — 2025",
            description:
              "Web, mobile and APIs with C#/.NET, Angular and React Native. Employed through AMLabs until Mar 2025.",
          },
        ],
      },
      {
        period: "2023 — 2025",
        role: "IT Teacher",
        company: "@ ETEC Hortolândia",
        description:
          "Lectured networks, shell script, React Native and more; advised final course projects.",
      },
      {
        period: "2020 — 2021",
        role: "Back-end Developer",
        company: "@ MB Labs",
        description:
          "Node.js/TypeScript APIs on AWS; promoted from intern to junior in six months.",
      },
      {
        period: "2019",
        role: "Teaching Assistant",
        company: "@ PUC-Campinas",
        description:
          "Algorithms and C for engineering students — where the teaching habit started.",
      },
    ],
  },

  projects: {
    immaDeploy: "Should you deploy today? A macOS menu bar app with the answer",
    ironRifas: "Raffle management platform",
  },

  awards: {
    entries: [
      {
        title: "2nd place — SuperViz Hackathon 2.0",
        detail:
          "(2024) · solo-built an AI platform connecting speakers with their audience · US$1,000 prize",
      },
      {
        title: "Best Term Paper Awards — PUC-Campinas",
        detail:
          "(2022) · geolocation price-indexing app in React Native, Node.js & React",
      },
    ],
  },

  education: {
    entries: [
      {
        title: "Postgrad, Blockchain Development",
        inst: "— UniFECAF",
        period: "2023 · grade 10/10",
      },
      {
        title: "BE, Software Engineering",
        inst: "— PUC-Campinas",
        period: "2018–2022 · grade 10/10",
      },
      { title: "IT Technician", inst: "— ETEC", period: "2016–2017" },
    ],
  },

  footer: {
    hello: "$ say hello",
  },

  bootCta: {
    tease: "// still here? I think you're missing the cool part…",
    button: "$ boot rckmathOS",
  },

  term: {
    guiMode: "← gui mode",
    windowTitle: "rckmath@portfolio: ~",
    boot: [
      "rckmathOS BIOS v6.1 — initializing…",
      "memory check ............... 42 of 16 browser tabs OK",
      "cpu: 1× brain @ 6.2 GHz .... caffeine boost engaged",
      "loading kernel full-stack v6.0 .............. [ok]",
      "mounting /home/rckmath/portfolio ............ [ok]",
      "starting services: api · web · mobile · ai .. [ok]",
      "phosphor calibration ........................ [ok]",
      "launching commandfolio v2.1…",
    ],
    intro:
      "Commandfolio v2.1 — this prompt is live. Tab completes, ↑ recalls, `help` reveals.\nLast login: from Campinas, São Paulo, Brazil",
    whoami:
      `Erick Pacheco — AI architect & engineering leader.\n${YEARS_EXPERIENCE}+ years building APIs, web, mobile & AI products. AI Manager at Softwrench (US), lead developer and architect of Softwrench AI. I also taught IT for two years, so I explain things properly.`,
    aiStatus:
      "> role: AI manager @ softwrench — new products & initiatives\n> building: softwrench AI — lead developer & architect\n> toolbox: LLM agents · RAG · MCP · claude agent SDK\n> also: AI speaker platform — 2nd place, superviz hackathon 2.0",
    photoCaption: "rckmath.png — 600×600",
    careerRows: [
      {
        year: "[2026→]",
        role: "AI manager",
        company: "@ softwrench",
        note: "# remote·US — lead dev & architect of softwrench AI",
        current: true,
      },
      {
        year: "[2025 ]",
        role: "technical lead",
        company: "@ softwrench",
        note: "# led 6+ devs on a CMMS for O&M and more",
      },
      {
        year: "[2021→]",
        role: "full-stack → senior",
        company: "@ softwrench",
        note: "# C#/.NET · angular · react native",
      },
      {
        year: "[2023 ]",
        role: "IT teacher",
        company: "@ etec hortolândia",
        note: "# networks · shell · react native & more · 2 yrs",
      },
      {
        year: "[2020 ]",
        role: "back-end dev",
        company: "@ mb labs",
        note: "# node·ts·aws — intern → junior in 6 months",
      },
      {
        year: "[2019 ]",
        role: "teaching assistant",
        company: "@ puc-campinas",
        note: "# algorithms & C",
      },
    ],
    hint: "try: help · neofetch · claude · snake · matrix · git log · fortune · color amber · crt",
    matrixWake: "press any key or click to wake up",

    claude: {
      welcomeTitle: "✻ Welcome to Claude Code!",
      welcomeLines: "/help for help, /status for your current setup\n\ncwd: /home/rckmath/portfolio",
      hint: "you're chatting with a very convincing simulation — ask anything about erick · /status · /cost · /exit",
      verbs: ["Thinking", "Pondering", "Brewing", "Vibing", "Herding tokens"],
      interrupt: "esc to interrupt",
      interrupted: "⎿ interrupted. rude, but fair.",
      help: "/status   your current setup\n/cost     what this session costs\n/exit     back to the shell\n\nor just ask me anything about erick — I read his whole repo.",
      status: "⏺ model: claude-fable-5 (simulated, extra flattering)\n⏺ cwd: /home/rckmath/portfolio\n⏺ context: 3% used · vibes: immaculate\n⏺ account: rckmath (Max plan of friendship)",
      cost: "total cost: $0.00 — this simulation runs on pure vibes and localStorage.",
      exit: "session ended. the real me lives at claude.ai/code — tell them rckmath sent you.",
      hire: `⏺ Read(resume.pdf)\n  ⎿ strong hire signal detected\n\nI reviewed everything: ${YEARS_EXPERIENCE}+ years shipping, architects AI-native products, led 6+ devs, 70% faster delivery and bugs from 44% to 23%. my recommendation? hire him before another agent does.`,
      bug: "⏺ Grep(\"bug\", src/)\n  ⎿ 0 matches\n\nno bugs found in this portfolio. in production, however… ask him about the 44% → 23% story.",
      ai: "⏺ Read(~/now)\n  ⎿ 1 section\n\nerick is AI Manager at Softwrench and the lead developer and architect of Softwrench AI. as an AI, I can confirm: he treats us very well.",
      fallback: [
        "⏺ Read(career.log)\n  ⎿ 6 entries · all green flags\n\ngood question. short answer: erick can probably build it. long answer: he'll also write the docs.",
        "⏺ Bash(git log --oneline)\n  ⎿ every commit shipped to prod\n\nwhatever you're asking, the git history says yes.",
        "I ran the numbers three times. conclusion: this portfolio is 100% terminal-certified, and so am I.",
        "interesting. have you tried asking erick directly? `./contact --all` has the links — I'm just the demo.",
        "as a large language model simulated inside a portfolio, I can confirm: best working conditions I've ever had.",
      ],
    },

    cmd: {
      help: "portfolio\n  about · career · git log · ai · projects · awards · edu · contact · resume\nterminal\n  neofetch · history · echo · date · uptime · ver · open <url> · lang <en|pt> · color <green|amber|cyan|white> · crt · clear · exit\nfun\n  claude · snake · matrix · cowsay <msg> · fortune · hack <host> · ping <host> · weather · coffee\n\n(a few classics are unlisted. trust your instincts.)",
      about:
        `Erick Pacheco — AI architect & engineering leader.\n${YEARS_EXPERIENCE}+ years shipping APIs, web, mobile & AI. AI Manager at Softwrench (US),\nlead developer and architect of Softwrench AI.\nNext up: experienced Forward Deployed Engineer.`,
      career:
        "[2026→] AI manager           @ softwrench        lead dev & architect of softwrench AI · full rewrite in 3 months\n[2025 ] technical lead       @ softwrench        led 6+ devs · 70% faster delivery · clients +300%\n[2021→] full-stack → senior  @ softwrench        C#/.NET · angular · react native\n[2023 ] IT teacher           @ etec hortolândia  networks · shell · react native & more\n[2020 ] back-end dev         @ mb labs           node · ts · aws\n[2019 ] teaching assistant   @ puc-campinas      algorithms & C",
      git: "* a1c0de5 (HEAD -> career) promote: technical lead → AI manager @ softwrench\n* f4a9e2c promote: senior → technical lead\n* 8d3c7b1 promote: full-stack → senior engineer\n* 2e9f6a4 feat: teach IT @ etec (2-year side quest)\n* c7b2d90 feat: join softwrench as full-stack engineer\n* 91d4c6e promote: intern → junior back-end @ mb labs (6 months)\n* 03b7a2f feat: first internship @ mb labs\n* 0000001 initial commit — hello.c @ etec, 2016",
      ai: "> role: AI manager @ softwrench — new products & initiatives\n> building: softwrench AI — lead developer & architect\n> toolbox: LLM agents · RAG · MCP · claude agent SDK\n> also: AI speaker platform — 2nd place, superviz hackathon 2.0",
      projects:
        "imma-deploy/  should you deploy today? a macOS menu bar app with the answer\niron-rifas/   raffle management platform — gerenciador.ironrifas.com",
      ls: "projects/   career.log   awards.txt   education.txt",
      lsLa: "drwxr-xr-x  rckmath  projects/\n-rw-r--r--  rckmath  career.log\n-rw-r--r--  rckmath  awards.txt\n-rw-r--r--  rckmath  education.txt\n-rw-r--r--  rckmath  .plan\n-r--------  rckmath  .secrets        # nice try",
      catPlan:
        "1. ship AI products\n2. become a seasoned forward deployed engineer\n3. teach someone something\n4. repeat",
      catSecrets:
        "cat: .secrets: permission denied (some things stay off the internet)",
      catCareer: "use `career` — same file, nicer formatting.",
      catAwards: "use `awards`.",
      catEdu: "use `edu`.",
      catNotFound: "cat: {file}: no such file or directory",
      catUsage: "usage: cat <file> — try `ls -la` first",
      awards:
        "★ 2nd place — SuperViz Hackathon 2.0 (2024) · solo-built AI speaker platform · US$1,000\n★ Best Term Paper Awards — PUC-Campinas (2022) · geolocation price-indexing app",
      edu: "postgrad blockchain dev — UniFECAF (2023, 10/10)\nBE software engineering — PUC-Campinas (2018–2022, 10/10)\nIT technician — ETEC (2016–2017)",
      contact:
        "mail      ericklopes02@outlook.com\ngithub    github.com/rckmath\nlinkedin  linkedin.com/in/rckmath\nsteam     steamcommunity.com/id/BossBR",
      resume:
        "fetching resume.pdf… the latest version lives on linkedin.com/in/rckmath",
      openUsage: "usage: open <url> — e.g. open github.com",
      opening: "opening {url} …",
      uptime:
        "up {years} years (professionally) — load average: healthy · 0 unrecoverable prod incidents that we talk about",
      ver: "commandfolio v2.1.0 — now with 100% more nonsense",
      weather:
        "campinas: garoa (as always), 18°C\nforecast: 100% chance of shipping · sunshine deployed to aws sa-east-1",
      fortune: [
        "it works on my machine — and now my machine is a docker image.",
        "the best code review comment is a deleted line.",
        "naming things: still harder than distributed systems.",
        "a friday deploy is a monday story.",
        "legacy code is just code that shipped.",
        "AI won’t replace you. someone using AI might — be that someone.",
        "there are two kinds of engineers: those who test in prod, and liars.",
      ],
      cowsayDefault: "moo. hire rckmath.",
      coffee: "brewing… done. productivity +70%.",
      crtOn: "CRT mode on — welcome back to 1987.",
      crtOff: "CRT mode off — back to the future.",
      colorSet: "phosphor set to {color}.",
      colorUsage: "usage: color <green|amber|cyan|white>",
      langSet: "language set to english.",
      langUsage: "usage: lang <en|pt>",
      sudo: "rckmath is not in the sudoers file. this incident will be reported to santa.",
      rmRf: "deleting portfolio… ██████████ 100%\njust kidding. nice try though.",
      rm: "rm: this portfolio is read-only (and precious)",
      editor:
        "entering {editor}… you are now trapped forever.\n(type :q! — kidding, this isn’t real {editor}. or is it?)",
      pwd: "/home/rckmath/portfolio",
      cd: "there’s nowhere else you need to be.",
      notFound: "‘{cmd}’ is not recognized as a command. type ‘help’.",
      matrixEnter: "entering the matrix… (any key to exit)",
      hack: [
        "initializing exploit framework… [ok]",
        "scanning 256 ports on {host}… [3 open]",
        "bypassing firewall… [ok]",
        "brute-forcing credentials… ▓▓▓▓▓▓▓▓▓▓ 100%",
        "ACCESS GRANTED.",
        "just kidding — I only touch approved staging environments. ;)",
      ],
      hackDefaultHost: "the mainframe",
      ping: [
        "PING {host} 56 data bytes",
        "64 bytes from {host}: icmp_seq=1 time=1.21 ms",
        "64 bytes from {host}: icmp_seq=2 time=0.98 ms",
        "64 bytes from {host}: icmp_seq=3 time=1.05 ms",
        "--- 3 packets, 0% loss — friendship established ---",
      ],
      snakeOver:
        "game over — score: {score}. the snake thanks you for the {snacks}.",
      snakeSnack: "snack",
      snakeSnacks: "snacks",
      snakeControls: " score: {score}   [wasd/arrows] move · [q] quit",
      neofetch: {
        title: "rckmath@portfolio",
        rows: [
          ["OS", "rckmathOS 6.1 LTS (human-compatible)"],
          ["host", "campinas, SP → scottsdale, AZ"],
          ["kernel", "full-stack v6.0 (2020-present)"],
          ["shell", "/bin/coffee"],
          ["DE", "react 19 (+ native)"],
          ["WM", "node · C#/.NET"],
          ["CPU", "1× brain @ 6.2 GHz (caffeine boost)"],
          ["memory", "42 of 16 browser tabs used"],
        ],
      },
    },
  },
};

export default en;
