import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SoterCare | Advanced Elderly Care Monitoring",
  description: "Revolutionary monitoring system with wrist and thigh bands for vital signs and motion detection.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${outfit.variable} antialiased bg-white text-secondary-blue`}
      >
        {children}
      </body>
    </html>
  );
}
