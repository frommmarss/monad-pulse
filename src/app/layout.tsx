import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: "Monad Pulse — Send a Gift in One Click",
  description:
    "A premium Web3 social dApp on the Monad Testnet. Send pulses — messages with MON tokens — for special occasions or for those who make every day special.",
  keywords: ["Monad", "Web3", "dApp", "MON", "social", "crypto", "gift", "pulse"],
  openGraph: {
    title: "Monad Pulse",
    description: "Send a gift in one click on the Monad Testnet",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased min-h-screen">
        <div className="deep-space-bg" aria-hidden="true" />
        <Providers>
          <div className="relative z-10 min-h-screen flex flex-col">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  );
}
