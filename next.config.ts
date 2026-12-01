import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	images: {
		remotePatterns: [
			{ protocol: "https", hostname: "*.googleusercontent.com" },
			{ protocol: "https", hostname: "cf.geekdo-images.com" },
		],
	},
	async redirects() {
		// The two list screens were merged into the stats overview.
		return ["games", "players"].map((list) => ({
			source: `/plays/stats/${list}`,
			destination: "/plays/stats",
			permanent: false,
		}));
	},
};

export default nextConfig;
