"use client";

import { flushSync } from "react-dom";

type StartViewTransition = (callback: () => void) => {
  finished: Promise<void>;
};

type NavDirection = "forward" | "back";

function getStartViewTransition(): StartViewTransition | null {
  if (typeof document === "undefined") return null;

  const maybe = (
    document as Document & {
      startViewTransition?: StartViewTransition;
    }
  ).startViewTransition;

  if (!maybe) return null;
  return maybe.bind(document);
}

export function runViewTransition(update: () => void, direction: NavDirection = "forward") {
  const root = document.documentElement;
  root.dataset.navDirection = direction;

  const startViewTransition = getStartViewTransition();

  if (!startViewTransition) {
    update();
    delete root.dataset.navDirection;
    return;
  }

  const transition = startViewTransition(() => {
    flushSync(update);
  });

  transition.finished.finally(() => {
    delete root.dataset.navDirection;
  });
}
