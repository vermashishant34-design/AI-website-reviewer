import { Github, Twitter, Linkedin, Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-border/50">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-[image:var(--gradient-primary)]">
                <Sparkles className="h-4 w-4 text-primary-foreground" />
              </div>
              <span className="font-display font-semibold">AI Website Reviewer</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-muted-foreground">
              AI-powered audits for UX, SEO, and accessibility — in seconds.
            </p>
          </div>
          <FooterCol title="Product" links={["Features", "Demo", "Pricing", "Changelog"]} />
          <FooterCol title="Company" links={["About", "Blog", "Contact", "Careers"]} />
          <FooterCol title="Legal" links={["Terms", "Privacy", "Cookies", "Security"]} />
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">© {new Date().getFullYear()} AI Website Reviewer. All rights reserved.</p>
          <div className="flex items-center gap-3 text-muted-foreground">
            <a href="#" className="transition hover:text-foreground"><Twitter className="h-4 w-4" /></a>
            <a href="#" className="transition hover:text-foreground"><Github className="h-4 w-4" /></a>
            <a href="#" className="transition hover:text-foreground"><Linkedin className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h4 className="text-sm font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2">
        {links.map((l) => (
          <li key={l}><a href="#" className="text-sm text-muted-foreground transition hover:text-foreground">{l}</a></li>
        ))}
      </ul>
    </div>
  );
}
