import Link from "next/link";
import { PawMark } from "@/components/paw-mark";
import { DogPhotoImage } from "@/components/dog-photo";
import { FavoritesDog } from "@/components/favorites-dog";
import { footerDogPhotos } from "@/lib/dog-photos";

const toolLinks = [
  { label: "Dog Name Generator", href: "/" },
  { label: "Puppy Name Generator", href: "/puppy-name-generator" },
  { label: "Male Dog Name Generator", href: "/male-dog-name-generator" },
  { label: "Female Dog Name Generator", href: "/female-dog-name-generator" },
  { label: "Random Dog Name Generator", href: "/random-dog-name-generator" },
  { label: "Pet Name Generator", href: "/pet-name-generator" },
  { label: "Blog", href: "/blog" },
];

const resourceLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Blog", href: "/blog" },
  { label: "Write for Us", href: "/write-for-us" },
  { label: "HTML Sitemap", href: "/sitemap" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Disclaimer", href: "/disclaimer" },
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
              <span className="brand-wordmark">
                <span>Dog</span>
                <span>Name</span>
                <span>Gen</span>
              </span>
            </Link>
            <p>Thoughtful name ideas for your companion</p>
          </div>

          <nav aria-label="Footer tools" className="footer-links">
            <h2>Tools</h2>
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

          <nav aria-label="Resources" className="footer-links">
            <h2>Resources</h2>
            <ul>
              {resourceLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Legal" className="footer-links">
            <h2>Legal</h2>
            <ul>
              {legalLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-contact">
            <h2>Owner</h2>
            <p>Tahir Faheem</p>
            <p>
              <a href="mailto:supportwebmaster899@gmail.com">
                supportwebmaster899@gmail.com
              </a>
            </p>
            <p>
              <a href="https://api.whatsapp.com/send?phone=923014077533">
                WhatsApp: +92 301 4077533
              </a>
            </p>
          </div>
        </div>
        <div className="footer-story">
          <div>
            <p className="footer-story-eyebrow">A thoughtful name starts here</p>
            <h2>Find a name your whole household loves to say.</h2>
            <p>
              Explore a few ideas, save the ones that feel right, and try them
              aloud in your everyday routine.
            </p>
          </div>
          <FavoritesDog />
        </div>
        <div aria-label="Dogs and families outdoors" className="footer-travel-gallery">
          {footerDogPhotos.map((photo) => (
            <figure className="footer-travel-photo" key={photo.src}>
              <DogPhotoImage
                className="footer-travel-image"
                photo={photo}
                sizes="(max-width: 700px) 100vw, 45vw"
              />
              <figcaption>{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div className="footer-bottom">
          <p>
            Made with ❤️ by Web Master Team — Tahir Faheem, Web Master —{" "}
            <a href="https://api.whatsapp.com/send?phone=923014077533">
              WhatsApp: +92 301 4077533
            </a>
          </p>
          <p>© 2026 DogNameGen</p>
        </div>
      </div>
    </footer>
  );
}
