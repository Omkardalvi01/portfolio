"use client";

import { createContext, useContext } from "react";

export type NavigateFromNavbar = (href: string) => void;

export const PageNavigationContext =
  createContext<NavigateFromNavbar | null>(null);

export type ChangeThemeFromPokemon = (
  theme: "light" | "dark",
  origin: HTMLElement,
) => void;

export const ThemeTransitionContext =
  createContext<ChangeThemeFromPokemon | null>(null);

export function useNavbarNavigation() {
  const navigate = useContext(PageNavigationContext);

  if (!navigate) {
    throw new Error("useNavbarNavigation must be used inside PageTransition");
  }

  return navigate;
}

export function usePokemonThemeChange() {
  const changeTheme = useContext(ThemeTransitionContext);

  if (!changeTheme) {
    throw new Error("usePokemonThemeChange must be used inside PageTransition");
  }

  return changeTheme;
}
