
import "./globals.css";

export const metadata = {
  title: "BURT | Move Different",
  description: "Welcome to BURT streetwear."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
