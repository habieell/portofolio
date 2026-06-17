import { Space_Grotesk, Manrope, Instrument_Serif } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://habilportofolio.vercel.app"),
  title: "Habil Putra Wardana — Full-Stack Web Developer",
  description:
    "Portfolio of Habil Putra Wardana, a full-stack web developer based in Tangerang, Indonesia. Building dynamic, responsive, and user-centric web & mobile applications.",
  keywords: [
    "Habil Putra Wardana",
    "Full-Stack Developer",
    "Web Developer",
    "Next.js",
    "Golang",
    "Laravel",
    "Indonesia",
  ],
  authors: [{ name: "Habil Putra Wardana" }],
  openGraph: {
    title: "Habil Putra Wardana — Full-Stack Web Developer",
    description:
      "Building dynamic, responsive, and user-centric web & mobile applications.",
    type: "website",
    locale: "en_US",
  },
};

export const viewport = {
  themeColor: "#0b0a09",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${serif.variable}`}
    >
      <body className="grain">{children}</body>
    </html>
  );
}
