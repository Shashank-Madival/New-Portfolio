
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import emailjs from '@emailjs/browser';
import {
  Github, Linkedin, Mail, ArrowUpRight, Terminal, Menu, X,
  Network, Code2, BrainCircuit, ExternalLink, Copy, ChevronRight
} from 'lucide-react';
import './style.css';

const EMAILJS_SERVICE_ID = 'service_oage0st';
const EMAILJS_TEMPLATE_ID = 'template_x5ocil5';
const EMAILJS_PUBLIC_KEY = 'EbPbzMCQFaUJW9UE_';

const projects = [
  {
    id: '01',
    name: 'SupportIQ',
    category: 'FULL-STACK · AI',
    status: 'In progress',
    statusType: 'progress',
    desc: 'A customer-support and ticket-management platform with role-based workflows for customers, agents and administrators.',
    stack: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'LLM'],
    points: [
      'Customer, agent and admin roles',
      'Ticket creation, assignment and status workflows',
      'JWT-based authentication and protected user routes',
      'Admin and agent dashboard foundations'
    ],
    note: 'LLM-powered support capabilities are part of the planned direction.'
  },
  {
    id: '02',
    name: 'CyberShield',
    category: 'CYBERSECURITY · AI',
    status: 'In progress',
    statusType: 'progress',
    desc: 'A team-built web security suite exploring firewall protection, anomaly detection and threat intelligence.',
    stack: ['Python', 'WAF', 'AI/ML', 'Hugging Face'],
    points: [
      'Web Application Firewall module',
      'Anomaly-detection direction',
      'Vulnerability scanning and reporting planned',
      'Threat-intelligence collection planned'
    ],
    note: 'Team project · 4 members. Completed and planned modules are distinguished above.'
  },
  {
    id: '03',
    name: 'Network Traffic Analyser',
    category: 'NETWORKING · ANALYTICS',
    status: 'Prototype',
    statusType: 'prototype',
    desc: 'A network-traffic analysis application for inspecting packet captures and visualising protocol-level activity.',
    stack: ['React', 'Flask', 'PyShark', 'PCAPNG', 'Pandas', 'Plotly'],
    points: [
      'PCAPNG file upload and analysis workflow',
      'Protocol identification and visual summaries',
      'Traffic statistics and charts',
      'Unusual activity and error exploration'
    ],
    note: 'Team project · 2 members. Prototype label reflects the development work discussed.'
  },
  {
    id: '04',
    name: 'FinSight Banking Application',
    category: 'FINTECH · WEB',
    status: 'Status to confirm',
    statusType: 'unknown',
    desc: 'A banking and financial-management application concept focused on account data, transactions and payment workflows.',
    stack: ['React', 'Tailwind CSS', 'Appwrite', 'Plaid', 'Dwolla', 'Sentry'],
    points: [
      'Banking dashboard concept',
      'Financial account integration',
      'Transaction-management workflow',
      'Payment integration exploration'
    ],
    note: 'Previously discussed project. Completion and current repository status have not been confirmed.'
  },
  {
    id: '05',
    name: 'SECON Library Management System',
    category: 'FULL-STACK · .NET',
    status: 'Internship project',
    statusType: 'experience',
    desc: 'A role-based library-management application covering inventory, circulation and administrative workflows.',
    stack: ['.NET 8', 'ASP.NET Core', 'EF Core', 'PostgreSQL'],
    points: [
      'Super Admin, Librarian and Employee roles',
      'Book inventory management',
      'Issue and return workflows',
      'Reports, custody and e-learning modules'
    ],
    note: 'Internship/team project. Your role was Team Lead; confirm the exact ownership of each module before publishing.'
  }
];

