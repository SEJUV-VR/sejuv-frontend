import { useSyncExternalStore } from "react";
import type { AccessibilitySettings } from "@/types/accessibility";

// Header accessibility bar. Font size and high contrast live on <html>, so every page gets them,
// the 404 (which has no header) included. The choice is saved in localStorage.
const STORAGE_KEY = "sejuv-accessibility";
const MIN_STEP = -1;
const MAX_STEP = 4;
const STEP_PERCENT = 12.5; // 87.5% ... 150% of the browser's font size

const clamp = (step: number) => Math.min(MAX_STEP, Math.max(MIN_STEP, step));

function load(): AccessibilitySettings {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
		return {
			fontStep: Number.isInteger(saved.fontStep) ? clamp(saved.fontStep) : 0,
			highContrast: saved.highContrast === true,
		};
	} catch {
		return { fontStep: 0, highContrast: false };
	}
}

let settings = load();
const listeners = new Set<() => void>();

function apply() {
	const root = document.documentElement;
	root.style.fontSize = `${100 + settings.fontStep * STEP_PERCENT}%`;
	if (settings.highContrast) root.dataset.contrast = "high";
	else root.removeAttribute("data-contrast");
}

// Runs when the module is imported, before React renders: no flash of the default look.
apply();

function change(patch: Partial<AccessibilitySettings>) {
	settings = { ...settings, ...patch };
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
	} catch {
		// Storage blocked (private mode): the choice still works until the page is closed.
	}
	apply();
	for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
	listeners.add(listener);
	return () => {
		listeners.delete(listener);
	};
}

export function useAccessibility() {
	const { fontStep, highContrast } = useSyncExternalStore(
		subscribe,
		() => settings,
	);
	return {
		highContrast,
		canDecrease: fontStep > MIN_STEP,
		canIncrease: fontStep < MAX_STEP,
		decreaseFont: () => change({ fontStep: clamp(fontStep - 1) }),
		increaseFont: () => change({ fontStep: clamp(fontStep + 1) }),
		toggleContrast: () => change({ highContrast: !highContrast }),
	};
}
