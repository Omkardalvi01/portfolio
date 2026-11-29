"use client";

import { usePokemonThemeChange } from "@/components/PageNavigationContext";

export default function PageBackground() {
  const changeTheme = usePokemonThemeChange();

  return (
    <>
      <button
        type="button"
        data-zekrom
        aria-label="Switch to dark mode with Zekrom"
        title="Zekrom · Dark mode"
        onClick={(event) => changeTheme("dark", event.currentTarget)}
        className="pokemon-theme-button fixed bottom-24 right-4 z-[100] h-20 w-20 sm:right-8 sm:h-32 sm:w-32 lg:right-12"
      >
        <img
          src="/zekrom.gif"
          alt=""
          aria-hidden="true"
          width={128}
          height={128}
          className="h-full w-full object-contain"
          style={{ imageRendering: "pixelated" }}
        />
      </button>
      <button
        type="button"
        data-reshiram
        aria-label="Switch to light mode with Reshiram"
        title="Reshiram · Light mode"
        onClick={(event) => changeTheme("light", event.currentTarget)}
        className="pokemon-theme-button page-background-mirrored fixed bottom-24 left-4 z-[100] h-20 w-20 sm:left-8 sm:h-32 sm:w-32 lg:left-12"
      >
        <img
          src="/reshiram.gif"
          alt=""
          aria-hidden="true"
          width={128}
          height={128}
          className="h-full w-full object-contain"
          style={{ imageRendering: "pixelated" }}
        />
      </button>
    </>
  );
}
