import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Roshan Engineering Works — Steel Doors, Windows, Gates & Fabrication",
  description:
    "Custom steel doors, windows, sliding gates, SS handrails, shutters, and roofing crafted by Roshan Engineering Works.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} scroll-smooth antialiased`}
    >
      <body className="bg-white text-ink font-sans min-h-screen w-full overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
