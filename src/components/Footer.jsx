export default function Footer({ links }) {
  return (
    <footer className="footer" data-testid="footer">
      <ul className="footer-links">
        {links.map((link) => (
          <li key={link.url}>
            <a href={link.url}>{link.title}</a>
          </li>
        ))}
      </ul>
      <p className="copyright">© {new Date().getFullYear()} Kirti. All rights reserved.</p>
    </footer>
  );
}
