import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "../globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gajic Agency | Digitalna rešenja koja prodaju",
  description:
    "Dizajniramo i razvijamo web i digitalna iskustva koja nisu tu samo da izgledaju lepo, već da privuku pažnju, zadrže korisnike i donesu konkretne rezultate.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="sr">
      <body
        className={poppins.variable}
        style={{ fontFamily: "var(--font-poppins), sans-serif" }}
      >
        {children}
      </body>
    </html>
  );
}