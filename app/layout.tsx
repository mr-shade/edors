import "./globals.css";
import React, { ReactNode } from "react";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const syne = Inter({
    subsets: ["latin"],
    display: "block",
    weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
    metadataBase: new URL("https://edors.surge.sh/"),
    title: "edors | Precision Digital Marketing & Growth Agency",
    description:
    "edors is a premium, data-driven digital marketing and growth agency that amplifies your digital footprint and scales your brand through technical innovation and creative strategy.",
    generator: "Next.js",
    applicationName: "edors",
    keywords: [
        "edors",
        "marketing agency",
        "growth agency",
        "digital marketing",
        "creative agency",
        "performance marketing",
        "conversion rate optimization",
        "brand scaling",
        "startups",
        "nextjs marketing",
        "creative developer marketing",
        "conversion engineering"
    ],
    colorScheme: "dark",
    openGraph: {
        title: "edors | Precision Digital Marketing & Growth Agency",
        description:
      "edors is a premium, data-driven digital marketing and growth agency that amplifies your digital footprint and scales your brand through technical innovation and creative strategy.",
        url: "https://edors.surge.sh/",
        siteName: "edors.surge.sh",
        images: [
            {
                url: "./public/metadata.jpg",
                width: 1200,
                height: 630,
                alt: "edors | Precision Digital Marketing & Growth Agency",
            },
        ],
        locale: "en-US",
        type: "website",
    },
    twitter: {
        card: "summary_large_image",
        title: "edors | Precision Digital Marketing & Growth Agency",
        description:
      "edors is a premium, data-driven digital marketing and growth agency that amplifies your digital footprint and scales your brand through technical innovation and creative strategy.",
        creator: "@edors",
        creatorId: "0000000000",
        images: ["./public/metadata.jpg"],
    },
    robots: {
        index: true,
        follow: true,
        nocache: false,
        googleBot: {
            index: true,
            follow: false,
            noimageindex: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    category: "technology",
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
    return (
        <html lang="en">
            <body
                className={`${syne.className} scroll-smooth scrollbar-none scrollbar-track-[#0E1016] scrollbar-thumb-[#212531]`}
            >
                {children}
            </body>
        </html>
    );
}
