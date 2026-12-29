import type { Metadata } from "next";
import "./globals.css";
import { getSingleton } from "@/lib/cms";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const home = await getSingleton("green_leaf_plants_2_home_page");
  return {
    title: home.hero_title ?? undefined,
    description: home.welcome_line ?? undefined,
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const home = await getSingleton("green_leaf_plants_2_home_page");
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SiteHeader name={home.hero_title ?? ""} />
        <main>{children}</main>
        <SiteFooter phone={home.footer_phone ?? ""} address={home.footer_address ?? ""} />
      </body>
    </html>
  );
}
