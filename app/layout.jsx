import './style.css';
import site from '../content/index.js';

const links = [
  ['Services', '/services/'],
  ['Service Areas', '/areas-we-serve/'],
  ['Gallery', '/gallery/'],
  ['About', '/about/'],
  ['Blog', '/category/blog/'],
  ['Contact', '/contact/'],
];

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="header">
          <div className="wrap top">
            <a className="brand" href="/" aria-label="TotalPower Electrical Services home">
              <span className="brand-icon" aria-hidden="true">ϟ</span>
              <span><strong>TotalPower</strong><small>Electrical Services LLC</small></span>
            </a>
            <nav aria-label="Main navigation">
              {links.map(([label, href]) => <a href={href} key={href}>{label}</a>)}
            </nav>
            <a className="button call" href="tel:+12673128232">267-312-8232</a>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap footer">
            <div>
              {site.logo && <img className="footer-logo" src={site.logo} alt="" />}
              <strong>TotalPower Electrical Services LLC</strong>
              <p>3329 Glenview Street, Philadelphia, PA</p>
            </div>
            <div>
              <a href="tel:+12673128232">267-312-8232</a>
              <a href="mailto:TotalPowerPA@gmail.com">TotalPowerPA@gmail.com</a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
