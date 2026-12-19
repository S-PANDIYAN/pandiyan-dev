import type { Metadata } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource-variable/caveat";
import "@fontsource-variable/space-grotesk";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./globals.css";
import { profile } from "../data/profile";
const title = `${profile.name} | ${profile.role}`;
const description = `Selected work in AI, machine learning and software engineering from ${profile.location}.`;
export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
