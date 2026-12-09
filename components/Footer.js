import TransitionLink from './TransitionLink';

export default function Footer() {
  return (
    <footer className="footer">
      <span>© 2026 Aureone</span>
      <nav>
        <TransitionLink href="/">Home</TransitionLink>
        <TransitionLink href="/features">Features</TransitionLink>
        <TransitionLink href="/buy">Buy</TransitionLink>
      </nav>
    </footer>
  );
}
