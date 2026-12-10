import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import AppProvider from "./provider";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const sans = Inter({
	subsets: ["latin"],
	// The optical-size axis gives headings Inter's tighter display cut.
	axes: ["opsz"],
	variable: "--font-sans",
	display: "swap",
});

const title = "Mohit Mehta — Senior Software Engineer";
const description =
	"Mohit Mehta is a senior software engineer. Six years of React, Next.js and TypeScript — checkout flows, billing screens and dashboards, the screens where things actually go wrong. Currently building Saroh, a personal engineering project.";

export const metadata: Metadata = {
	title: {
		default: title,
		template: "%s · Mohit Mehta",
	},
	description,
	applicationName: "Mohit Mehta",
	keywords: [
		"Mohit Mehta",
		"senior software engineer",
		"frontend engineer",
		"software engineer",
		"React developer",
		"Next.js developer",
		"TypeScript",
		"design systems",
		"component architecture",
		"web accessibility",
		"Saroh",
		"software engineer portfolio",
		"hire senior software engineer",
	],
	authors: [{ name: "Mohit Mehta", url: "https://himohit.me" }],
	creator: "Mohit Mehta",
	publisher: "Mohit Mehta",
	alternates: {
		canonical: "/",
	},
	openGraph: {
		title,
		description,
		url: "https://himohit.me",
		siteName: "Mohit Mehta",
		locale: "en_US",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title,
		description,
		creator: "@himohitmehta",
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	metadataBase: new URL("https://himohit.me"),
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="en" suppressHydrationWarning>
			<body
				className={`${sans.variable} font-sans antialiased`}
			>
				<AppProvider>
					<ThemeProvider
						attribute="class"
						defaultTheme="light"
						forcedTheme="light"
						enableSystem
						disableTransitionOnChange
					>
						<SiteHeader />
						{children}
						<SiteFooter />
					</ThemeProvider>
				</AppProvider>
			</body>
		</html>
	);
}
