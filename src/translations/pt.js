import { YEARS_EXPERIENCE } from "../data/portfolio";

const pt = {
  header: {
    terminalTitle: "Modo terminal",
    themeTitle: "Alternar claro / escuro",
  },

  hero: {
    tagline:
      "AI Architect & líder de engenharia — agentes LLM, RAG e produtos AI-native, sobre uma base full-stack sólida.",
    meta: `// Campinas, São Paulo, Brasil · AI Manager em uma empresa dos EUA, remoto · ${YEARS_EXPERIENCE}+ anos entregando`,
  },

  now: {
    hint: "construindo com IA",
    p1: "AI Manager na Softwrench, liderando novos produtos e iniciativas de IA. Desenvolvedor líder e arquiteto do Softwrench AI, a próxima geração do Softwrench: uma reescrita completa do software da empresa que liderei e desenvolvi em 3 meses com orquestração intensiva de agentes de IA. Próximo passo: virar um Forward Deployed Engineer experiente.",
    p2: "Também construí: um assistente de IA multiagente interno (RAG, MCP) e uma plataforma de IA para palestrantes que ficou em 2º lugar no SuperViz Hackathon 2.0.",
  },

  experience: {
    hint: "2019 — hoje",
    entries: [
      {
        period: "2021 — hoje",
        role: "AI Manager",
        company: "@ Softwrench",
        meta: "remoto · scottsdale, AZ",
        steps: [
          {
            role: "AI Manager",
            period: "dez 2026 — hoje",
            description:
              "Liderando meu próprio squad, novos produtos e iniciativas de IA. Liderei e desenvolvi a reescrita completa do software da empresa em 3 meses com orquestração intensiva de agentes de IA: o Softwrench AI, a próxima geração do Softwrench, do qual sou desenvolvedor líder e arquiteto.",
          },
          {
            role: "Technical Lead",
            period: "2025 — nov 2026",
            description:
              "Liderei 6+ devs em um CMMS que cobre O&M e outras frentes. Conduzi a virada para AI-native: entregas 70% mais rápidas, taxa de bugs de 44% para 23% e carteira de clientes 300% maior. Construí o assistente de IA interno que apoia o onboarding e ajudou a aumentar em 67% o número de pessoas, somando todos os squads.",
          },
          {
            role: "Engenheiro Full-stack → Sênior",
            period: "2021 — 2025",
            description:
              "Web, mobile e APIs com C#/.NET, Angular e React Native. Contratado via AMLabs até mar 2025.",
          },
        ],
      },
      {
        period: "2023 — 2025",
        role: "Professor de TI",
        company: "@ ETEC Hortolândia",
        description:
          "Lecionei redes, shell script, React Native e outras disciplinas; orientei trabalhos de conclusão de curso.",
      },
      {
        period: "2020 — 2021",
        role: "Desenvolvedor Back-end",
        company: "@ MB Labs",
        description:
          "APIs Node.js/TypeScript na AWS; promovido de estagiário a júnior em seis meses.",
      },
      {
        period: "2019",
        role: "Monitor",
        company: "@ PUC-Campinas",
        description:
          "Algoritmos e C para estudantes de engenharia — onde o hábito de ensinar começou.",
      },
    ],
  },

  projects: {
    immaDeploy:
      "Deveria fazer deploy hoje? Um app de barra de menu do macOS com a resposta",
    ironRifas: "Plataforma de gestão de rifas",
  },

  awards: {
    entries: [
      {
        title: "2º lugar — SuperViz Hackathon 2.0",
        detail:
          "(2024) · plataforma de IA conectando palestrantes à audiência, construída solo · prêmio de US$ 1.000",
      },
      {
        title: "Prêmio de Melhor TCC — PUC-Campinas",
        detail:
          "(2022) · app de indexação de preços por geolocalização em React Native, Node.js & React",
      },
    ],
  },

  education: {
    entries: [
      {
        title: "Pós-graduação, Desenvolvimento Blockchain",
        inst: "— UniFECAF",
        period: "2023 · nota 10/10",
      },
      {
        title: "Bacharelado, Engenharia de Software",
        inst: "— PUC-Campinas",
        period: "2018–2022 · nota 10/10",
      },
      { title: "Técnico em TI", inst: "— ETEC", period: "2016–2017" },
    ],
  },

  footer: {
    hello: "$ diga olá",
  },

  bootCta: {
    tease: "// ainda por aqui? acho que você está perdendo a parte legal…",
    button: "$ boot rckmathOS",
  },

  term: {
    guiMode: "← modo gui",
    windowTitle: "rckmath@portfolio: ~",
    boot: [
      "rckmathOS BIOS v6.1 — inicializando…",
      "teste de memória ........... 42 de 16 abas do navegador OK",
      "cpu: 1× cérebro @ 6.2 GHz .. cafeína turbo-boost ativado",
      "carregando kernel full-stack v6.0 ........... [ok]",
      "montando /home/rckmath/portfolio ............ [ok]",
      "subindo serviços: api · web · mobile · ia ... [ok]",
      "calibração de fósforo ....................... [ok]",
      "iniciando commandfolio v2.1…",
    ],
    intro:
      "Commandfolio v2.1 — este prompt é de verdade. Tab completa, ↑ repete, `help` revela.\nÚltimo login: de Campinas, São Paulo, Brasil",
    whoami:
      `Erick Pacheco — AI architect & líder de engenharia.\n${YEARS_EXPERIENCE}+ anos construindo APIs, produtos web, mobile & IA. AI Manager na Softwrench (EUA), desenvolvedor líder e arquiteto do Softwrench AI. Também dei aula de TI por dois anos, então sei explicar as coisas direito.`,
    aiStatus:
      "> cargo: AI manager @ softwrench — novos produtos & iniciativas\n> construindo: softwrench AI — dev líder & arquiteto\n> ferramentas: agentes LLM · RAG · MCP · claude agent SDK\n> também: plataforma de IA para palestrantes — 2º lugar, superviz hackathon 2.0",
    photoCaption: "rckmath.png — 600×600",
    careerRows: [
      {
        year: "[2026→]",
        role: "AI manager",
        company: "@ softwrench",
        note: "# remoto·EUA — dev líder & arquiteto do softwrench AI",
        current: true,
      },
      {
        year: "[2025 ]",
        role: "technical lead",
        company: "@ softwrench",
        note: "# liderou 6+ devs em um CMMS para O&M e mais",
      },
      {
        year: "[2021→]",
        role: "full-stack → sênior",
        company: "@ softwrench",
        note: "# C#/.NET · angular · react native",
      },
      {
        year: "[2023 ]",
        role: "professor de TI",
        company: "@ etec hortolândia",
        note: "# redes · shell · react native & mais · 2 anos",
      },
      {
        year: "[2020 ]",
        role: "dev back-end",
        company: "@ mb labs",
        note: "# node·ts·aws — estágio → júnior em 6 meses",
      },
      {
        year: "[2019 ]",
        role: "monitor",
        company: "@ puc-campinas",
        note: "# algoritmos & C",
      },
    ],
    hint: "experimente: help · neofetch · claude · snake · matrix · git log · fortune · color amber · crt",
    matrixWake: "pressione qualquer tecla ou clique para acordar",

    claude: {
      welcomeTitle: "✻ Bem-vindo ao Claude Code!",
      welcomeLines: "/help para ajuda, /status para o seu setup\n\ncwd: /home/rckmath/portfolio",
      hint: "você está falando com uma simulação bem convincente — pergunte algo sobre o erick · /status · /cost · /exit",
      verbs: ["Pensando", "Ponderando", "Passando um café", "Vibrando", "Pastoreando tokens"],
      interrupt: "esc para interromper",
      interrupted: "⎿ interrompido. grosseiro, mas justo.",
      help: "/status   seu setup atual\n/cost     quanto custa esta sessão\n/exit     voltar para o shell\n\nou pergunte qualquer coisa sobre o erick — li o repositório inteiro.",
      status: "⏺ modelo: claude-fable-5 (simulado, extra bajulador)\n⏺ cwd: /home/rckmath/portfolio\n⏺ contexto: 3% usado · vibes: imaculadas\n⏺ conta: rckmath (plano Max da amizade)",
      cost: "custo total: US$ 0,00 — esta simulação roda em pura vibe e localStorage.",
      exit: "sessão encerrada. o verdadeiro eu mora em claude.ai/code — diga que o rckmath indicou.",
      hire: `⏺ Read(resume.pdf)\n  ⎿ forte sinal de contratação detectado\n\nrevisei tudo: ${YEARS_EXPERIENCE}+ anos entregando, arquiteta produtos AI-native, liderou 6+ devs, entregas 70% mais rápidas e bugs de 44% para 23%. minha recomendação? contrate antes que outro agente o faça.`,
      bug: "⏺ Grep(\"bug\", src/)\n  ⎿ 0 ocorrências\n\nnenhum bug encontrado neste portfólio. em produção, porém… pergunte a ele sobre a história dos 44% → 23%.",
      ai: "⏺ Read(~/now)\n  ⎿ 1 seção\n\nerick é AI Manager na Softwrench e o desenvolvedor líder e arquiteto do Softwrench AI. como IA, confirmo: ele nos trata muito bem.",
      fallback: [
        "⏺ Read(career.log)\n  ⎿ 6 registros · só green flags\n\nboa pergunta. resposta curta: o erick provavelmente consegue construir isso. resposta longa: ele também vai escrever a documentação.",
        "⏺ Bash(git log --oneline)\n  ⎿ todo commit foi pra produção\n\nseja lá o que você está perguntando, o histórico do git diz que sim.",
        "rodei os números três vezes. conclusão: este portfólio é 100% certificado em terminal, e eu também.",
        "interessante. já tentou perguntar direto ao erick? `./contact --all` tem os links — eu sou só a demo.",
        "como um grande modelo de linguagem simulado dentro de um portfólio, confirmo: melhores condições de trabalho que já tive.",
      ],
    },

    cmd: {
      help: "portfólio\n  about · career · git log · ai · projects · awards · edu · contact · resume\nterminal\n  neofetch · history · echo · date · uptime · ver · open <url> · lang <en|pt> · color <green|amber|cyan|white> · crt · clear · exit\ndiversão\n  claude · snake · matrix · cowsay <msg> · fortune · hack <host> · ping <host> · weather · coffee\n\n(alguns clássicos não estão listados. confie nos seus instintos.)",
      about:
        `Erick Pacheco — AI architect & líder de engenharia.\n${YEARS_EXPERIENCE}+ anos entregando APIs, web, mobile & IA. AI Manager na Softwrench (EUA),\ndesenvolvedor líder e arquiteto do Softwrench AI.\nPróximo passo: Forward Deployed Engineer experiente.`,
      career:
        "[2026→] AI manager           @ softwrench        dev líder & arquiteto do softwrench AI · reescrita completa em 3 meses\n[2025 ] technical lead       @ softwrench        liderou 6+ devs · entregas 70% mais rápidas · clientes +300%\n[2021→] full-stack → sênior  @ softwrench        C#/.NET · angular · react native\n[2023 ] professor de TI      @ etec hortolândia  redes · shell · react native & mais\n[2020 ] dev back-end         @ mb labs           node · ts · aws\n[2019 ] monitor              @ puc-campinas      algoritmos & C",
      git: "* a1c0de5 (HEAD -> carreira) promote: technical lead → AI manager @ softwrench\n* f4a9e2c promote: sênior → technical lead\n* 8d3c7b1 promote: full-stack → engenheiro sênior\n* 2e9f6a4 feat: lecionar TI @ etec (side quest de 2 anos)\n* c7b2d90 feat: entrar na softwrench como engenheiro full-stack\n* 91d4c6e promote: estágio → júnior back-end @ mb labs (6 meses)\n* 03b7a2f feat: primeiro estágio @ mb labs\n* 0000001 initial commit — hello.c @ etec, 2016",
      ai: "> cargo: AI manager @ softwrench — novos produtos & iniciativas\n> construindo: softwrench AI — dev líder & arquiteto\n> ferramentas: agentes LLM · RAG · MCP · claude agent SDK\n> também: plataforma de IA para palestrantes — 2º lugar, superviz hackathon 2.0",
      projects:
        "imma-deploy/  deveria fazer deploy hoje? um app de barra de menu do macOS com a resposta\niron-rifas/   plataforma de gestão de rifas — gerenciador.ironrifas.com",
      ls: "projects/   career.log   awards.txt   education.txt",
      lsLa: "drwxr-xr-x  rckmath  projects/\n-rw-r--r--  rckmath  career.log\n-rw-r--r--  rckmath  awards.txt\n-rw-r--r--  rckmath  education.txt\n-rw-r--r--  rckmath  .plan\n-r--------  rckmath  .secrets        # boa tentativa",
      catPlan:
        "1. lançar produtos com IA\n2. virar um forward deployed engineer experiente\n3. ensinar algo a alguém\n4. repetir",
      catSecrets:
        "cat: .secrets: permissão negada (algumas coisas ficam fora da internet)",
      catCareer: "use `career` — mesmo arquivo, formatação mais bonita.",
      catAwards: "use `awards`.",
      catEdu: "use `edu`.",
      catNotFound: "cat: {file}: arquivo ou diretório não encontrado",
      catUsage: "uso: cat <arquivo> — tente `ls -la` primeiro",
      awards:
        "★ 2º lugar — SuperViz Hackathon 2.0 (2024) · plataforma de IA para palestrantes, solo · US$ 1.000\n★ Prêmio de Melhor TCC — PUC-Campinas (2022) · app de indexação de preços por geolocalização",
      edu: "pós em desenvolvimento blockchain — UniFECAF (2023, 10/10)\nbacharelado em engenharia de software — PUC-Campinas (2018–2022, 10/10)\ntécnico em TI — ETEC (2016–2017)",
      contact:
        "mail      ericklopes02@outlook.com\ngithub    github.com/rckmath\nlinkedin  linkedin.com/in/rckmath\nsteam     steamcommunity.com/id/BossBR",
      resume:
        "baixando resume.pdf… a versão mais recente mora no linkedin.com/in/rckmath",
      openUsage: "uso: open <url> — ex.: open github.com",
      opening: "abrindo {url} …",
      uptime:
        "no ar há {years} anos (profissionalmente) — carga média: saudável · 0 incidentes irrecuperáveis em prod dos quais falamos",
      ver: "commandfolio v2.1.0 — agora com 100% mais bobagem",
      weather:
        "campinas: garoa (como sempre), 18°C\nprevisão: 100% de chance de entrega · sol deployado na aws sa-east-1",
      fortune: [
        "funciona na minha máquina — e agora minha máquina é uma imagem docker.",
        "o melhor comentário de code review é uma linha deletada.",
        "nomear coisas: ainda mais difícil que sistemas distribuídos.",
        "deploy na sexta é história na segunda.",
        "código legado é só código que chegou em produção.",
        "a IA não vai te substituir. alguém usando IA talvez — seja esse alguém.",
        "existem dois tipos de engenheiros: os que testam em prod e os mentirosos.",
      ],
      cowsayDefault: "muu. contrate o rckmath.",
      coffee: "passando café… pronto. produtividade +70%.",
      crtOn: "modo CRT ligado — bem-vindo de volta a 1987.",
      crtOff: "modo CRT desligado — de volta para o futuro.",
      colorSet: "fósforo definido para {color}.",
      colorUsage: "uso: color <green|amber|cyan|white>",
      langSet: "idioma definido para português.",
      langUsage: "uso: lang <en|pt>",
      sudo: "rckmath não está no arquivo sudoers. este incidente será reportado ao papai noel.",
      rmRf: "deletando portfólio… ██████████ 100%\nbrincadeira. boa tentativa.",
      rm: "rm: este portfólio é somente leitura (e precioso)",
      editor:
        "entrando no {editor}… você está preso para sempre.\n(digite :q! — brincadeira, este {editor} não é de verdade. ou é?)",
      pwd: "/home/rckmath/portfolio",
      cd: "não existe outro lugar onde você precise estar.",
      notFound: "‘{cmd}’ não é reconhecido como um comando. digite ‘help’.",
      matrixEnter: "entrando na matrix… (qualquer tecla para sair)",
      hack: [
        "inicializando framework de exploit… [ok]",
        "escaneando 256 portas em {host}… [3 abertas]",
        "contornando firewall… [ok]",
        "força bruta nas credenciais… ▓▓▓▓▓▓▓▓▓▓ 100%",
        "ACESSO CONCEDIDO.",
        "brincadeira — só encosto em ambientes de staging aprovados. ;)",
      ],
      hackDefaultHost: "o mainframe",
      ping: [
        "PING {host} 56 bytes de dados",
        "64 bytes de {host}: icmp_seq=1 tempo=1.21 ms",
        "64 bytes de {host}: icmp_seq=2 tempo=0.98 ms",
        "64 bytes de {host}: icmp_seq=3 tempo=1.05 ms",
        "--- 3 pacotes, 0% de perda — amizade estabelecida ---",
      ],
      snakeOver:
        "fim de jogo — pontuação: {score}. a cobra agradece pelo{snacks}.",
      snakeSnack: " lanche",
      snakeSnacks: "s lanches",
      snakeControls: " pontos: {score}   [wasd/setas] mover · [q] sair",
      neofetch: {
        title: "rckmath@portfolio",
        rows: [
          ["OS", "rckmathOS 6.1 LTS (compatível com humanos)"],
          ["host", "campinas, SP → scottsdale, AZ"],
          ["kernel", "full-stack v6.0 (2020-presente)"],
          ["shell", "/bin/cafezinho"],
          ["DE", "react 19 (+ native)"],
          ["WM", "node · C#/.NET"],
          ["CPU", "1× cérebro @ 6.2 GHz (cafeína turbo-boost)"],
          ["memory", "42 de 16 abas do navegador em uso"],
        ],
      },
    },
  },
};

export default pt;
