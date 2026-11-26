import "./globals.css";

import UserNav from "@/components/layout/UserNav";
import SiteFooter from "@/components/layout/SiteFooter";

export const metadata = {
  metadataBase: new URL("https://www.webybuild.com"),

  title: {
    default: "WebyBuild | Website Solutions for Businesses",
    template: "%s | WebyBuild",
  },

  description:
    "WebyBuild helps businesses grow with custom website development, website redesigns, and practical digital solutions that attract customers, save time, and improve business operations.",

  applicationName: "WebyBuild",

  authors: [
    {
      name: "WebyBuild",
      url: "https://www.webybuild.com",
    },
  ],

  creator: "WebyBuild",
  publisher: "WebyBuild",

  keywords: [
    "WebyBuild",
    "website development company",
    "custom website development",
    "business website design",
    "website design and development",
    "website redesign",
    "custom web development",
    "business web solutions",
    "website optimization",
    "web applications",
    "digital solutions for businesses",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "WebyBuild | Website Solutions for Businesses",
    description:
      "Turn your website into a real growth tool. WebyBuild builds custom websites and digital solutions that help businesses attract customers, save time, and grow.",
    url: "https://www.webybuild.com",
    siteName: "WebyBuild",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "WebyBuild | Website Solutions for Businesses",
    description:
      "Build better websites, improve existing ones, and grow your business with WebyBuild.",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf7f2",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-dvh flex-col bg-[#fbf7f2]">
        <UserNav />

        <main className="flex-1">{children}</main>

        <SiteFooter />
      </body>
    </html>
  );
}
