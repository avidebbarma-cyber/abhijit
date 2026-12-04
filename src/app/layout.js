import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { getSettings } from "@/lib/settings";

const display = Bricolage_Grotesque({ subsets: ["latin"], weight: ["500", "700", "800"], variable: "--font-display" });
const body = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body" });

export async function generateMetadata() {
  const s = await getSettings();
  return {
    title: { default: `${s.brand} | Live, hands-on AI Product Management course`, template: `%s · ${s.brand}` },
    description:
      "An 8-week live cohort for PMs moving into AI and professionals moving into product management. Build real AI products every week.",
  };
}

// Sets the saved theme before the page paints, so there's no flash.
const themeScript = `try{var t=JSON.parse(localStorage.getItem("aipm:theme")||'"system"');if(t!=="system")document.documentElement.setAttribute("data-theme",t)}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
