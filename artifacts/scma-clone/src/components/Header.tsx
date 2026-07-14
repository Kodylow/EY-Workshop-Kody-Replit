import { img } from "../lib/assets";

const socials = [
  { name: "Facebook", file: "facebook-b6d353cb67.png", href: "https://www.facebook.com" },
  { name: "Twitter", file: "twitter-fdefcd1e07.png", href: "https://www.twitter.com" },
  { name: "LinkedIn", file: "linkedin-67c6435d34.png", href: "https://www.linkedin.com" },
];

export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__top">
        <div className="site-header__title">Santa Cruz Martial Arts Academy</div>
        <div className="site-header__tagline">Train Like a Warrior</div>
      </div>
      <div className="site-header__nav-row">
        <nav className="site-header__nav">
          <a href="#" className="is-active">
            Home
          </a>
          <a href="#shop">Shop</a>
          <a href="#book">Book Online</a>
        </nav>
        <div className="site-header__right">
          <div className="site-header__social">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                <img src={img(s.file)} alt={s.name} />
              </a>
            ))}
          </div>
          <button className="cart-button" aria-label="Cart with 0 items">
            <svg viewBox="0 0 24 28" fill="none" stroke="#162b6f" strokeWidth="1.4">
              <path d="M4 8h16l-1 17H5L4 8z" />
              <path d="M8 8V6a4 4 0 0 1 8 0v2" />
            </svg>
            <span>0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
