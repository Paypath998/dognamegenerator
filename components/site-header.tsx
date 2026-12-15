import Link from "next/link";
import { PawMark } from "@/components/paw-mark";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Puppy", href: "/puppy-name-generator" },
  { label: "Male", href: "/male-dog-name-generator" },
  { label: "Female", href: "/female-dog-name-generator" },
  { label: "Random", href: "/random-dog-name-generator" },
  { label: "Pet", href: "/pet-name-generator" },
  { label: "Blog", href: "/blog" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="content-width header-inner">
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
        <nav aria-label="Primary navigation" className="primary-nav">
          {navigation.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              prefetch={item.href !== "/blog"}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
