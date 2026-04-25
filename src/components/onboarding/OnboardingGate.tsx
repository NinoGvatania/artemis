"use client";
import { useEffect, useState } from "react";
import { OnboardingModal } from "./OnboardingModal";

const STORAGE_KEY = "athena.onboarding.done";

export function OnboardingGate() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.localStorage.getItem(STORAGE_KEY)) {
      setOpen(true);
    }
  }, []);

  return (
    <OnboardingModal
      open={open}
      onClose={() => {
        window.localStorage.setItem(STORAGE_KEY, "1");
        setOpen(false);
      }}
    />
  );
}
