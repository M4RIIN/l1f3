import { ReactNode } from 'react';

interface TerminalWindowProps {
  title: string;
  indicator: string;
  hint: string;
  tree: ReactNode;
  children: ReactNode;
}

export function TerminalWindow({ title, indicator, hint, tree, children }: TerminalWindowProps) {
  return (
    <div className="wrap terminal-window-slot">
      <div className="terminal-window">
        <div className="terminal-window__bar">
          <span className="crt__keys" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="terminal-window__title">{title}</span>
          <span className="crt__indicator">{indicator}</span>
        </div>
        <div className="terminal-window__main">
          {tree}
          <div className="terminal-window__content">{children}</div>
        </div>
        <p className="terminal-window__hint" aria-hidden="true">
          {hint}
        </p>
      </div>
    </div>
  );
}
