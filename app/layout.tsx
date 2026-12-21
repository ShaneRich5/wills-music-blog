import type { Metadata } from "next";
import { Poppins, Ultra } from "next/font/google";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

// Every page is built ahead of time, so the site costs nothing to serve per request.
export const ensureStatic = "navigation";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin"],
});

const ultra = Ultra({
  variable: "--font-ultra",
  weight: "400",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${ultra.variable} h-full antialiased`}
    >
      {/* Browser extensions such as Grammarly add attributes to <body> before React loads. */}
      <body
        className="flex min-h-full flex-col bg-page font-sans text-ink"
        suppressHydrationWarning
      >
        <Header />
        <main className="flex flex-1 flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
