import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "4 Royaltees | Premium Custom Apparel Studio",
  description: "Unleash your creativity at 4 Royaltees. Design your own custom apparel, hoodies, and tees with our professional-grade interactive design studio. High-quality prints for kings and queens.",
  keywords: ["custom apparel", "design your own hoodie", "4 royaltees", "custom t-shirts", "premium apparel studio"],
  authors: [{ name: "4 Royaltees Team" }],
  openGraph: {
    title: "4 Royaltees | Design Your Custom Apparel",
    description: "Create your legacy with 4 Royaltees. High-quality custom clothing for kings and queens.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
