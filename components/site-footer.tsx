import Link from "next/link";
import { PawMark } from "@/components/paw-mark";

const toolLinks = [
  { label: "Dog Name Generator", href: "/" },
  { label: "Puppy Name Generator", href: "/puppy-name-generator" },
  { label: "Male Dog Name Generator", href: "/male-dog-name-generator" },
  { label: "Female Dog Name Generator", href: "/female-dog-name-generator" },
  { label: "Random Dog Name Generator", href: "/random-dog-name-generator" },
  { label: "Pet Name Generator", href: "/pet-name-generator" },
  { label: "Blog", href: "/blog" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Write for Us", href: "/write-for-us" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "HTML Sitemap", href: "/sitemap" },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="content-width footer-inner">
        <div className="footer-main">
          <div className="footer-brand">
            <Link aria-label="DogNameGen home" className="brand" href="/">
              <span className="paw-mark">
                <PawMark />
              </span>
              <span>DogNameGen</span>
            </Link>
            <p>Made for dog lovers · 100% free</p>
          </div>

          <nav aria-label="Footer tools" className="footer-links">
            <h2>Explore</h2>
            <ul>
              {toolLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <nav aria-label="Company information" className="footer-links">
              <h2>Company</h2>
              <ul>
                {companyLinks.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} prefetch={false}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="footer-contact">
              <h2>Contact</h2>
              <p>
                <a href="mailto:supportwebmaster899@gmail.com">
                  supportwebmaster899@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Made with ❤️ by Web Master Team</p>
          <p>© {new Date().getFullYear()} DogNameGen</p>
        </div>
      </div>
    </footer>
  );
}
