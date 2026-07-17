import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
export const metadata = { title: "Request a Quote" };
export default function Quote() {
  return <><PageHero eyebrow="Request a Quote" title="Tell us about your trip." text="We will review your route, timing, passengers, luggage and vehicle needs, then contact you with availability and pricing." /><section className="px-5 py-16"><div className="mx-auto max-w-4xl"><InquiryForm mode="quote" /></div></section></>;
}
