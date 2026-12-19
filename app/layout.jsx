import "./globals.css";
import { Analytics } from "@vercel/analytics/react";

export const metadata = { title: "UNCENSORED AI", description: "Your AI. Your Freedom. Your Intelligence." };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
