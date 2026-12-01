import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { SWRProvider } from "./SWRProvider";
import "./globals.css";

const heading = Bricolage_Grotesque({
	variable: "--font-heading",
	subsets: ["latin"],
});

const body = Figtree({
	variable: "--font-body",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: { default: "PlayLog", template: "%s | PlayLog" },
	description: "El marcador de nuestras noches de juegos",
};

export const viewport: Viewport = {
	themeColor: "#1e5245",
	viewportFit: "cover",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="es">
			<body className={`${heading.variable} ${body.variable} antialiased`}>
				<SWRProvider>{children}</SWRProvider>
			</body>
		</html>
	);
}
