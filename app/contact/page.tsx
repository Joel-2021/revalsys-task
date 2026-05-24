import type { Metadata } from "next";
import { Button } from "@/components/Button";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact TechBazaar for gadget recommendations, order questions, and product support.",
};

export default function ContactPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_480px] lg:px-8">
      <div className="max-w-2xl">
        <p className="text-sm font-bold uppercase tracking-widest text-teal-200">
          Contact
        </p>
        <h1 className="mt-3 text-4xl font-black text-white sm:text-5xl">
          Need help choosing your next device?
        </h1>
        <p className="mt-5 text-lg leading-8 text-slate-400">
          Tell us about your setup, budget, and workflow. The TechBazaar team can
          help narrow the field.
        </p>
        <div className="mt-8 grid gap-4 text-sm text-slate-300">
          <p>Email: hello@techbazaar.example</p>
          <p>Support: support@techbazaar.example</p>
          <p>Hours: Monday to Friday, 9:00 AM to 6:00 PM</p>
        </div>
      </div>
      <form className="rounded-md border border-white/10 bg-white/[0.04] p-6">
        <h2 className="text-2xl font-black text-white">Send a message</h2>
        <label className="mt-6 block">
          <span className="text-sm font-semibold text-slate-300">Name</span>
          <input className="mt-2 h-12 w-full rounded-md border border-white/10 bg-slate-950 px-4 text-white outline-none focus:border-teal-200/60" />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-slate-300">Email</span>
          <input type="email" className="mt-2 h-12 w-full rounded-md border border-white/10 bg-slate-950 px-4 text-white outline-none focus:border-teal-200/60" />
        </label>
        <label className="mt-4 block">
          <span className="text-sm font-semibold text-slate-300">Message</span>
          <textarea rows={5} className="mt-2 w-full rounded-md border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-teal-200/60" />
        </label>
        <Button type="button" className="mt-6 w-full">Submit inquiry</Button>
      </form>
    </section>
  );
}