const skills = [
  ['NETWORKING', ['TCP/IP', 'OSI Model', 'IPv4', 'Subnetting', 'DNS', 'DHCP', 'LAN / WAN', 'Routing & Switching', 'Wireshark']],
  ['FULL-STACK', ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Python', 'FastAPI', 'Flask', 'REST APIs']],
  ['DATABASE & TOOLS', ['PostgreSQL', 'SQL', 'Git', 'GitHub', 'Linux']],
  ['AI & SECURITY', ['AI / ML fundamentals', 'LLM concepts', 'WAF', 'Anomaly Detection', 'Hugging Face']]
];

function App() {
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState('ALL');
  const [copied, setCopied] = useState(false);
  const [sending, setSending] = useState(false);
  const [contactStatus, setContactStatus] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);

  const visible = projects.filter(
    p =>
      filter === 'ALL' ||
      (filter === 'NETWORKING' && p.category.includes('NETWORKING')) ||
      (filter === 'FULL-STACK' && p.category.includes('FULL-STACK')) ||
      (filter === 'SECURITY' && p.category.includes('CYBERSECURITY'))
  );

  const sendContactMessage = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;

    if (sending) return;

    const templateParams = {
      name: form.elements.name.value.trim(),
      email: form.elements.email.value.trim(),
      message: form.elements.message.value.trim()
    };

    if (!templateParams.name || !templateParams.email || !templateParams.message) {
      setContactSuccess(false);
      setContactStatus('Please complete all fields.');
      return;
    }

    setSending(true);
    setContactStatus('');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setContactSuccess(true);
      setContactStatus('Message sent successfully! Thank you for contacting me. I will get back to you soon.');
      form.reset();

    } catch (error) {
      console.error('EmailJS sending error:', error);
      setContactSuccess(false);
      setContactStatus(
        'Sorry, your message could not be sent. Please email me directly at shashanksatishm@gmail.com.'
      );
    } finally {
      setSending(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText('shashanksatishm@gmail.com');
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      window.location.href = 'mailto:shashanksatishm@gmail.com';
    }
  };

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-mark">S<span>.</span></span>
          <span>shashank<span className="muted">.dev</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenu(!menu)}
          aria-label="Toggle navigation"
        >
          {menu ? <X /> : <Menu />}
        </button>

        <nav className={menu ? 'nav open' : 'nav'}>
          {[
            ['About', '#about'],
            ['Projects', '#projects'],
            ['Skills', '#skills'],
            ['Experience', '#experience'],
            ['Resume', '#resume'],
            ['Contact', '#contact']
          ].map(([t, h]) => (
            <a key={t} href={h} onClick={() => setMenu(false)}>{t}</a>
          ))}
          <a className="nav-cta" href="mailto:shashanksatishm@gmail.com">
            Let's talk <ArrowUpRight size={14} />
          </a>
        </nav>
      </header>

      <main id="home">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              AVAILABLE FOR OPPORTUNITIES
              <span className="eyebrow-line" />
            </div>

            <p className="prompt">
              <span>shashank@portfolio</span>:~$ whoami
            </p>

            <h1>
              Building across<br />
              <em>networks</em> & the web<span className="cursor">_</span>
            </h1>

            <p className="hero-lead">
              I'm <strong>Shashank Madival</strong> — a networking enthusiast and full-stack developer who enjoys building practical software, exploring infrastructure, and solving technical problems.
            </p>

            <div className="hero-actions">
              <a className="button primary" href="#projects">
                Explore my work <ArrowUpRight size={16} />
              </a>
              <a className="button secondary" href="mailto:shashanksatishm@gmail.com">
                <Mail size={16} /> Get in touch
              </a>
            </div>

            <div className="social-row">
              <a href="https://github.com/Shashank-Madival" target="_blank" rel="noreferrer">
                <Github size={16} /> GitHub
              </a>
              <a href="https://www.linkedin.com/in/shashank-madival-6789b5257/" target="_blank" rel="noreferrer">
                <Linkedin size={16} /> LinkedIn
              </a>
              <span className="location">⌖ Bengaluru, India</span>
            </div>
          </div>

          <div className="terminal-card" aria-label="Terminal profile summary">
            <div className="terminal-head">
              <div className="window-dots"><i /><i /><i /></div>
              <span>shashank — zsh — 80×24</span>
              <Terminal size={14} />
            </div>

            <div className="terminal-body">
              <div className="term-line">
                <b>➜</b> <span className="path">~</span> cat profile.json
              </div>
              <pre>{`{
  "name": "Shashank Madival",
  "focus": [
    "Networking",
    "Full-Stack Development"
  ],
  "education": "B.E. AI & ML",
  "location": "Bengaluru, IN",
  "mindset": "Always learning"
}`}</pre>
              <div className="term-line output">
                <span className="success">✓</span> profile loaded successfully
              </div>
              <div className="term-line">
                <b>➜</b> <span className="path">~</span> <span className="blink-block" />
              </div>
            </div>

            <div className="terminal-foot">
              <span><i /> SYSTEM ONLINE</span>
              <span>UTF-8 · LF</span>
            </div>
          </div>

          <div className="scroll-hint">
            <span /> SCROLL TO EXPLORE
          </div>
        </section>

        <section id="about" className="section-wrap section-block">
          <div className="section-label"><span>01 / ABOUT</span><i /></div>

          <div className="about-grid">
            <div>
              <h2>Curious by nature.<br /><em>Technical by choice.</em></h2>
            </div>

            <div className="about-text">
              <p>
                I'm an AI & ML engineering graduate from <strong>RNS Institute of Technology, Bengaluru</strong>. My interests sit at the intersection of computer networking and software development.
              </p>
              <p>
                I enjoy understanding how systems communicate, how applications are built end-to-end, and how thoughtful engineering can turn an idea into a useful product. I'm currently strengthening my skills through hands-on projects and continuous learning.
              </p>
              <div className="quick-facts">
                <div><span>01</span> Networking foundations</div>
                <div><span>02</span> Full-stack application development</div>
                <div><span>03</span> AI, security & experimentation</div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="section-wrap section-block">
          <div className="section-label"><span>02 / SELECTED WORK</span><i /></div>

          <div className="section-heading">
            <div>
              <h2>Projects<span className="accent">.</span></h2>
              <p className="muted">A selection of things I've built, explored, and worked on.</p>
            </div>
            <span className="count">05 PROJECTS</span>
          </div>

          <div className="filters">
            {['ALL', 'NETWORKING', 'FULL-STACK', 'SECURITY'].map(f => (
              <button
                key={f}
                className={filter === f ? 'active' : ''}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="project-grid">
            {visible.map(p => (
              <article className="project-card" key={p.id}>
                <div className="project-top">
                  <span className="project-id">/{p.id}</span>
                  <span className={'status ' + p.statusType}>
                    <i />{p.status}
                  </span>
                </div>
                <div className="project-category">{p.category}</div>
                <h3>{p.name}</h3>
                <p className="project-desc">{p.desc}</p>
                <ul>{p.points.map(x => <li key={x}>{x}</li>)}</ul>
                <div className="tags">
                  {p.stack.map(s => <span key={s}>{s}</span>)}
                </div>
                <p className="project-note">{p.note}</p>
              </article>
            ))}
          </div>

          <p className="section-footnote">
            Project descriptions reflect the information currently confirmed. Add repository links, screenshots, live demos and measured outcomes as they become available.
          </p>
        </section>

        <section id="skills" className="section-wrap section-block">
          <div className="section-label"><span>03 / TOOLKIT</span><i /></div>

          <div className="section-heading">
            <div>
              <h2>Technical skills<span className="accent">.</span></h2>
              <p className="muted">The tools and concepts I work with and continue to develop.</p>
            </div>
          </div>

          <div className="skills-grid">
            {skills.map(([title, items], i) => (
              <div className="skill-panel" key={title}>
                <div className="skill-head">
                  <span>0{i + 1}</span>
                  <h3>{title}</h3>
                </div>
                <div className="skill-tags">
                  {items.map(x => <span key={x}>{x}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="section-wrap section-block">
          <div className="section-label"><span>04 / EXPERIENCE</span><i /></div>
          <h2>Where I've learned<span className="accent">.</span></h2>

          <div className="timeline">
            <article className="timeline-item">
              <div className="timeline-date">SOFTWARE DEVELOPMENT INTERNSHIP</div>
              <div>
                <h3>SECON Pvt. Ltd.</h3>
                <p className="muted">Software Intern · Library Management System</p>
                <p>
                  Contributed to a role-based library-management application using .NET 8, ASP.NET Core, Entity Framework Core and PostgreSQL. Worked in a team environment and took on a Team Lead role.
                </p>
                <div className="tags">
                  <span>.NET 8</span><span>ASP.NET Core</span><span>PostgreSQL</span><span>EF Core</span>
                </div>
              </div>
            </article>

            <article className="timeline-item">
              <div className="timeline-date">FRONTEND INTERNSHIP</div>
              <div>
                <h3>OctaNet Pvt. Ltd.</h3>
                <p className="muted">Frontend Developer Intern</p>
                <p>
                  Worked on responsive user-interface development and frontend implementation using core web technologies.
                </p>
                <div className="tags">
                  <span>HTML</span><span>CSS</span><span>JavaScript</span><span>Bootstrap</span>
                </div>
              </div>
            </article>
          </div>

          <div className="education">
            <div className="edu-icon"><Code2 /></div>
            <div>
              <span className="project-category">EDUCATION</span>
              <h3>B.E. — Artificial Intelligence & Machine Learning</h3>
              <p className="muted">RNS Institute of Technology · Bengaluru</p>
            </div>
          </div>
        </section>

        <section id="resume" className="section-wrap section-block">
          <div className="section-label"><span>05 / RESUME</span><i /></div>

          <div className="resume-card">
            <div>
              <span className="project-category">PDF · SOFTWARE DEVELOPMENT</span>
              <h2>My resume<span className="accent">.</span></h2>
              <p className="muted">
                View or download my resume to learn more about my education, experience, technical skills and projects.
              </p>
            </div>

            <div className="resume-actions">
              <a className="button primary" href="/resumes/Shashank_Madival_Software_Developer_Resume.pdf" target="_blank" rel="noreferrer">
                <ExternalLink size={15} /> View resume
              </a>
              <a className="button secondary" href="/resumes/Shashank_Madival_Software_Developer_Resume.pdf" download>
                <ArrowUpRight size={15} /> Download PDF
              </a>
            </div>
          </div>

          <p className="section-footnote">
            Two uploaded resume files were checked and are byte-for-byte identical, so this section provides one clear resume download rather than presenting duplicate copies as different versions.
          </p>
        </section>

        <section id="contact" className="section-wrap section-block contact-section">
          <div className="section-label"><span>06 / CONTACT</span><i /></div>

          <div className="contact-card">
            <div>
              <p className="prompt">shashank@portfolio:~$ ./connect.sh</p>
              <h2>Have a project<br />or opportunity<span className="accent">?</span></h2>
              <p className="muted">
                I'm open to connecting with developers, engineering teams and recruiters.
              </p>
            </div>

            <div className="contact-actions">
              <form className="contact-form" onSubmit={sendContactMessage}>
                <label htmlFor="visitor-name">Your name</label>
                <input
                  id="visitor-name"
                  name="name"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                />

                <label htmlFor="visitor-email">Your email</label>
                <input
                  id="visitor-email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  maxLength={254}
                />

                <label htmlFor="visitor-message">Message</label>
                <textarea
                  id="visitor-message"
                  name="message"
                  rows="4"
                  placeholder="Tell me about the opportunity or project..."
                  required
                  maxLength={5000}
                />

                <button className="button primary" type="submit" disabled={sending}>
                  {sending ? 'Sending...' : 'Send message'}
                  <ArrowUpRight size={15} />
                </button>

                {contactStatus && (
                  <p
                    className={contactSuccess ? 'contact-success' : 'contact-error'}
                    role="status"
                    aria-live="polite"
                  >
                    {contactStatus}
                  </p>
                )}
              </form>

              <button className="button secondary" onClick={copyEmail}>
                <Copy size={15} />{copied ? 'Copied!' : 'Copy email'}
              </button>

              <a className="text-link" href="mailto:shashanksatishm@gmail.com">
                <Mail size={16} /> shashanksatishm@gmail.com
              </a>

              <a className="text-link" href="https://github.com/Shashank-Madival" target="_blank" rel="noreferrer">
                <Github size={16} /> github.com/Shashank-Madival <ExternalLink size={13} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#home">
          <span className="brand-mark">S<span>.</span></span>
          <span>shashank<span className="muted">.dev</span></span>
        </a>
        <span>Designed & built with curiosity.</span>
        <a href="#home">BACK TO TOP ↑</a>
        <span>© {new Date().getFullYear()} SHASHANK MADIVAL</span>
      </footer>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
