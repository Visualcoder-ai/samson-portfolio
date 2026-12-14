import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./output.css";

const googleSans = localFont({
  src: [
    {
      path: "../fonts/GoogleSans-Variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../fonts/GoogleSans-Italic-Variable.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-google-sans",
  display: "swap",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "../fonts/JetBrainsMono-Variable.woff2",
      weight: "100 800",
      style: "normal",
    },
  ],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
};

export const metadata: Metadata = {
  title: "Samson Baraka — Civil Engineer & Technology Leader",
  description:
    "Civil Engineering student and technology project leader with experience coordinating teams, supporting web application development, IoT, AI, and STEM initiatives.",
  metadataBase: new URL("https://samsonbaraka.dev"),
  openGraph: {
    title: "Samson Baraka — Civil Engineer & Technology Leader",
    description:
      "Civil Engineering student and technology project leader with experience in AI, IoT, and STEM education.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${googleSans.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased text-[var(--ink)] bg-[var(--paper)] selection:bg-[var(--ink)] selection:text-[var(--paper)]">
        {children}
      </body>
    </html>
  );
}
