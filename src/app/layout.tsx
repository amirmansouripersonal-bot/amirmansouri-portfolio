import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const arad = localFont({
  src: "./fonts/AradVF.woff2",
  variable: "--font-sans",
  display: "swap",
  weight: "100 900",
});

const ario = localFont({
  src: "./fonts/Ario.woff2",
  variable: "--font-display",
  display: "swap",
  weight: "400",
});

const boot = `
try {
  var theme = localStorage.getItem("theme");
  if (theme !== "light" && theme !== "dark") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.theme = theme;
  var path = location.pathname;
  var english = path === "/en" || path.indexOf("/en/") === 0;
  document.documentElement.lang = english ? "en" : "fa";
  document.documentElement.dir = english ? "ltr" : "rtl";
  document.documentElement.dataset.sidebar = localStorage.getItem("sidebar") === "collapsed" ? "collapsed" : "open";
} catch (e) {}
`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Amir Mansouri",
  description: "Product Manager at TomanCash, Business School Manager at Academy Hamrah Aval, and co-founder of Talentaz.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${arad.variable} ${ario.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body className={arad.className}>{children}</body>
    </html>
  );
}
