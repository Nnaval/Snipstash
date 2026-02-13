import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeScript } from "@/components/ThemeScript";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    default: "SnipStash - Your Code Snippets, Organized",
    template: "%s | SnipStash",
  },
  description:
    "Save, tag, and find your code snippets in seconds. A code snippet manager built for developers.",
  metadataBase: new URL(process.env.AUTH_URL || "http://localhost:3000"),
  openGraph: {
    title: "SnipStash - Your Code Snippets, Organized",
    description:
      "Save, tag, and find your code snippets in seconds. A code snippet manager built for developers.",
    siteName: "SnipStash",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SnipStash - Your Code Snippets, Organized",
    description:
      "Save, tag, and find your code snippets in seconds. A code snippet manager built for developers.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
