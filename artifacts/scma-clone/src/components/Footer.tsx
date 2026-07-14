import { img } from "../lib/assets";

const socials = [
  { name: "Facebook", file: "facebook-b6d353cb67.png", href: "https://www.facebook.com" },
  { name: "Twitter", file: "twitter-fdefcd1e07.png", href: "https://www.twitter.com" },
  { name: "LinkedIn", file: "linkedin-67c6435d34.png", href: "https://www.linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__follow">Follow</p>
        <div className="site-footer__social">
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
              <img src={img(s.file)} alt={s.name} />
            </a>
          ))}
        </div>
        <p className="site-footer__copyright">
          &copy;2021 by Santa Cruz martial arts academy. Proudly created with
          Wix.com
        </p>
      </div>
    </footer>
  );
}
