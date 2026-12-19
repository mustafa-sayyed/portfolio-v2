import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Mustafa Sayyed - Full Stack Developer",
	description:
		"Hey, I'm Mustafa Sayyed. I build scalable web apps, backend systems, and AI-powered tools. 20 • Full Stack Developer • Open Source Contributor.",
	metadataBase: new URL("https://mustafasayyed.tech"),
	openGraph: {
		title: "Mustafa Sayyed - Full Stack Developer",
		description:
			"I build scalable web apps, backend systems, and AI-powered tools.",
		url: "https://mustafasayyed.tech",
		siteName: "Mustafa Sayyed",
		type: "website",
		locale: "en_US",
		images: [
			{
				url: "https://mustafasayyed.tech/og.png",
				width: 1200,
				height: 630,
				alt: "Mustafa Sayyed - Full Stack Developer",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		title: "Mustafa Sayyed - Full Stack Developer",
		description:
			"I build scalable web apps, backend systems, and AI-powered tools.",
		images: "https://mustafasayyed.tech/og.png",
		site: "https://mustafasayyed.tech",
		creator: "@_sayyed_mustafa",
	},
	robots: {
		index: true,
		follow: true,
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
			suppressHydrationWarning
		>
			<body className="min-h-full flex flex-col">
				<Providers>{children}</Providers>
			</body>
		</html>
	);
}
