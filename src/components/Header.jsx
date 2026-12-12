import { useEffect, useRef, useState } from "react";
import { Button, Link, buttonVariants } from "@heroui/react";
import {
  ArrowUpRightIcon,
  Bars3Icon,
  MoonIcon,
  SunIcon,
  XMarkIcon,
} from "@heroicons/react/24/outline";

const navigation = [
  { name: "Work", id: "projects" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Contact", id: "contact" },
];

export default function Header() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme") === "dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const ThemeIcon = dark ? SunIcon : MoonIcon;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.classList.toggle("light", !dark);
    root.dataset.theme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#1d201a" : "#f6f5ee";
    localStorage.setItem("theme", root.dataset.theme);
  }, [dark]);

  function closeOnEscape(event) {
    if (event.key === "Escape" && menuOpen && menuButton.current?.offsetWidth) {
      setMenuOpen(false);
      menuButton.current.focus();
    }
  }

  return (
    <header className="folio-header">
      <nav aria-label="Main navigation" className="folio-shell folio-nav" onKeyDown={closeOnEscape}>
        <Link href="#top" className="folio-brand" aria-label="reactfolio home" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">S.</span>
          <span>reactfolio</span>
        </Link>
        <Button
          ref={menuButton}
          isIconOnly
          variant="ghost"
          className="menu-toggle"
          aria-controls="main-menu"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onPress={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <XMarkIcon className="size-5" aria-hidden="true" /> : <Bars3Icon className="size-5" aria-hidden="true" />}
        </Button>
        <ul id="main-menu" className="folio-nav-links" data-open={menuOpen}>
          {navigation.map(({ id, name }) => (
            <li key={id} className={id === "contact" ? "mobile-contact" : undefined}>
              <Link className="folio-nav-link" href={`#${id}`} onClick={() => setMenuOpen(false)}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <Button
            isIconOnly
            variant="ghost"
            className="theme-toggle"
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
            onPress={() => setDark((value) => !value)}
          >
            <ThemeIcon className="size-5" aria-hidden="true" />
          </Button>
          <Link href="#contact" className={buttonVariants({ variant: "outline", className: "nav-contact" })}>
            Let’s talk <ArrowUpRightIcon className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
