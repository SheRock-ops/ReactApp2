import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./globals.css";

import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NYC UNBOUND | The Ultimate City Experience",
  description:
    "Beyond the Skyline. Discover the Extraordinary. Explore iconic landmarks, vibrant neighborhoods, hidden gems, and unforgettable experiences across New York City's five boroughs.",
  keywords: [
    "New York City",
    "NYC Unbound",
    "NYC Attractions",
    "Travel",
    "Tourism",
    "Manhattan",
    "Brooklyn",
    "Queens",
    "The Bronx",
    "Staten Island",
  ],
  authors: [
    {
      name: "Sheila Mae Dalisay-Duremdes",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${playfairDisplay.variable}`}
      >
        <Header />

        <Breadcrumbs />

        {children}

        <Footer />
      </body>
    </html>
  );
}