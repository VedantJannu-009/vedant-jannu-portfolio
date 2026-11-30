"use client";

const DOCK_COMMANDS = ["help", "work", "resume", "contact"];

export function TerminalDock() {
  const focusTerminal = () => {
    window.dispatchEvent(new Event("portfolio:focus-terminal"));
  };

  const runCommand = (command: string) => {
    window.dispatchEvent(new CustomEvent("portfolio:run-command", { detail: command }));
  };

  return (
    <aside className="terminal-dock" aria-label="Terminal shortcuts">
      <div className="terminal-dock__chips">
        {DOCK_COMMANDS.map((command) => (
          <button
            key={command}
            type="button"
            className="terminal-dock__chip"
            onClick={() => runCommand(command)}
          >
            {command}
          </button>
        ))}
      </div>
      <button
        type="button"
        className="terminal-dock__main"
        onClick={focusTerminal}
        aria-label="Focus portfolio terminal"
      >
        <span aria-hidden="true">$</span>
      </button>
    </aside>
  );
}
