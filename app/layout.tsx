import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "LUME STUDIO — Creative Digital Agency",
  description:
    "LUME STUDIO is a creative digital agency shaping brands, websites, and immersive digital experiences.",
  icons: {
    icon: "/lume-mark.webp",
    shortcut: "/lume-mark.webp",
    apple: "/lume-mark.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
