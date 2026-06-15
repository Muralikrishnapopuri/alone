import "./globals.css";

export const metadata = {
  title: "The Weight of Loneliness — Finding Peace in Solitude",
  description:
    "An emotional journey through loneliness and the discovery of inner peace. Sometimes the loudest cry is complete silence.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
