import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import Script from "next/script";
import { headers } from "next/headers";
export const metadata = {
  title: {
    default: "RecipeStack",
    template: "%s | RecipeStack",
  },
  description:
    "RecipeStack is a modern recipe app built with Next.js featuring authentication, likes, and optimistic UI.",
  keywords: ["recipes", "next.js", "food app", "paneer recipes"],
  authors: [{ name: "Nikunj" }],
  creator: "Nikunj",
  metadataBase: new URL("http://localhost:3000"),

  openGraph: {
    title: "RecipeStack",
    description:
      "Discover and like delicious recipes built with Next.js App Router.",
    url: "http://localhost:3000",
    siteName: "RecipeStack",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "RecipeStack Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  robots: {
    index: true,
    follow: true,
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});


export default async function RootLayout({ children }) {
 const nonce= ((await headers()).get("x-nonce"));
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>{children}</Providers>
        <Script nonce={nonce}> console.log("CSP Working")</Script>
        
      </body>
    </html>
  );
}
