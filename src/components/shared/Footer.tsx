import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
        <p className="text-center text-sm text-muted-foreground sm:text-left">
          © {currentYear} Binayek Banstola. All rights reserved.
        </p>
        <nav aria-label="Social links" className="flex items-center gap-5">
          <Link
            href="https://github.com/Binayek"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Github aria-hidden="true" className="h-4 w-4" />
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/binayek-banstola-675792455"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Linkedin aria-hidden="true" className="h-4 w-4" />
            LinkedIn
          </Link>
          <a
            href="mailto:binayekbanstola20o5@gmail.com"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Mail aria-hidden="true" className="h-4 w-4" />
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}