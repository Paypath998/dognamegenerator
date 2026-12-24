import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { StructuredData } from "@/components/structured-data";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { socialMetadata } from "@/lib/social-metadata";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dognamegenerator.online"),
  applicationName: "Dog Name Generator",
  title: {
    default: "Dog Name Generator | DogNameGen",
    template: "%s | DogNameGen",
  },
  description:
    "Browse dog-name ideas with practical filters and original naming guidance. Save favorites in your browser and choose a name that feels right.",
  ...socialMetadata({
    title: "Dog Name Generator | DogNameGen",
    description:
      "Browse dog-name ideas with practical filters and original naming guidance. Save favorites in your browser and choose a name that feels right.",
    path: "/",
    imageKind: "home",
  }),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className={poppins.variable} lang="en">
      <body>
        <div className="site-shell">
          <SiteHeader />
          <main className="site-main">{children}</main>
          <SiteFooter />
        </div>
        <StructuredData data={[websiteSchema(), organizationSchema()]} />
      </body>
    </html>
  );
}
