"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BriefcaseBusiness, Code2, Moon, Sun, UserRound } from "lucide-react";
import { useNavbarNavigation } from "@/components/PageNavigationContext";
import { useEffect, useState } from "react";

const navigation = [
  { href: "/", label: "Home", Icon: UserRound },
  { href: "/projects", label: "Projects", Icon: Code2 },
  { href: "/experience", label: "Work Experience", Icon: BriefcaseBusiness },
  // { href: "/side-quests", label: "Side Quests", Icon: Compass },
];

export default function Navbar() {
  const pathname = usePathname();
  const navigate = useNavbarNavigation();
  const activeIndex = navigation.findIndex(({ href }) => href === pathname);
  const [isLight, setIsLight] = useState(false);

  useEffect(() => {
    setIsLight(document.documentElement.dataset.theme === "light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = isLight ? "dark" : "light";
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // Theme still works for this page view when storage is unavailable.
    }
    setIsLight(nextTheme === "light");
  };

  return (
    <div className="pointer-events-none fixed bottom-0 left-0 z-50 w-full">
      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-background to-transparent" />

      <div className="relative mb-6 flex justify-center">
        <nav
          aria-label="Main navigation"
          className="pointer-events-auto rounded-full border border-border bg-card px-2 py-2 shadow-lg"
        >
          <div className="relative flex items-center">
            {activeIndex >= 0 && (
              <span
                aria-hidden="true"
                className="navbar-active-indicator absolute left-0 top-0 h-10 w-14 rounded-full bg-secondary"
                style={{ transform: `translateX(${activeIndex * 64}px)` }}
              />
            )}

            {navigation.map(({ href, label, Icon }, index) => {
              const isActive = pathname === href;

              return (
                <div className="relative flex items-center" key={href}>
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="w-2 text-center text-sm text-muted-foreground"
                    >
                      |
                    </span>
                  )}
                  <Link
                    href={href}
                    aria-label={label}
                    aria-current={isActive ? "page" : undefined}
                    onClick={(event) => {
                      if (
                        event.defaultPrevented ||
                        event.button !== 0 ||
                        event.metaKey ||
                        event.ctrlKey ||
                        event.shiftKey ||
                        event.altKey
                      ) {
                        return;
                      }

                      event.preventDefault();
                      navigate(href);
                    }}
                    className={`relative z-10 flex h-10 w-14 items-center justify-center transition-colors duration-200 ${
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    <Icon aria-hidden="true" size={20} />
                  </Link>
                </div>
              );
            })}
          </div>
        </nav>
      </div>
      <button
        type="button"
        onClick={toggleTheme}
        aria-label={`Switch to ${isLight ? "dark" : "light"} mode`}
        aria-pressed={isLight}
        title={`Switch to ${isLight ? "dark" : "light"} mode`}
        className="pointer-events-auto fixed right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full border border-border bg-card text-muted-foreground shadow-lg transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:right-8 sm:top-8"
      >
        {isLight ? <Moon aria-hidden="true" size={19} /> : <Sun aria-hidden="true" size={19} />}
      </button>
    </div>
  );
}
