// "Made with Kuse" link shown on every page (rendered by Layout's footer).
// Restyle it to match the site; keep the text and the link to kuse.ai.
export function MadeWithKuse({ className = '' }: { className?: string }) {
  return (
    <a
      href="https://kuse.ai"
      target="_blank"
      rel="noopener noreferrer"
      className={`text-xs opacity-60 transition hover:opacity-100 ${className}`}
    >
      Made with Kuse
    </a>
  );
}
