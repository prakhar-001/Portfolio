import localFont from "next/font/local";
import { Toaster } from "react-hot-toast";
import NavBar from "@/components/NavBar";
import { person, siteUrl } from "@/data";
import colors from "@/theme";
import "./globals.css";

const geist = localFont({
  src: "./fonts/Geist-latin.woff2",
  variable: "--font-geist",
  weight: "100 900",
  display: "swap",
});

const title = `${person.name} | Full-Stack Developer (Go, Svelte, TypeScript)`;
const description =
  "Prakhar Bhawsar is a full-stack developer from Bhopal, India, building Go microservices, PostgreSQL backends and Svelte web apps at Codesmith. See his work and get in touch.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: person.name,
  authors: [{ name: person.name, url: siteUrl }],
  creator: person.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    firstName: "Prakhar",
    lastName: "Bhawsar",
    url: "/",
    siteName: person.name,
    title,
    description,
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: colors.ground,
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={geist.variable}>
      <body className="bg-ground font-sans text-ink antialiased">
        <NavBar />
        {children}
        <Toaster
          position="top-center"
          containerStyle={{ top: 92 }}
          toastOptions={{
            className: "material",
            style: {
              background: colors.raised,
              color: colors.ink,
              borderRadius: 999,
              padding: "10px 16px",
              fontWeight: 500,
            },
          }}
        />
      </body>
    </html>
  );
}
