import type { Metadata } from "next";
import { Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const shanti = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-shanti",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shanti Holistic Wellness Lombok",
  description:
    "Private yoga, Reiki, sound healing, cacao journeys and sound training in Lombok with Krisna Dewi.",
  icons: { icon: "/images/shanti-logo.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={shanti.variable}>{children}</body>
    </html>
  );
}
