interface SplitTextProps {
  text: string;
  mode?: 'words' | 'chars';
  itemClassName?: string;
}

/**
 * Divide texto em palavras ou caracteres dentro de máscaras de overflow
 * para reveals em cascata com GSAP (preservando leitura acessível).
 */
export function SplitText({ text, mode = 'words', itemClassName = 'split-item' }: SplitTextProps) {
  const words = text.split(' ');

  if (mode === 'chars') {
    return (
      <span className="split-root" aria-label={text}>
        {words.map((word, wordIndex) => (
          <span key={`w-${wordIndex}`} className="split-word-group" aria-hidden="true">
            {Array.from(word).map((char, charIndex) => (
              <span key={`c-${wordIndex}-${charIndex}`} className="split-mask">
                <span className={itemClassName}>{char}</span>
              </span>
            ))}
            {wordIndex < words.length - 1 && <span className="split-space">&nbsp;</span>}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className="split-root" aria-label={text}>
      {words.map((word, wordIndex) => (
        <span key={`w-${wordIndex}`} className="split-word-group" aria-hidden="true">
          <span className="split-mask">
            <span className={itemClassName}>{word}</span>
          </span>
          {wordIndex < words.length - 1 && <span className="split-space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
