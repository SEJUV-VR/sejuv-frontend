import { useSyncExternalStore } from "react";
import {
	applySettings,
	clampStep,
	loadSettings,
	MAX_STEP,
	MIN_STEP,
	saveSettings,
} from "@/helpers/accessibility";
import type { AccessibilitySettings } from "@/types/accessibility";

// Header accessibility bar. One shared store, so every component (and the 404, which has no
// header) sees the same choice. The helpers do the reading, saving and applying.
let settings = loadSettings();
const listeners = new Set<() => void>();

// Runs when the module is imported, before React renders: no flash of the default look.
applySettings(settings);

function change(patch: Partial<AccessibilitySettings>) {
	settings = { ...settings, ...patch };
	saveSettings(settings);
	applySettings(settings);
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
		decreaseFont: () => change({ fontStep: clampStep(fontStep - 1) }),
		increaseFont: () => change({ fontStep: clampStep(fontStep + 1) }),
		toggleContrast: () => change({ highContrast: !highContrast }),
	};
}
