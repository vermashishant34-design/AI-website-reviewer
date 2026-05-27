import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-[color:var(--border)] bg-white">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground font-bold">
                L
              </div>
              <span className="font-display text-lg font-bold text-foreground">
                Lumina<span className="text-primary">AI</span>
              </span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              AI-powered audits for UX, SEO and accessibility.
            </p>
          </div>
          <FooterCol title="Product" links={["Features", "Demo", "Pricing", "Changelog"]} />
          <FooterCol title="Company" links={["About", "Blog", "Contact", "Careers"]} />
          <FooterCol title="Legal" links={["Terms", "Privacy", "Cookies", "Security"]} />
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-[color:var(--border)] pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Lumina AI. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-muted-foreground">
            <a
              href="#"
              aria-label="Twitter"
              className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-[color:var(--muted)] hover:text-foreground"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="GitHub"
              className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-[color:var(--muted)] hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="grid h-8 w-8 place-items-center rounded-full transition hover:bg-[color:var(--muted)] hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-bold text-foreground">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => {
          const href =
            l === "Features"
              ? "/#features"
              : l === "Demo"
                ? "/#demo"
                : l === "Pricing"
                  ? "/#pricing"
                  : "#";
          return (
            <li key={l}>
              <a
                href={href}
                className="text-sm text-muted-foreground transition hover:text-primary"
              >
                {l}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
