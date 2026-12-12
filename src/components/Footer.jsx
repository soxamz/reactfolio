import { Link } from "@heroui/react";
import { ArrowUpIcon } from "@heroicons/react/24/outline";

export default function Footer() {
  return (
    <footer className="folio-footer">
      <div className="folio-shell footer-content">
        <p>&copy; {new Date().getFullYear()} Sohom Mondal <span> / </span> reactfolio</p>
        <Link href="#top" className="folio-text-link">
          Back to top <ArrowUpIcon className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </footer>
  );
}
