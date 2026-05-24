import "./globals.css";

export const metadata = {
  title: "Fiishy",
  description: "Food Delivery Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}