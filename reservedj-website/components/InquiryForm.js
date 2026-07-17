"use client";

import { useMemo, useState } from "react";

const initial = {
  name: "", phone: "", email: "", service: "Airport Transportation",
  pickup: "", destination: "", date: "", time: "", passengers: "1",
  totalBags: "0", checkedBags: "0", carryOnBags: "0", oversized: "",
  flightType: "", airline: "", flightNumber: "", vehicle: "Recommend the best vehicle",
  meetGreet: false, stops: "0", stopAddresses: "", notes: ""
};

export default function InquiryForm({ mode = "quote" }) {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");
  const isBooking = mode === "booking";

  const extras = useMemo(() => {
    const stopFee = Math.max(0, Number(form.stops || 0)) * 20;
    const meetFee = form.meetGreet ? 95 : 0;
    return { stopFee, meetFee, total: stopFee + meetFee };
  }, [form.stops, form.meetGreet]);

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((old) => ({ ...old, [name]: type === "checkbox" ? checked : value }));
  };

  async function submit(e) {
    e.preventDefault();
    setStatus("Sending…");
    const response = await fetch("/api/inquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, mode, extras })
    });
    const data = await response.json();
    if (!response.ok) {
      setStatus(data.error || "Please call us to complete your request.");
      return;
    }
    setStatus(data.message);
    setForm(initial);
  }

  return (
    <form onSubmit={submit} className="glass rounded-2xl p-5 shadow-gold md:p-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div><label>Full name *</label><input required className="field" name="name" value={form.name} onChange={change} /></div>
        <div><label>Phone number *</label><input required className="field" name="phone" type="tel" value={form.phone} onChange={change} /></div>
        <div><label>Email address *</label><input required className="field" name="email" type="email" value={form.email} onChange={change} /></div>
        <div>
          <label>Service *</label>
          <select className="field" name="service" value={form.service} onChange={change}>
            <option>Airport Transportation</option><option>Private Event</option>
            <option>Dinner / Night Out</option><option>Corporate Transportation</option>
            <option>Hourly Chauffeur Service</option>
          </select>
        </div>
        <div><label>Pickup address *</label><input required className="field" name="pickup" value={form.pickup} onChange={change} /></div>
        <div><label>Destination *</label><input required className="field" name="destination" value={form.destination} onChange={change} /></div>
        <div><label>Pickup date *</label><input required className="field" name="date" type="date" value={form.date} onChange={change} /></div>
        <div><label>Pickup time *</label><input required className="field" name="time" type="time" value={form.time} onChange={change} /></div>
        <div><label>Passengers *</label><input required min="1" className="field" name="passengers" type="number" value={form.passengers} onChange={change} /></div>
        <div>
          <label>Vehicle preference</label>
          <select className="field" name="vehicle" value={form.vehicle} onChange={change}>
            <option>Recommend the best vehicle</option><option>Cadillac Escalade</option>
            <option>Chevrolet Suburban High Country</option><option>Mercedes-Benz S-Class</option>
            <option>Mercedes Sprinter Executive Van</option>
          </select>
        </div>
      </div>

      <div className="my-7 section-line" />
      <h2 className="luxury-title text-2xl text-gold-300">Luggage Details</h2>
      <p className="mt-2 text-sm text-white/55">Required so we can confirm the correct vehicle.</p>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <div><label>Total bags *</label><input required min="0" className="field" name="totalBags" type="number" value={form.totalBags} onChange={change} /></div>
        <div><label>Checked bags *</label><input required min="0" className="field" name="checkedBags" type="number" value={form.checkedBags} onChange={change} /></div>
        <div><label>Carry-on bags *</label><input required min="0" className="field" name="carryOnBags" type="number" value={form.carryOnBags} onChange={change} /></div>
      </div>
      <div className="mt-5"><label>Oversized items</label><input className="field" name="oversized" value={form.oversized} onChange={change} placeholder="Golf clubs, stroller, wheelchair, skis, etc." /></div>

      <div className="my-7 section-line" />
      <h2 className="luxury-title text-2xl text-gold-300">Airport Details</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <div><label>Trip type</label><select className="field" name="flightType" value={form.flightType} onChange={change}><option value="">Not applicable</option><option>Arrival pickup</option><option>Departure drop-off</option></select></div>
        <div><label>Airline</label><input className="field" name="airline" value={form.airline} onChange={change} /></div>
        <div><label>Flight number</label><input className="field" name="flightNumber" value={form.flightNumber} onChange={change} /></div>
      </div>

      <div className="my-7 section-line" />
      <h2 className="luxury-title text-2xl text-gold-300">Add-ons</h2>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/10 p-4">
          <input type="checkbox" name="meetGreet" checked={form.meetGreet} onChange={change} />
          <span><strong>Meet &amp; Greet</strong><span className="block text-sm text-white/55">Airport arrivals · +$95</span></span>
        </label>
        <div><label>Number of extra stops (+$20 each)</label><input min="0" className="field" name="stops" type="number" value={form.stops} onChange={change} /></div>
      </div>
      {Number(form.stops) > 0 && <div className="mt-5"><label>Extra stop addresses *</label><textarea required className="field min-h-24" name="stopAddresses" value={form.stopAddresses} onChange={change} /></div>}
      <div className="mt-5"><label>Special requests or notes</label><textarea className="field min-h-28" name="notes" value={form.notes} onChange={change} /></div>

      <div className="mt-7 rounded-xl border border-gold-400/25 bg-gold-500/5 p-5">
        <div className="flex justify-between text-sm"><span>Meet &amp; Greet</span><span>${extras.meetFee}</span></div>
        <div className="mt-2 flex justify-between text-sm"><span>Extra stops</span><span>${extras.stopFee}</span></div>
        <div className="mt-4 flex justify-between border-t border-white/10 pt-4 font-semibold text-gold-300"><span>Known add-on fees</span><span>${extras.total}</span></div>
        <p className="mt-3 text-xs leading-5 text-white/45">Base transportation fare is confirmed after trip review. A quote request does not reserve a vehicle.</p>
      </div>

      <div className="mt-6 rounded-xl border border-white/10 p-4 text-sm leading-6 text-white/60">
        Reserve D&amp;J Transportation does not provide child car seats. Customers must provide and install any legally required child seat.
        {isBooking && <strong className="mt-2 block text-gold-300">Full payment is required before a reservation is confirmed.</strong>}
      </div>

      <button className="mt-7 w-full rounded-xl bg-gold-500 px-6 py-4 font-bold text-black transition hover:bg-gold-300">
        {isBooking ? "Submit Booking Request" : "Request My Quote"}
      </button>
      {status && <p role="status" className="mt-4 text-center text-sm text-gold-300">{status}</p>}
    </form>
  );
}
