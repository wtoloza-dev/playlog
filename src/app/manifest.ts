import type { MetadataRoute } from "next";

/** Lets the app be added to the phone's home screen. */
export default function manifest(): MetadataRoute.Manifest {
	return {
		name: "PlayLog",
		short_name: "PlayLog",
		start_url: "/plays",
		display: "standalone",
		background_color: "#ecf1ee",
		theme_color: "#1e5245",
		icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
	};
}
