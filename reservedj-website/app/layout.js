import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  metadataBase: new URL("https://reservedj.com"),
  title: {
    default: "Reserve D&J Transportation | Luxury Chauffeur Service",
    template: "%s | Reserve D&J Transportation"
  },
  description:
    "24/7 luxury transportation for airport transfers, private events, corporate travel and dinner service throughout Los Angeles and surrounding areas.",
  keywords: [
    "Los Angeles airport transportation",
    "luxury chauffeur Los Angeles",
    "LAX car service",
    "private event transportation",
    "Reserve D&J Transportation"
  ],
  openGraph: {
    title: "Reserve D&J Transportation",
    description: "Luxury Transportation. Professional Service.",
    url: "https://reservedj.com",
    siteName: "Reserve D&J Transportation",
    images: ["/images/fleet-escalade.jpeg"],
    locale: "en_US",
    type: "website"
  },
  alternates: { canonical: "https://reservedj.com" }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
