import { useState, useEffect, useRef } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;700;800&family=JetBrains+Mono:wght@400;500&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #060a14;
    --bg2: #0c1220;
    --bg3: #111827;
    --surface: #141e30;
    --surface2: #1a2540;
    --border: rgba(99,179,237,0.15);
    --cyan: #63b3ed;
    --cyan2: #90cdf4;
    --gold: #f6ad55;
    --green: #68d391;
    --red: #fc8181;
    --purple: #b794f4;
    --text: #e2e8f0;
    --text2: #94a3b8;
    --text3: #64748b;
    --glow: 0 0 20px rgba(99,179,237,0.3);
    --glow-gold: 0 0 20px rgba(246,173,85,0.3);
  }

  body { background: var(--bg); color: var(--text); font-family: 'Space Grotesk', sans-serif; }

  .app { display: flex; height: 100vh; overflow: hidden; }

  /* SIDEBAR */
  .sidebar {
    width: 240px; flex-shrink: 0; background: var(--bg2);
    border-right: 1px solid var(--border);
    display: flex; flex-direction: column;
    position: relative; z-index: 10;
  }
  .sidebar::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
  }
  .logo {
    padding: 24px 20px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 12px;
  }
  .logo-icon {
    width: 36px; height: 36px; background: linear-gradient(135deg, var(--cyan), var(--purple));
    border-radius: 10px; display: flex; align-items: center; justify-content: center;
    font-size: 18px; box-shadow: var(--glow);
  }
  .logo-text { font-family: 'Syne', sans-serif; font-weight: 800; font-size: 16px; }
  .logo-sub { font-size: 10px; color: var(--text3); letter-spacing: 2px; text-transform: uppercase; margin-top: 1px; }

  .nav { padding: 16px 12px; flex: 1; }
  .nav-section { margin-bottom: 24px; }
  .nav-label { font-size: 9px; letter-spacing: 2px; text-transform: uppercase; color: var(--text3); padding: 0 8px; margin-bottom: 8px; }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 10px 12px;
    border-radius: 10px; cursor: pointer; transition: all 0.2s;
    font-size: 14px; color: var(--text2); margin-bottom: 2px; position: relative;
  }
  .nav-item:hover { background: var(--surface); color: var(--text); }
  .nav-item.active {
    background: linear-gradient(135deg, rgba(99,179,237,0.15), rgba(183,148,244,0.1));
    color: var(--cyan); border: 1px solid rgba(99,179,237,0.2);
  }
  .nav-item.active::before {
    content: ''; position: absolute; left: 0; top: 50%; transform: translateY(-50%);
    width: 3px; height: 60%; background: var(--cyan); border-radius: 0 2px 2px 0;
    box-shadow: var(--glow);
  }
  .nav-badge {
    margin-left: auto; background: var(--gold); color: var(--bg);
    font-size: 10px; font-weight: 700; padding: 2px 6px; border-radius: 10px;
  }
  .nav-badge.red { background: var(--red); }

  .user-card {
    margin: 12px; padding: 14px; background: var(--surface);
    border-radius: 12px; border: 1px solid var(--border);
    display: flex; align-items: center; gap: 10px;
  }
  .avatar {
    width: 36px; height: 36px; border-radius: 50%;
    background: linear-gradient(135deg, var(--gold), var(--purple));
    display: flex; align-items: center; justify-content: center;
    font-weight: 700; font-size: 14px; color: var(--bg); flex-shrink: 0;
  }
  .user-name { font-size: 13px; font-weight: 600; }
  .user-role { font-size: 10px; color: var(--text3); }
  .user-status { margin-left: auto; width: 8px; height: 8px; border-radius: 50%; background: var(--green); box-shadow: 0 0 6px var(--green); }

  /* MAIN */
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .topbar {
    height: 60px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; padding: 0 24px; gap: 16px;
    background: var(--bg);
  }
  .topbar-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 18px; flex: 1; }
  .search-bar {
    display: flex; align-items: center; gap: 8px;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 10px; padding: 8px 14px; width: 280px;
  }
  .search-bar input {
    background: none; border: none; outline: none; color: var(--text);
    font-family: 'Space Grotesk', sans-serif; font-size: 13px; width: 100%;
  }
  .search-bar input::placeholder { color: var(--text3); }
  .icon-btn {
    width: 36px; height: 36px; border-radius: 8px; background: var(--surface);
    border: 1px solid var(--border); display: flex; align-items: center; justify-content: center;
    cursor: pointer; transition: all 0.2s; font-size: 16px; position: relative;
  }
  .icon-btn:hover { border-color: var(--cyan); box-shadow: var(--glow); }
  .notif-dot {
    position: absolute; top: 6px; right: 6px; width: 6px; height: 6px;
    border-radius: 50%; background: var(--red);
  }

  /* CONTENT */
  .content { flex: 1; overflow-y: auto; padding: 24px; }
  .content::-webkit-scrollbar { width: 4px; }
  .content::-webkit-scrollbar-track { background: transparent; }
  .content::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  /* DASHBOARD */
  .greeting { margin-bottom: 24px; }
  .greeting h2 { font-family: 'Syne', sans-serif; font-size: 24px; font-weight: 800; }
  .greeting p { color: var(--text2); font-size: 14px; margin-top: 4px; }

  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
  .stat-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 20px; position: relative; overflow: hidden;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .stat-card:hover { transform: translateY(-2px); box-shadow: var(--glow); }
  .stat-card::after {
    content: ''; position: absolute; top: 0; right: 0;
    width: 80px; height: 80px; border-radius: 0 16px 0 80px;
    background: var(--card-accent, rgba(99,179,237,0.08));
  }
  .stat-label { font-size: 11px; text-transform: uppercase; letter-spacing: 1px; color: var(--text3); margin-bottom: 8px; }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 28px; font-weight: 800; color: var(--stat-color, var(--cyan)); }
  .stat-change { font-size: 12px; color: var(--green); margin-top: 6px; }
  .stat-icon { font-size: 24px; position: absolute; top: 20px; right: 20px; opacity: 0.6; }

  .dashboard-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px; }
  .dashboard-grid.triple { grid-template-columns: 2fr 1fr; }

  .card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 20px;
  }
  .card-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 16px;
  }
  .card-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 15px; }
  .card-action { font-size: 12px; color: var(--cyan); cursor: pointer; }

  /* PROGRESS BARS */
  .progress-item { margin-bottom: 14px; }
  .progress-header { display: flex; justify-content: space-between; margin-bottom: 6px; font-size: 13px; }
  .progress-pct { color: var(--text2); font-size: 12px; }
  .progress-track { height: 6px; background: var(--bg3); border-radius: 3px; overflow: hidden; }
  .progress-fill {
    height: 100%; border-radius: 3px;
    background: linear-gradient(90deg, var(--fill-start, var(--cyan)), var(--fill-end, var(--purple)));
    transition: width 1s cubic-bezier(0.4,0,0.2,1);
  }

  /* DEADLINES */
  .deadline-item {
    display: flex; align-items: center; gap: 12px; padding: 12px;
    background: var(--bg3); border-radius: 10px; margin-bottom: 8px;
    border-left: 3px solid var(--deadline-color, var(--gold));
    transition: transform 0.2s;
  }
  .deadline-item:hover { transform: translateX(4px); }
  .deadline-info { flex: 1; }
  .deadline-title { font-size: 13px; font-weight: 600; }
  .deadline-sub { font-size: 11px; color: var(--text3); margin-top: 2px; }
  .deadline-date {
    font-family: 'JetBrains Mono', monospace; font-size: 12px;
    padding: 4px 10px; border-radius: 6px; background: var(--surface2);
    color: var(--deadline-color, var(--gold));
  }

  /* CHATBOT */
  .chat-container { display: flex; flex-direction: column; height: calc(100vh - 60px); }
  .chat-messages { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 16px; }
  .chat-messages::-webkit-scrollbar { width: 4px; }
  .chat-messages::-webkit-scrollbar-thumb { background: var(--border); border-radius: 2px; }

  .msg { display: flex; gap: 12px; max-width: 75%; animation: fadeUp 0.3s ease; }
  .msg.user { align-self: flex-end; flex-direction: row-reverse; }
  @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

  .msg-avatar {
    width: 32px; height: 32px; border-radius: 50%; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 14px;
    background: linear-gradient(135deg, var(--cyan), var(--purple)); box-shadow: var(--glow);
  }
  .msg.user .msg-avatar { background: linear-gradient(135deg, var(--gold), var(--red)); }
  .msg-bubble {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; border-top-left-radius: 4px; padding: 12px 16px;
    font-size: 14px; line-height: 1.6;
  }
  .msg.user .msg-bubble {
    background: linear-gradient(135deg, rgba(99,179,237,0.15), rgba(183,148,244,0.1));
    border-color: rgba(99,179,237,0.3); border-top-right-radius: 4px; border-top-left-radius: 16px;
  }
  .msg-time { font-size: 10px; color: var(--text3); margin-top: 6px; }

  .typing-indicator { display: flex; align-items: center; gap: 4px; padding: 4px 0; }
  .typing-dot {
    width: 6px; height: 6px; border-radius: 50%; background: var(--cyan);
    animation: typing 1s infinite;
  }
  .typing-dot:nth-child(2) { animation-delay: 0.2s; }
  .typing-dot:nth-child(3) { animation-delay: 0.4s; }
  @keyframes typing { 0%,60%,100% { opacity: 0.3; transform: scale(0.8); } 30% { opacity: 1; transform: scale(1); } }

  .chat-input-area {
    padding: 16px 20px; border-top: 1px solid var(--border);
    background: var(--bg);
  }
  .domain-chips { display: flex; gap: 8px; margin-bottom: 12px; flex-wrap: wrap; }
  .chip {
    font-size: 11px; padding: 4px 12px; border-radius: 20px;
    border: 1px solid var(--border); cursor: pointer; transition: all 0.2s;
    color: var(--text2); background: var(--surface);
  }
  .chip:hover, .chip.active { border-color: var(--cyan); color: var(--cyan); background: rgba(99,179,237,0.08); }

  .input-row {
    display: flex; gap: 10px; align-items: flex-end;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 14px; padding: 10px 14px; transition: border-color 0.2s;
  }
  .input-row:focus-within { border-color: var(--cyan); box-shadow: var(--glow); }
  .input-row textarea {
    flex: 1; background: none; border: none; outline: none;
    color: var(--text); font-family: 'Space Grotesk', sans-serif;
    font-size: 14px; resize: none; line-height: 1.5; max-height: 120px;
  }
  .send-btn {
    width: 36px; height: 36px; background: linear-gradient(135deg, var(--cyan), var(--purple));
    border: none; border-radius: 10px; cursor: pointer; display: flex;
    align-items: center; justify-content: center; font-size: 16px;
    transition: transform 0.2s, box-shadow 0.2s; flex-shrink: 0;
    box-shadow: var(--glow);
  }
  .send-btn:hover { transform: scale(1.05); }
  .voice-btn {
    width: 36px; height: 36px; background: var(--bg3);
    border: 1px solid var(--border); border-radius: 10px; cursor: pointer;
    display: flex; align-items: center; justify-content: center; font-size: 16px;
    transition: all 0.2s; flex-shrink: 0;
  }
  .voice-btn:hover { border-color: var(--gold); }
  .voice-btn.recording { border-color: var(--red); animation: pulse 1s infinite; background: rgba(252,129,129,0.1); }
  @keyframes pulse { 0%,100% { box-shadow: 0 0 0 0 rgba(252,129,129,0.4); } 50% { box-shadow: 0 0 0 6px rgba(252,129,129,0); } }

  /* RECOMMENDATIONS */
  .rec-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }
  .rec-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 16px; padding: 20px; cursor: pointer;
    transition: transform 0.2s, border-color 0.2s, box-shadow 0.2s;
    position: relative; overflow: hidden;
  }
  .rec-card:hover { transform: translateY(-4px); border-color: var(--cyan); box-shadow: var(--glow); }
  .rec-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: var(--rec-gradient, linear-gradient(90deg, var(--cyan), var(--purple)));
  }
  .rec-icon { font-size: 28px; margin-bottom: 12px; }
  .rec-title { font-family: 'Syne', sans-serif; font-weight: 700; font-size: 16px; margin-bottom: 6px; }
  .rec-desc { font-size: 12px; color: var(--text2); line-height: 1.5; margin-bottom: 14px; }
  .rec-meta { display: flex; gap: 10px; flex-wrap: wrap; }
  .tag {
    font-size: 10px; padding: 3px 8px; border-radius: 6px;
    background: var(--bg3); color: var(--text2); border: 1px solid var(--border);
  }
  .tag.match { background: rgba(104,211,145,0.1); color: var(--green); border-color: rgba(104,211,145,0.3); }
  .rec-score { font-family: 'JetBrains Mono', monospace; font-size: 12px; color: var(--gold); margin-top: 10px; }

  /* DEADLINES PAGE */
  .deadline-board { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
  .deadline-col { }
  .col-header {
    display: flex; align-items: center; gap: 8px; margin-bottom: 14px;
    font-weight: 600; font-size: 13px; padding-bottom: 10px;
    border-bottom: 2px solid var(--col-color, var(--border));
  }
  .col-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--col-color, var(--text3)); }
  .task-card {
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 12px; padding: 14px; margin-bottom: 10px;
    cursor: pointer; transition: transform 0.2s;
  }
  .task-card:hover { transform: translateX(4px); }
  .task-title { font-size: 13px; font-weight: 600; margin-bottom: 6px; }
  .task-subject { font-size: 11px; color: var(--text3); margin-bottom: 10px; }
  .task-footer { display: flex; justify-content: space-between; align-items: center; }
  .priority-badge {
    font-size: 10px; padding: 2px 8px; border-radius: 10px; font-weight: 600;
  }
  .priority-badge.high { background: rgba(252,129,129,0.15); color: var(--red); }
  .priority-badge.medium { background: rgba(246,173,85,0.15); color: var(--gold); }
  .priority-badge.low { background: rgba(104,211,145,0.15); color: var(--green); }
  .task-days { font-family: 'JetBrains Mono', monospace; font-size: 11px; color: var(--text3); }

  /* SCROLLBAR GLOBAL */
  ::-webkit-scrollbar { width: 4px; height: 4px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: rgba(99,179,237,0.2); border-radius: 2px; }

  /* EMPTY STATE */
  .empty-msg { text-align: center; padding: 40px; color: var(--text3); font-size: 14px; }

  /* GLOW LINE */
  .glow-line {
    height: 1px; background: linear-gradient(90deg, transparent, var(--cyan), transparent);
    margin: 20px 0; opacity: 0.4;
  }

  /* SECTION TITLE */
  .section-title {
    font-family: 'Syne', sans-serif; font-weight: 800; font-size: 20px;
    margin-bottom: 6px;
  }
  .section-sub { color: var(--text2); font-size: 13px; margin-bottom: 20px; }

  /* LMS ITEMS */
  .lms-item {
    display: flex; align-items: center; gap: 14px; padding: 14px;
    background: var(--bg3); border-radius: 12px; margin-bottom: 10px;
    border: 1px solid var(--border); transition: border-color 0.2s;
    cursor: pointer;
  }
  .lms-item:hover { border-color: var(--cyan); }
  .lms-icon {
    width: 44px; height: 44px; border-radius: 10px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 20px;
    background: var(--surface2);
  }
  .lms-info { flex: 1; }
  .lms-title { font-size: 14px; font-weight: 600; margin-bottom: 3px; }
  .lms-meta { font-size: 11px; color: var(--text3); }
  .lms-action {
    font-size: 12px; padding: 6px 14px; border-radius: 8px;
    border: 1px solid var(--cyan); color: var(--cyan); background: transparent;
    cursor: pointer; transition: all 0.2s;
  }
  .lms-action:hover { background: rgba(99,179,237,0.1); }
