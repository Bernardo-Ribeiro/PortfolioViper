interface RollTextProps {
  children: string;
}

/**
 * Micro-interação de texto rolante (dual-layer slide-up) em botões e links,
 * inspirada nos botões cinéticos de landonorris.com.
 */
export function RollText({ children }: RollTextProps) {
  return (
    <span className="roll-text">
      <span className="roll-text-primary">{children}</span>
      <span className="roll-text-clone" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
