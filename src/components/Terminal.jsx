import { useState } from "react";
import { Terminal as TerminalIcon } from "lucide-react";

const responses = {
  help: "Available commands: about, skills, projects, journey, github, contact, clear",
  about: "I'm Nikhil — a Computer Science student interested in development and problem solving.",
  skills: "Currently working with C, C++, JavaScript, HTML, CSS, React and Tailwind CSS.",
  projects: "Explore the Projects section above to see what I'm building.",
  journey: "I'm learning, experimenting and building one step at a time. See the Journey section.",
  github: "GitHub: https://github.com/nikhilverse404 — see my recent public repositories above.",
  contact: "Use the contact section or email: codesofn@gmail.com",
};

export default function Terminal() {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    { type: "system", text: "Welcome. Type 'help' to explore." },
  ]);

  function runCommand(event) {
    event.preventDefault();
    const command = input.trim().toLowerCase();
    if (!command) return;
    if (command === "clear") {
      setHistory([]);
      setInput("");
      return;
    }
    const response = responses[command] || `Command not found: ${command}. Type 'help' for available commands.`;
    setHistory((items) => [...items, { type: "command", text: command }, { type: "system", text: response }]);
    setInput("");
  }

  return (
    <div className="terminal-window">
      <div className="terminal-top">
        <div className="terminal-dots"><i /><i /><i /></div>
        <span><TerminalIcon size={14} /> nikhil@portfolio — terminal</span>
        <span className="terminal-live">● online</span>
      </div>
      <div className="terminal-body" aria-live="polite">
        {history.map((line, index) => (
          <p key={`${line.type}-${index}`} className={line.type === "command" ? "terminal-command" : "terminal-output"}>
            {line.type === "command" ? "$ " : "› "}{line.text}
          </p>
        ))}
        <form onSubmit={runCommand} className="terminal-input-row">
          <label htmlFor="terminal-command">$</label>
          <input id="terminal-command" value={input} onChange={(e) => setInput(e.target.value)} placeholder="type a command..." autoComplete="off" />
          <button type="submit">Run</button>
        </form>
      </div>
    </div>
  );
}
