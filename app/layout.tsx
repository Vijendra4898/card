import { Rozha_One, Hind } from "next/font/google";
import "./globals.css";
const display = Rozha_One({ weight: "400", subsets: ["devanagari", "latin"], variable: "--display" });
const body = Hind({ weight: ["400", "600"], subsets: ["devanagari", "latin"], variable: "--body" });
export const metadata = { title: "शाही विवाह निमंत्रण" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="hi" className={`${display.variable} ${body.variable}`}><body>{children}</body></html>;
}
