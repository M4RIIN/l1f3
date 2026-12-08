import { ReactNode } from 'react';

interface CrtScreenProps {
  title: string;
  indicator?: string;
  children: ReactNode;
}

export function CrtScreen({ title, indicator, children }: CrtScreenProps) {
  return (
    <div className="crt">
      <div className="crt__frame">
        <div className="crt__bar">
          <span className="crt__keys" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="crt__title">{title}</span>
          {indicator && <span className="crt__indicator">{indicator}</span>}
        </div>
        <div className="crt__body">{children}</div>
      </div>
    </div>
  );
}
