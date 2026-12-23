import { control, divIcon, map, marker, tileLayer } from "leaflet";
import "leaflet/dist/leaflet.css";

// Av. Paulo de Frontin, 457 (from the Google Maps listing of the SEJUV): [lat, lon].
const SEJUV: [number, number] = [-22.5076539, -44.0933758];
// The limits of the municipality (IBGE, code 3306305) with a small margin: [south, west], [north, east].
const CITY_BOUNDS: [number, number][] = [
	[-22.65, -44.17],
	[-22.4, -43.99],
];
// The zoom at which the city is about as wide as the map of the Contato page.
const CITY_ZOOM = 12;

// The "location" icon, filled so it stands out on the map. Its tip is at 22/24 of the height.
const pin = divIcon({
	className: "",
	iconSize: [48, 48],
	iconAnchor: [24, 44],
	html: `<svg viewBox="0 0 24 24" aria-hidden="true" class="fill-fundo-acao stroke-borda-inversa"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5" class="fill-borda-inversa"/></svg>`,
});

// Draws a map in `container` that opens on the SEJUV and cannot leave Volta Redonda. Use it as a
// ref: React runs the returned cleanup.
export function showCityMap(container: HTMLElement) {
	const cityMap = map(container, {
		center: SEJUV,
		zoom: 16,
		minZoom: CITY_ZOOM,
		maxBounds: CITY_BOUNDS,
		// 1 = a hard edge: the map does not slide past the limits and bounce back.
		maxBoundsViscosity: 1,
		zoomControl: false,
	});
	control
		.zoom({ zoomInTitle: "Aproximar o mapa", zoomOutTitle: "Afastar o mapa" })
		.addTo(cityMap);
	// OpenStreetMap requires its credit; the one Leaflet adds (with a flag) is optional.
	cityMap.attributionControl.setPrefix(false);
	tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
		attribution:
			'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
	}).addTo(cityMap);
	// Not a button: the address is in the card above the map.
	marker(SEJUV, { icon: pin, interactive: false, keyboard: false }).addTo(
		cityMap,
	);

	// Leaflet only follows the window size, but A−/A+ and the form next to it also resize the map.
	const observer = new ResizeObserver(() => cityMap.invalidateSize());
	observer.observe(container);

	return () => {
		observer.disconnect();
		cityMap.remove();
	};
}
