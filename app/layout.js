import "./globals.css";
export const metadata = {
  title: "Camwood | Khusi Designer Doors & Windows",
  description: "Explore Camwood designer doors and windows."
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
