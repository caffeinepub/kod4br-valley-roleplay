import { Link } from "@tanstack/react-router";
import { Shield } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer className="border-t border-border/50 bg-card/50 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src="/assets/generated/logo-badge-transparent.dim_200x200.png"
                alt="K4B"
                className="w-8 h-8 object-contain"
              />
              <span className="font-display font-700 text-lg">
                <span className="text-gradient-gold">Kod4Br</span>
                <span className="text-muted-foreground ml-1 text-sm">
                  Valley Roleplay
                </span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
              San Andreas' most immersive roleplay community. Join thousands of
              players shaping the story of Valley City.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-display font-600 text-sm text-foreground mb-3 uppercase tracking-wider">
              Navigate
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Home", to: "/" },
                { label: "Staff Team", to: "/staff" },
                { label: "Departments", to: "/departments" },
                { label: "Calendar", to: "/calendar" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    data-ocid="nav.link"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display font-600 text-sm text-foreground mb-3 uppercase tracking-wider">
              Community
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Community Guidelines", to: "/guidelines" },
                { label: "Apply Now", to: "/apply" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    data-ocid="nav.link"
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border/50 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            &copy; {year} Kod4Br Valley Roleplay. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Built with ❤️ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
