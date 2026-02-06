import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, User, Moon, Sun, ChevronDown, LogOut } from "lucide-react";
import { clearProfile } from "../lib/storage";

type ThemeMode = "light" | "dark";

function applyTheme(next: ThemeMode) {
  const root = document.documentElement;
  if (next === "dark") root.classList.add("dark");
  else root.classList.remove("dark");
  localStorage.setItem("cocon_theme", next);
}

function getSavedTheme(): ThemeMode {
  const saved = localStorage.getItem("cocon_theme") as ThemeMode | null;
  return saved ?? "light";
}

type AppShellProps = React.PropsWithChildren<{
  showTopBar?: boolean;
  showUserMenu?: boolean;
  showHome?: boolean;
  showDecor?: boolean;
}>;

export default function AppShell({
  children,
  showTopBar = true,
  showUserMenu = true,
  showHome = true,
  showDecor = true,
}: AppShellProps) {
  const nav = useNavigate();
  const [theme, setTheme] = useState<ThemeMode>("light");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const saved = getSavedTheme();
    setTheme(saved);
    applyTheme(saved);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    applyTheme(next);
  };

  const logout = () => {
    clearProfile();
    setMenuOpen(false);
    nav("/");
  };

  return (
    <div className="min-h-screen relative overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Décor Canva */}
      {showDecor && (
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -top-24 -left-24 h-[320px] w-[320px] rounded-full blur-3xl opacity-30 bg-gradient-to-br from-pink-400 to-purple-500 dark:opacity-20" />
          <div className="absolute -bottom-28 -right-28 h-[360px] w-[360px] rounded-full blur-3xl opacity-30 bg-gradient-to-br from-sky-400 to-emerald-400 dark:opacity-20" />

          <svg
            className="absolute top-0 left-0 right-0 opacity-[0.08] dark:opacity-[0.06]"
            viewBox="0 0 1440 260"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 120C120 80 240 80 360 120C480 160 600 160 720 120C840 80 960 80 1080 120C1200 160 1320 160 1440 120V0H0V120Z"
              fill="currentColor"
              className="text-slate-900 dark:text-white"
            />
          </svg>
        </div>
      )}

      {/* TOP BAR */}
      {showTopBar && (
        <div className="relative z-30">
          <div className="sticky top-0">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4">
              <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur shadow-sm px-3 sm:px-4 py-2.5 flex items-center justify-between">
                {/* Gauche */}
                <div className="flex items-center gap-3">
                  {showHome && (
                    <button
                      onClick={() => nav("/portal")}
                      className="h-11 w-11 rounded-2xl flex items-center justify-center hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white"
                      aria-label="Accueil"
                      title="Accueil"
                    >
                      <Home size={20} />
                    </button>
                  )}

                  <div className="leading-tight">
                    <div className="text-slate-900 dark:text-white font-bold tracking-tight">
                      COCON
                    </div>
                    <div className="text-[12px] sm:text-sm text-slate-500 dark:text-slate-300">
                      Soyez-vous chez vous
                    </div>
                  </div>
                </div>

                {/* Menu */}
                {showUserMenu && (
                  <div className="relative" ref={menuRef}>
                    <button
                      onClick={() => setMenuOpen((v) => !v)}
                      className="h-11 px-3 rounded-2xl flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white"
                      aria-label="Menu"
                      title="Menu"
                    >
                      <User size={18} />
                      <ChevronDown size={16} className="opacity-70" />
                    </button>

                    {menuOpen && (
                      <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg p-2">
                        <button
                          onClick={() => {
                            setMenuOpen(false);
                            nav("/profile");
                          }}
                          className="w-full text-left rounded-xl px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white"
                        >
                          Modifier mon profil
                        </button>

                        <button
                          onClick={() => {
                            toggleTheme();
                            setMenuOpen(false);
                          }}
                          className="w-full text-left rounded-xl px-3 py-2 flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white"
                        >
                          {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                          {theme === "dark" ? "Mode clair" : "Mode sombre"}
                        </button>

                        <button
                          onClick={logout}
                          className="w-full text-left rounded-xl px-3 py-2 flex items-center gap-2 hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400"
                        >
                          <LogOut size={18} />
                          Se déconnecter
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Menu flottant (Landing/Signup) */}
      {!showTopBar && showUserMenu && (
        <div className="absolute top-4 right-4 z-40" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="h-11 px-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/70 backdrop-blur shadow-sm flex items-center gap-2 text-slate-900 dark:text-white"
            aria-label="Menu"
            title="Menu"
          >
            <User size={18} />
            <ChevronDown size={16} className="opacity-70" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-60 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-lg p-2">
              <button
                onClick={() => {
                  toggleTheme();
                  setMenuOpen(false);
                }}
                className="w-full text-left rounded-xl px-3 py-2 flex items-center gap-2 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-900 dark:text-white"
              >
                {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                {theme === "dark" ? "Mode clair" : "Mode sombre"}
              </button>

              <button
                onClick={logout}
                className="w-full text-left rounded-xl px-3 py-2 flex items-center gap-2 hover:bg-red-50 dark:hover:bg-red-950/40 text-red-600 dark:text-red-400"
              >
                <LogOut size={18} />
                Se déconnecter
              </button>
            </div>
          )}
        </div>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
