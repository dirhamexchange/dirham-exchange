import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dirham Exchange | Currency rates & conversion",
  description: "Convert AED, INR, USD, EUR and GBP. Explore indicative exchange rates and send an exchange enquiry.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