`;

const DOMAINS = ["All", "Data Science", "App Dev", "Cyber Security", "AI/ML", "Web Dev"];

const AI_RESPONSES = {
  default: [
    "Great question! Let me break this down for you. Machine Learning is a subset of Artificial Intelligence that enables systems to learn and improve from experience without being explicitly programmed. It focuses on developing computer programs that can access data and use it to learn for themselves.",
    "Sure! Let me explain this concept. In Data Science, we follow a structured approach:\n\n**1. Problem Definition** — Understand what you're solving\n**2. Data Collection** — Gather relevant datasets\n**3. EDA** — Explore and visualize the data\n**4. Modeling** — Apply ML algorithms\n**5. Evaluation** — Measure performance\n**6. Deployment** — Ship it to production!\n\nWould you like me to deep-dive into any of these steps?",
    "Excellent! Here's how neural networks work at a high level: they're inspired by the human brain and consist of layers of interconnected nodes (neurons). Data flows forward through the network, each layer learning more abstract representations. This is why deep learning is so powerful for tasks like image recognition and NLP!",
    "That's a common confusion point! The key difference is: **Supervised Learning** uses labeled training data (you know the answers), while **Unsupervised Learning** finds hidden patterns in data without labels. Semi-supervised learning is a mix of both!",
    "Happy to help with that! For your project on cybersecurity, I'd recommend focusing on OWASP Top 10 vulnerabilities first. These are the most critical web application security risks and are frequently tested in practical assessments. Shall I generate a study plan for this?",
  ]
};

const RECOMMENDATIONS = [
  { icon: "🧠", title: "Neural Networks Deep Dive", desc: "Master CNNs, RNNs and Transformers with hands-on exercises aligned to your current DS course.", tags: ["Advanced", "AI/ML"], match: "95% Match", gradient: "linear-gradient(90deg, #63b3ed, #b794f4)" },
  { icon: "🔐", title: "Ethical Hacking Basics", desc: "From reconnaissance to exploitation — learn penetration testing fundamentals with live labs.", tags: ["Beginner", "Cyber Sec"], match: "88% Match", gradient: "linear-gradient(90deg, #68d391, #63b3ed)" },
  { icon: "📱", title: "React Native Masterclass", desc: "Build cross-platform apps with React Native. Perfect for your minor project requirements.", tags: ["Intermediate", "App Dev"], match: "92% Match", gradient: "linear-gradient(90deg, #f6ad55, #fc8181)" },
  { icon: "📊", title: "Advanced SQL & Analytics", desc: "Window functions, CTEs, and query optimization. Essential for any data role.", tags: ["Intermediate", "Data Sci"], match: "78% Match", gradient: "linear-gradient(90deg, #b794f4, #f6ad55)" },
  { icon: "🌐", title: "REST API Design Patterns", desc: "Build production-grade APIs with FastAPI, authentication, rate limiting and more.", tags: ["Intermediate", "Backend"], match: "85% Match", gradient: "linear-gradient(90deg, #63b3ed, #68d391)" },
  { icon: "🤖", title: "LLM Fine-Tuning Workshop", desc: "Learn to fine-tune large language models for domain-specific tasks. Highly in demand.", tags: ["Advanced", "AI/ML"], match: "91% Match", gradient: "linear-gradient(90deg, #fc8181, #b794f4)" },
];

const TASKS = {
  upcoming: [
    { title: "ML Assignment #3", subject: "Data Science", priority: "high", days: "Due in 2 days" },
    { title: "App Wireframes Submission", subject: "App Development", priority: "high", days: "Due in 3 days" },
    { title: "Security Audit Report", subject: "Cyber Security", priority: "medium", days: "Due in 5 days" },
  ],
  inProgress: [
    { title: "Minor Project Proposal", subject: "Project Work", priority: "high", days: "Due in 7 days" },
    { title: "Python Flask Backend", subject: "Web Development", priority: "medium", days: "Due in 10 days" },
  ],
  completed: [
    { title: "Data Cleaning Lab", subject: "Data Science", priority: "low", days: "Submitted" },
    { title: "Git & GitHub Workshop", subject: "Tools", priority: "low", days: "Submitted" },
    { title: "SQL Queries Exercise", subject: "Databases", priority: "low", days: "Submitted" },
  ]
};

const LMS_ITEMS = [
  { icon: "📹", title: "ML Algorithms — Week 6 Lecture", meta: "Data Science • 1h 24min • HD Video", status: "Resume" },
  { icon: "📄", title: "Neural Networks Cheat Sheet", meta: "AI/ML • PDF • 12 pages", status: "Open" },
  { icon: "💻", title: "Flask REST API Lab Exercise", meta: "Web Dev • Interactive • Est. 45min", status: "Start" },
  { icon: "🎯", title: "Cybersecurity MCQ Quiz — Module 4", meta: "Cyber Sec • 25 Questions • Timed", status: "Attempt" },
];

export default function TopperAI() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [messages, setMessages] = useState([
    { id: 1, role: "ai", text: "Hey Aryan! 👋 I'm your Topper AI Mentor. Ask me anything about Data Science, App Dev, Cybersecurity, or any academic topic. I'm here to help!", time: "9:00 AM" }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeDomain, setActiveDomain] = useState("All");
  const [isRecording, setIsRecording] = useState(false);
  const [progress, setProgress] = useState(false);
  const messagesEndRef = useRef(null);

  const iframeRef = useRef(null);

useEffect(() => {
  const handler = (event) => {
    if (!event.data || event.data.type !== "AI_RESPONSE") return;

    setIsTyping(false);

    let aiText = "";

    const raw = event.data.text;

    // normalize ALL possible Puter outputs
    if (typeof raw === "string") {
      aiText = raw;
    } else if (raw?.message) {
      aiText = raw.message;
    } else if (raw?.content) {
      aiText = raw.content;
    } else if (raw?.choices?.[0]?.message?.content) {
      aiText = raw.choices[0].message.content;
    } else {
      aiText = JSON.stringify(raw, null, 2);
    }

    setMessages(prev => [
      ...prev,
      {
        id: Date.now(),
        role: "ai",
        text: aiText,
        time: new Date().toLocaleTimeString([], { hour:'2-digit', minute:'2-digit' })
      }
    ]);
  };

  window.addEventListener("message", handler);
  return () => window.removeEventListener("message", handler);
}, []);



  useEffect(() => {
    setTimeout(() => setProgress(true), 300);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
  const check = setInterval(() => {
    if (window.puter) {
      clearInterval(check);
      console.log("Puter loaded");
    }
  }, 200);
}, []);


const sendMessage = () => {
  if (!inputText.trim()) return;

  const question = inputText;

  const userMsg = {
    id: Date.now(),
    role: "user",
    text: question,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  setMessages(prev => [...prev, userMsg]);
  setInputText("");
  setIsTyping(true);

  // Safety check (prevents crash if iframe not loaded yet)
  if (!iframeRef.current || !iframeRef.current.contentWindow) {
    setIsTyping(false);
    setMessages(prev => [
      ...prev,
      {
        id: Date.now() + 1,
        role: "ai",
        text: "AI engine still loading. Try again in a moment.",
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    return;
  }

  iframeRef.current.contentWindow.postMessage(
    {
      type: "ASK_AI",
      prompt: `You are TopperAI, an academic mentor helping a college student. Answer clearly.\nStudent: ${question}`
    },
    "*"
  );
};




  const nav = [
    { id: "dashboard", icon: "⬡", label: "Dashboard" },
    { id: "chat", icon: "💬", label: "AI Mentor", badge: "AI" },
    { id: "recommendations", icon: "✦", label: "Recommendations" },
    { id: "deadlines", icon: "⏱", label: "Deadline Tracker", badge: "5", badgeType: "red" },
    { id: "lms", icon: "📚", label: "LMS Portal" },
  ];

  const filteredRecs = activeDomain === "All" ? RECOMMENDATIONS : RECOMMENDATIONS.filter(r => r.tags.some(t => t.includes(activeDomain.split(" ")[0])));

  return (
    <>
      <style>{styles}</style>
      <iframe
      ref={iframeRef}
      src="/puter-worker.html"
      style={{ display: "none" }}
      title="ai-engine"
    />
      <div className="app">
        {/* SIDEBAR */}
        <div className="sidebar">
          <div className="logo">
            <div className="logo-icon">🎓</div>
            <div>
              <div className="logo-text">TopperAI</div>
              <div className="logo-sub">Mentor Platform</div>
            </div>
          </div>
          <div className="nav">
            <div className="nav-section">
              <div className="nav-label">Main</div>
              {nav.map(n => (
                <div key={n.id} className={`nav-item ${activeNav === n.id ? "active" : ""}`} onClick={() => setActiveNav(n.id)}>
                  <span>{n.icon}</span>
                  <span>{n.label}</span>
                  {n.badge && <span className={`nav-badge ${n.badgeType || ""}`}>{n.badge}</span>}
                </div>
              ))}
            </div>
            <div className="nav-section">
              <div className="nav-label">Resources</div>
              {[{id:"projects", icon:"🗂", label:"My Projects"},{id:"drive", icon:"☁", label:"Google Drive"},{id:"settings", icon:"⚙", label:"Settings"}].map(n => (
                <div key={n.id} className={`nav-item ${activeNav === n.id ? "active" : ""}`} onClick={() => setActiveNav(n.id)}>
                  <span>{n.icon}</span><span>{n.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="user-card">
            <div className="avatar">AR</div>
            <div>
              <div className="user-name">Aryan Sharma</div>
              <div className="user-role">Data Science • Batch 2024</div>
            </div>
            <div className="user-status"></div>
          </div>
        </div>

        {/* MAIN */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">
              {activeNav === "dashboard" && "Dashboard"}
              {activeNav === "chat" && "AI Mentor Chat"}
              {activeNav === "recommendations" && "Learning Recommendations"}
              {activeNav === "deadlines" && "Deadline Tracker"}
              {activeNav === "lms" && "LMS Portal"}
              {!["dashboard","chat","recommendations","deadlines","lms"].includes(activeNav) && activeNav.charAt(0).toUpperCase()+activeNav.slice(1)}
            </div>
            <div className="search-bar">
              <span style={{color:"var(--text3)"}}>🔍</span>
              <input placeholder="Search topics, resources..." />
            </div>
            <div className="icon-btn">🔔<div className="notif-dot"></div></div>
            <div className="icon-btn">📅</div>
            <div className="avatar" style={{width:36,height:36,fontSize:13,cursor:"pointer"}}>AR</div>
          </div>

          {/* DASHBOARD */}
          {activeNav === "dashboard" && (
            <div className="content">
              <div className="greeting">
                <h2>Good Morning, Aryan! ☀️</h2>
                <p>You have 3 assignments due this week. Let's crush them together.</p>
              </div>

              <div className="stats-grid">
                {[
                  {label:"Overall Progress", value:"73%", change:"↑ 4% this week", icon:"📈", color:"var(--cyan)", accent:"rgba(99,179,237,0.08)"},
                  {label:"Doubts Resolved", value:"124", change:"↑ 12 this week", icon:"✓", color:"var(--green)", accent:"rgba(104,211,145,0.08)"},
                  {label:"Streak Days", value:"18", change:"🔥 Personal best!", icon:"⚡", color:"var(--gold)", accent:"rgba(246,173,85,0.08)"},
                  {label:"Assignments Due", value:"5", change:"2 due this week", icon:"📋", color:"var(--red)", accent:"rgba(252,129,129,0.08)"},
                ].map((s,i) => (
                  <div key={i} className="stat-card" style={{"--card-accent": s.accent, "--stat-color": s.color}}>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-value">{s.value}</div>
                    <div className="stat-change">{s.change}</div>
                    <div className="stat-icon">{s.icon}</div>
                  </div>
                ))}
              </div>

              <div className="dashboard-grid triple">
                <div className="card">
                  <div className="card-header">
                    <div className="card-title">Course Progress</div>
                    <div className="card-action" onClick={() => setActiveNav("lms")}>View All →</div>
                  </div>
                  {[
                    {name:"Data Science Fundamentals", pct:78, s:"var(--cyan)", e:"var(--purple)"},
                    {name:"App Development (React Native)", pct:62, s:"var(--gold)", e:"var(--red)"},
                    {name:"Cybersecurity Basics", pct:45, s:"var(--green)", e:"var(--cyan)"},
                    {name:"AI & Machine Learning", pct:89, s:"var(--purple)", e:"var(--cyan)"},
                    {name:"Web Dev with Flask", pct:55, s:"var(--red)", e:"var(--gold)"},
                  ].map((c,i) => (
                    <div key={i} className="progress-item">
                      <div className="progress-header">
                        <span style={{fontSize:13}}>{c.name}</span>
                        <span className="progress-pct">{c.pct}%</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{width: progress ? `${c.pct}%` : "0%", "--fill-start": c.s, "--fill-end": c.e}}></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div style={{display:"flex", flexDirection:"column", gap:20}}>
                  <div className="card">
                    <div className="card-header">
                      <div className="card-title">⏰ Upcoming Deadlines</div>
                      <div className="card-action" onClick={() => setActiveNav("deadlines")}>All →</div>
                    </div>
                    {TASKS.upcoming.slice(0,2).map((t,i) => (
                      <div key={i} className="deadline-item" style={{"--deadline-color": t.priority === "high" ? "var(--red)" : "var(--gold)"}}>
                        <div className="deadline-info">
                          <div className="deadline-title">{t.title}</div>
                          <div className="deadline-sub">{t.subject}</div>
                        </div>
                        <div className="deadline-date">{t.days}</div>
                      </div>
                    ))}
                  </div>

                  <div className="card" style={{cursor:"pointer"}} onClick={() => setActiveNav("chat")}>
                    <div style={{display:"flex", alignItems:"center", gap:12, marginBottom:10}}>
                      <div style={{width:40, height:40, borderRadius:"50%", background:"linear-gradient(135deg,var(--cyan),var(--purple))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, boxShadow:"var(--glow)"}}>🤖</div>
                      <div>
                        <div style={{fontFamily:"Syne", fontWeight:700, fontSize:14}}>AI Mentor</div>
                        <div style={{fontSize:11, color:"var(--green)"}}>● Online · Ready to help</div>
                      </div>
                    </div>
                    <div style={{fontSize:13, color:"var(--text2)", lineHeight:1.5, background:"var(--bg3)", borderRadius:10, padding:"10px 12px", borderLeft:"2px solid var(--cyan)"}}>
                      "You're doing great with ML! Ready to tackle Neural Networks next?"
                    </div>
                    <div style={{marginTop:10, fontSize:12, color:"var(--cyan)", textAlign:"right"}}>Start chatting →</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CHAT */}
          {activeNav === "chat" && (
            <div className="chat-container">
              <div className="chat-messages">
                <div style={{textAlign:"center", padding:"10px 0"}}>
                  <span style={{background:"var(--surface)", border:"1px solid var(--border)", borderRadius:20, padding:"4px 14px", fontSize:11, color:"var(--text3)"}}>Today · AI Mentor Session</span>
                </div>
                {messages.map(msg => (
                  <div key={msg.id} className={`msg ${msg.role === "user" ? "user" : ""}`}>
                    <div className="msg-avatar">{msg.role === "ai" ? "🤖" : "👤"}</div>
                    <div>
                      <div className="msg-bubble">
                        {msg.text.split("\n").map((line, i) => (
                          <span key={i}>
                            {line.split(/\*\*(.*?)\*\*/g).map((part, j) =>
                              j % 2 === 1 ? <strong key={j}>{part}</strong> : part
                            )}
                            {i < msg.text.split("\n").length - 1 && <br />}
                          </span>
                        ))}
                      </div>
                      <div className="msg-time">{msg.time}</div>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="msg">
                    <div className="msg-avatar">🤖</div>
                    <div className="msg-bubble">
                      <div className="typing-indicator">
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                        <div className="typing-dot"></div>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
              <div className="chat-input-area">
                <div className="domain-chips">
                  <span style={{fontSize:11, color:"var(--text3)", alignSelf:"center"}}>Topic:</span>
                  {DOMAINS.map(d => (
                    <div key={d} className={`chip ${activeDomain === d ? "active" : ""}`} onClick={() => setActiveDomain(d)}>{d}</div>
                  ))}
                </div>
                <div className="input-row">
                  <textarea
                    rows={1} placeholder="Ask any academic question..."
                    value={inputText}
                    onChange={e => setInputText(e.target.value)}
                    onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                  />
                  <div className={`voice-btn ${isRecording ? "recording" : ""}`} onClick={() => setIsRecording(!isRecording)}>🎙</div>
                  <button className="send-btn" onClick={sendMessage}>➤</button>
                </div>
                <div style={{marginTop:8, fontSize:11, color:"var(--text3)", textAlign:"center"}}>
                  Press Enter to send · Shift+Enter for new line · 🎙 for voice input
                </div>
              </div>
            </div>
          )}

          {/* RECOMMENDATIONS */}
          {activeNav === "recommendations" && (
            <div className="content">
              <div className="section-title">Personalized Recommendations ✦</div>
              <div className="section-sub">AI-curated topics based on your performance, interests, and upcoming assessments.</div>
              <div className="domain-chips" style={{marginBottom:24}}>
                {DOMAINS.map(d => (
                  <div key={d} className={`chip ${activeDomain === d ? "active" : ""}`} onClick={() => setActiveDomain(d)}>{d}</div>
                ))}
              </div>
              <div className="rec-grid">
                {(filteredRecs.length ? filteredRecs : RECOMMENDATIONS).map((r, i) => (
                  <div key={i} className="rec-card" style={{"--rec-gradient": r.gradient}}>
                    <div className="rec-icon">{r.icon}</div>
                    <div className="rec-title">{r.title}</div>
                    <div className="rec-desc">{r.desc}</div>
                    <div className="rec-meta">
                      {r.tags.map((t,j) => <span key={j} className="tag">{t}</span>)}
                      <span className="tag match">⭐ {r.match}</span>
                    </div>
                    <div className="rec-score">AI Confidence: {r.match.split("%")[0]}%</div>
                    <div style={{marginTop:14, display:"flex", gap:8}}>
                      <div className="lms-action" style={{flex:1, textAlign:"center"}}>Start Learning</div>
                      <div className="lms-action" style={{borderColor:"var(--text3)", color:"var(--text3)"}}>Save</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* DEADLINES */}
          {activeNav === "deadlines" && (
            <div className="content">
              <div className="section-title">Deadline Tracker ⏱</div>
              <div className="section-sub">Smart task board with AI-prioritized deadlines and reminders.</div>
              <div className="deadline-board">
                {[
                  {key:"upcoming", label:"Upcoming", color:"var(--gold)"},
                  {key:"inProgress", label:"In Progress", color:"var(--cyan)"},
                  {key:"completed", label:"Completed", color:"var(--green)"},
                ].map(col => (
                  <div key={col.key} className="deadline-col">
                    <div className="col-header" style={{"--col-color": col.color}}>
                      <div className="col-dot" style={{"--col-color": col.color}}></div>
                      {col.label}
                      <span style={{marginLeft:"auto", background:"var(--surface2)", borderRadius:10, padding:"2px 8px", fontSize:11}}>{TASKS[col.key].length}</span>
                    </div>
                    {TASKS[col.key].map((t,i) => (
                      <div key={i} className="task-card">
                        <div className="task-title">{t.title}</div>
                        <div className="task-subject">{t.subject}</div>
                        <div className="task-footer">
                          <span className={`priority-badge ${t.priority}`}>{t.priority.charAt(0).toUpperCase()+t.priority.slice(1)} Priority</span>
                          <span className="task-days">{t.days}</span>
                        </div>
                      </div>
                    ))}
                    {col.key === "upcoming" && (
                      <div style={{border:"1px dashed var(--border)", borderRadius:12, padding:"12px", textAlign:"center", cursor:"pointer", fontSize:13, color:"var(--text3)"}}>
                        + Add Task
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* LMS */}
          {activeNav === "lms" && (
            <div className="content">
              <div className="section-title">LMS Portal 📚</div>
              <div className="section-sub">Access your course materials, videos, labs, and quizzes from TopperRank LMS.</div>
              <div style={{display:"grid", gridTemplateColumns:"2fr 1fr", gap:20}}>
                <div>
                  <div className="card-header" style={{marginBottom:12}}>
                    <div className="card-title">Recent Materials</div>
                  </div>
                  {LMS_ITEMS.map((item, i) => (
                    <div key={i} className="lms-item">
                      <div className="lms-icon">{item.icon}</div>
                      <div className="lms-info">
                        <div className="lms-title">{item.title}</div>
                        <div className="lms-meta">{item.meta}</div>
                      </div>
                      <button className="lms-action">{item.status}</button>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="card" style={{marginBottom:20}}>
                    <div className="card-title" style={{marginBottom:14}}>📁 Google Drive</div>
                    {["Minor Project Files", "Assignment Templates", "Study Materials", "Project Reports"].map((f,i) => (
                      <div key={i} style={{display:"flex", alignItems:"center", gap:10, padding:"10px 0", borderBottom:"1px solid var(--border)"}}>
                        <span>📂</span>
                        <span style={{fontSize:13, flex:1}}>{f}</span>
                        <span style={{fontSize:11, color:"var(--cyan)", cursor:"pointer"}}>Open</span>
                      </div>
                    ))}
                  </div>
                  <div className="card">
                    <div className="card-title" style={{marginBottom:14}}>🎯 Project Portal</div>
                    {[
                      {label:"Minor Project", status:"Proposal Submitted", color:"var(--gold)"},
                      {label:"Major Project", status:"Not Started", color:"var(--text3)"},
                    ].map((p,i) => (
                      <div key={i} style={{padding:"12px", background:"var(--bg3)", borderRadius:10, marginBottom:8}}>
                        <div style={{fontSize:13, fontWeight:600}}>{p.label}</div>
                        <div style={{fontSize:11, color:p.color, marginTop:4}}>● {p.status}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* OTHER */}
          {!["dashboard","chat","recommendations","deadlines","lms"].includes(activeNav) && (
            <div className="content">
              <div className="empty-msg">
                <div style={{fontSize:40, marginBottom:12}}>🚧</div>
                <div style={{fontSize:16, fontFamily:"Syne", fontWeight:700}}>{activeNav.charAt(0).toUpperCase()+activeNav.slice(1)}</div>
                <div style={{marginTop:8}}>This section is coming soon!</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}