import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter, Plus_Jakarta_Sans } from "next/font/google";
import {
	ClerkProvider,
	SignInButton,
	SignUpButton,
	SignedIn,
	SignedOut,
	UserButton,
} from "@clerk/nextjs";
import "./globals.css";

// Body font - highly readable
const inter = Inter({
	variable: "--font-inter",
	subsets: ["latin"],
	display: "swap",
  });
  
  // Heading font - modern, friendly geometric
  const plusJakarta = Plus_Jakarta_Sans({
	variable: "--font-plus-jakarta",
	subsets: ["latin"],
	display: "swap",
	weight: ["500", "600", "700", "800"],
  });
  
  // Mono font for code
  const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
	display: "swap",
  });
  

export const metadata: Metadata = {
	title: {
		default: "NestWell | Find Your Perfect Home",
		template: "%s | NestWell",
	},
	description:
		"NestWell is your trusted real estate platform for buying, selling, and renting properties. Browse thousands of listings, connect with top agents, and find your dream home today.",
	keywords: [
		"real estate",
		"homes for sale",
		"property listings",
		"buy home",
		"sell home",
		"rent property",
		"NestWell",
		"apartments",
		"houses",
		"real estate agents",
	],
	authors: [{ name: "NestWell" }],
	creator: "NestWell",
	publisher: "NestWell",
	applicationName: "NestWell",
	openGraph: {
		type: "website",
		locale: "en_US",
		siteName: "NestWell",
		title: "NestWell | Find Your Perfect Home",
		description:
			"Discover your dream property with NestWell. Browse verified listings, connect with trusted agents, and make your next move with confidence.",
	},
	twitter: {
		card: "summary_large_image",
		title: "NestWell | Find Your Perfect Home",
		description:
			"Discover your dream property with NestWell. Browse verified listings, connect with trusted agents, and make your next move with confidence.",
	},
	robots: {
		index: true,
		follow: true,
	},
};
export const viewport: Viewport = {
	themeColor: [
	  { media: "(prefers-color-scheme: light)", color: "#FBF9F6" },
	  { media: "(prefers-color-scheme: dark)", color: "#2D2824" },
	],
	width: "device-width",
	initialScale: 1,
  };

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<ClerkProvider>
			<html lang="en">
				<body
					className={`${inter.variable} ${plusJakarta.variable} ${geistMono.variable} font-body antialiased`}
				>
					{children}
				</body>
			</html>
		</ClerkProvider>
	);
}
