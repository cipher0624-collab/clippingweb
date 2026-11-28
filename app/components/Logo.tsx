export default function Logo({ className = 'brand', onClick }: { className?: string; onClick?: () => void }) {
  return (
    <a href="#home" className={className} aria-label="Clipping Rewards home" onClick={onClick}>
      <img src="/logo-transparent.png" alt="Clipping Rewards" />
    </a>
  );
}
