import PageHero from "@/components/PageHero";
import InquiryForm from "@/components/InquiryForm";
export const metadata = { title: "Book Transportation" };
export default function Booking() {
  return <><PageHero eyebrow="Booking Request" title="Start your reservation." text="Submit your complete trip details. We will review the request and provide the full fare. Your reservation is confirmed only after full payment through Stax." /><section className="px-5 py-16"><div className="mx-auto max-w-4xl"><InquiryForm mode="booking" /></div></section></>;
}
