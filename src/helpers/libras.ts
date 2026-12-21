// VLibras: the Brazilian government's Libras translator widget. It is loaded on the first click,
// so a visitor who never uses it downloads nothing from vlibras.gov.br.
const APP_URL = "https://vlibras.gov.br/app";

declare global {
	interface Window {
		VLibras?: { Widget: new (appUrl: string) => unknown };
	}
}

let loading: Promise<void> | undefined;

function loadWidget() {
	loading ??= new Promise<void>((resolve, reject) => {
		const script = document.createElement("script");
		script.src = `${APP_URL}/vlibras-plugin.js`;
		script.onload = () => {
			if (!window.VLibras) return reject(new Error("VLibras not available"));
			new window.VLibras.Widget(APP_URL);
			resolve();
		};
		script.onerror = () => {
			// Allow a new try on the next click (offline, blocked by an extension...).
			loading = undefined;
			script.remove();
			reject(new Error("VLibras failed to load"));
		};
		document.body.append(script);
	});
	return loading;
}

// Opens the widget by clicking its own floating button. shortcut: the widget has no API, so this
// reaches into its shadow DOM; if a VLibras update renames the button, the widget still loads and
// its own button works, only this header button stops opening it.
export async function openLibras() {
	await loadWidget();
	document
		.querySelector("#vlibras-access-wrapper")
		?.shadowRoot?.querySelector<HTMLElement>("#vlibras-button")
		?.click();
}
