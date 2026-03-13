import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { LogIn, LogOut, Menu, Settings, Shield, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useIsAdmin } from "../hooks/useQueries";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Staff", to: "/staff" },
  { label: "Departments", to: "/departments" },
  { label: "Calendar", to: "/calendar" },
  { label: "Guidelines", to: "/guidelines" },
  { label: "Apply", to: "/apply" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const { data: isAdmin } = useIsAdmin();
  const isLoggedIn = loginStatus === "success" && !!identity;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          data-ocid="nav.link"
          className="flex items-center gap-2.5 group"
        >
          <img
            src="/assets/generated/logo-badge-transparent.dim_200x200.png"
            alt="K4B Shield"
            className="w-8 h-8 object-contain"
          />
          <span className="font-display font-700 text-lg leading-tight">
            <span className="text-gradient-gold">Kod4Br</span>
            <span className="text-foreground/80 ml-1 text-sm font-400">
              Valley RP
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                data-ocid="nav.link"
                className={`px-4 py-2 rounded-md text-sm font-500 transition-colors ${
                  active
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link to="/admin" data-ocid="nav.link">
              <Button variant="ghost" size="sm" className="gap-1.5 text-gold">
                <Settings className="w-3.5 h-3.5" />
                Admin
              </Button>
            </Link>
          )}
        </div>

        {/* Auth + Mobile Toggle */}
        <div className="flex items-center gap-2">
          {isLoggedIn ? (
            <Button
              variant="ghost"
              size="sm"
              onClick={clear}
              data-ocid="nav.button"
              className="hidden md:flex gap-1.5 text-muted-foreground hover:text-destructive"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={login}
              data-ocid="nav.button"
              disabled={loginStatus === "logging-in"}
              className="hidden md:flex gap-1.5 bg-primary hover:bg-primary/90"
            >
              <LogIn className="w-3.5 h-3.5" />
              Login
            </Button>
          )}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
            onClick={() => setMobileOpen((v) => !v)}
            data-ocid="nav.toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl"
          >
            <div className="px-4 py-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  data-ocid="nav.link"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-md text-sm font-500 text-muted-foreground hover:text-foreground hover:bg-secondary"
                >
                  {link.label}
                </Link>
              ))}
              {isAdmin && (
                <Link
                  to="/admin"
                  data-ocid="nav.link"
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-2.5 rounded-md text-sm font-500 text-gold hover:bg-secondary"
                >
                  Admin Panel
                </Link>
              )}
              <div className="pt-2 border-t border-border/50">
                {isLoggedIn ? (
                  <button
                    type="button"
                    onClick={() => {
                      clear();
                      setMobileOpen(false);
                    }}
                    data-ocid="nav.button"
                    className="w-full text-left px-4 py-2.5 rounded-md text-sm text-muted-foreground hover:text-destructive hover:bg-secondary"
                  >
                    Logout
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      login();
                      setMobileOpen(false);
                    }}
                    data-ocid="nav.button"
                    className="w-full text-left px-4 py-2.5 rounded-md text-sm text-primary hover:bg-secondary"
                  >
                    Login with Internet Identity
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
