import type { AccessibilitySettings } from "@/types/accessibility";

const STORAGE_KEY = "sejuv-accessibility";
export const MIN_STEP = -1;
export const MAX_STEP = 4;
const STEP_PERCENT = 12.5; // 87.5% ... 150% of the browser's font size

export const clampStep = (step: number) =>
	Math.min(MAX_STEP, Math.max(MIN_STEP, step));

// 100 = the size the browser is set to
export const fontPercent = (step: number) => 100 + step * STEP_PERCENT;

// localStorage can hold anything (old versions, edits by hand): every field is checked.
export function loadSettings(): AccessibilitySettings {
	try {
		const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
		return {
			fontStep: Number.isInteger(saved.fontStep)
				? clampStep(saved.fontStep)
				: 0,
			highContrast: saved.highContrast === true,
		};
	} catch {
		return { fontStep: 0, highContrast: false };
	}
}

export function saveSettings(settings: AccessibilitySettings) {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
	} catch {
		// Storage blocked (private mode): the choice still works until the page is closed.
	}
}

// Font size and high contrast live on <html>, so every page gets them, the 404 included.
export function applySettings(settings: AccessibilitySettings) {
	const root = document.documentElement;
	root.style.fontSize = `${fontPercent(settings.fontStep)}%`;
	if (settings.highContrast) root.dataset.contrast = "high";
	else root.removeAttribute("data-contrast");
}
