import { useState, useRef, useEffect } from 'react';
import './EngineeringTerminal.css';

const INITIAL_HISTORY = [
  {
    cmd: 'uname -srm && git branch --show-current',
    output: [
      'Linux pretoria-eng-node 6.8.0-45-generic x86_64',
      '* main',
    ],
  },
  {
    cmd: 'git log -n 3 --oneline --decorate',
    output: [
      'e94a1c2 (HEAD -> main, origin/main) feat(showcase): 360° carbon Revuelto SV scroll rig',
      'b31d804 feat(findrooms): React Suspense + Node/Express + Supabase production deploy',
      '7c02f19 chore(certs): verified 23+ Meta Front-End & Back-End credentials',
    ],
  },
  {
    cmd: 'systemctl status findrooms-api --no-pager',
    output: [
      '● findrooms-api.service - FindRooms | Portmat Production API',
      '   Loaded: loaded (/etc/systemd/system/findrooms-api.service; enabled)',
      '   Active: active (running) | Stack: React + Node.js + Express + MySQL',
    ],
  },
];

const COMMAND_RESPONSES = {
  help: [
    'Available commands:',
    '  whoami      - Display engineer identity & mission',
    '  neofetch    - System & engineering stack telemetry',
    '  skills      - List core languages, frameworks & cloud tools',
    '  projects    - Inspect deployed production systems',
    '  git log     - Show recent engineering commit history',
    '  ls -la      - List portfolio modules',
    '  clear       - Clear terminal buffer',
  ],
  whoami: [
    'kgodiso_matsepe :: Future Software & Systems Engineer',
    'Location : Pretoria, Gauteng, South Africa (0002)',
    'Education: Tech Performance Center (Software Dev/Eng) | Matric Math 83%, Physics 78%',
    'Founder  : FindRooms | Portmat (https://www.findrooms.co.za)',
  ],
  neofetch: [
    '       /\\        kgodiso@pretoria-eng',
    '      /  \\       ----------------------',
    '     /\\   \\      OS      : Linux / Git Bash MINGW64',
    '    /  \\   \\     Role    : Aspiring Software Engineer',
    '   /    \\   \\    Frontend: React, TypeScript, Angular, HTML5/CSS3',
    '  /      \\   \\   Backend : Node.js, Express, Flask, Django, Spring Boot',
    ' /   ,,   \\   \\  Data    : MySQL, PostgreSQL, JSON, AWS (S3/EC2/Lambda)',
    '/_.-`  `-._\\   \\ Certs   : 23+ Meta & Industry Verified',
  ],
  skills: [
    '[LANGS]   Python | JavaScript (ES6+) | TypeScript | Java | C++',
    '[FRONT]   React.js | Angular | HTML5 | CSS3',
    '[BACK]    Node.js | Express.js | Flask API | Django | Spring Boot',
    '[DATA]    MySQL | PostgreSQL | Supabase | JSON',
    '[CLOUD]   AWS (S3, EC2, Lambda, DynamoDB) | Git | GitHub | VS Code',
  ],
  projects: [
    'drwxr-xr-x  findrooms-portmat/   [LIVE: https://www.findrooms.co.za]',
    '  └─ Full-stack accommodation marketplace across South Africa.',
    '  └─ Built with React Lazy/Suspense, Node.js, Express & MySQL/Supabase.',
  ],
  'git log': [
    'e94a1c2 (HEAD -> main) feat(showcase): 360° carbon Revuelto SV scroll rig',
    'b31d804 feat(findrooms): React Suspense + Node/Express production deploy',
    '7c02f19 chore(certs): verified 23+ Meta Front-End & Back-End credentials',
  ],
  'ls -la': [
    'total 48',
    'drwxr-xr-x  aboutMe/         # Identity & terminal profile',
    'drwxr-xr-x  showcase/        # 360° Carbon Revuelto SV rig',
    'drwxr-xr-x  webDevSkills/    # Technical architecture modules',
    'drwxr-xr-x  projects/        # FindRooms production case study',
    'drwxr-xr-x  education/       # 23+ Meta & Microsoft certificates',
  ],
};

const QUICK_COMMANDS = ['neofetch', 'whoami', 'skills', 'projects', 'git log', 'ls -la', 'clear'];

const EngineeringTerminal = () => {
  const [history, setHistory] = useState(INITIAL_HISTORY);
  const [input, setInput] = useState('');
  const bodyRef = useRef(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history]);

  const runCommand = (rawCmd) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;
    const normalized = trimmed.toLowerCase();

    if (normalized === 'clear') {
      setHistory([]);
      return;
    }

    const output = COMMAND_RESPONSES[normalized] || [
      `bash: ${trimmed}: command not found. Type "help" for available commands.`,
    ];

    setHistory((prev) => [...prev, { cmd: trimmed, output }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
    setInput('');
  };

  return (
    <section id="terminal" className="cli-section">
      <div className="cli-header">
        <span className="section-eyebrow">SYSTEM SHELL // GIT BASH &amp; LINUX</span>
        <h2 className="section-heading">Interactive Engineering Console</h2>
        <p className="section-subtitle">
          Inspect system architecture, Git commit history, and engineering credentials directly through a live Linux / Git Bash shell.
        </p>
      </div>

      <div className="cli-window">
        <div className="cli-titlebar">
          <div className="cli-dots">
            <span className="t-dot red" />
            <span className="t-dot amber" />
            <span className="t-dot green" />
          </div>
          <span className="cli-title">
            kgodiso@pretoria-dev: MINGW64 ~/PORTFOLIO1 (main)
          </span>
          <span className="cli-shell-tag">BASH 5.2</span>
        </div>

        <div className="cli-quickbar">
          <span className="quick-label">QUICK_EXEC //</span>
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="quick-cmd-btn"
              onClick={() => runCommand(cmd)}
            >
              $ {cmd}
            </button>
          ))}
        </div>

        <div className="cli-body" ref={bodyRef}>
          {history.map((entry, idx) => (
            <div key={idx} className="cli-entry">
              <div className="cli-prompt-line">
                <span className="prompt-user">kgodiso@pretoria</span>
                <span className="prompt-env"> MINGW64 </span>
                <span className="prompt-path">~/portfolio</span>
                <span className="prompt-branch"> (main)</span>
                <span className="prompt-dollar"> $ </span>
                <span className="prompt-cmd">{entry.cmd}</span>
              </div>
              <pre className="cli-output">{entry.output.join('\n')}</pre>
            </div>
          ))}

          <form onSubmit={handleSubmit} className="cli-input-form">
            <span className="prompt-user">kgodiso@pretoria</span>
            <span className="prompt-env"> MINGW64 </span>
            <span className="prompt-path">~/portfolio</span>
            <span className="prompt-branch"> (main)</span>
            <span className="prompt-dollar"> $ </span>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder='Type "help" or click a command above...'
              className="cli-input"
              aria-label="Engineering terminal command input"
              spellCheck={false}
              autoComplete="off"
            />
          </form>
        </div>
      </div>
    </section>
  );
};

export default EngineeringTerminal;
