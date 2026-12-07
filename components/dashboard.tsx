 "use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDownUp, ArrowRight, BarChart3, CheckCircle2, Clock3, Globe2, Menu, RefreshCw, ShieldCheck, Wallet } from "lucide-react";

type Currency = "AED" | "INR" | "USD" | "EUR" | "GBP";
type RateResponse = { base: string; rates: Record<string, number>; updatedAt: string; source: string; indicative: boolean; error?: string };
const currencies: Currency[] = ["AED", "INR", "USD", "EUR", "GBP"];
const flags: Record<Currency, string> = { AED: "🇦🇪", INR: "🇮🇳", USD: "🇺🇸", EUR: "🇪🇺", GBP: "🇬🇧" };
const symbols: Record<Currency, string> = { AED: "د.إ", INR: "₹", USD: "$", EUR: "€", GBP: "£" };
const fallback: Record<Currency, number> = { AED: 1, INR: 22.7, USD: 0.2723, EUR: 0.251, GBP: 0.214 };

function money(value: number, currency: Currency) {
  return new Intl.NumberFormat("en", { maximumFractionDigits: 4 }).format(value) + " " + currency;
}

export default function Dashboard() {
  const [data, setData] = useState<RateResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [from, setFrom] = useState<Currency>("AED");
  const [to, setTo] = useState<Currency>("INR");
  const [amount, setAmount] = useState("100");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [requestName, setRequestName] = useState("");
  const [requestContact, setRequestContact] = useState("");
  const [requestAmount, setRequestAmount] = useState("1000");
  const [requestCurrency, setRequestCurrency] = useState<Currency>("AED");

  const loadRates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/rates", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Unable to load rates");
      setData(json);
    } catch {
      setData(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadRates(); }, [loadRates]);

  const rates = (data?.rates ?? fallback) as Record<Currency, number>;
  const result = useMemo(() => {
    const n = Number(amount);
    if (!Number.isFinite(n) || n < 0) return 0;
    return n / rates[from] * rates[to];
  }, [amount, from, to, rates]);

  const updated = data?.updatedAt ? new Date(data.updatedAt).toLocaleString() : "Reference rates unavailable";
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "";
  const requestText = `Hello Dirham Exchange, I would like to enquire about an exchange. Name: ${requestName}. Contact: ${requestContact}. Amount: ${requestAmount} ${requestCurrency}. Please share your available quote and process.`;
  const whatsappUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(requestText)}`
    : `https://wa.me/?text=${encodeURIComponent(requestText)}`;

  function swap() { setFrom(to); setTo(from); }

  return (
    <main className="min-h-screen overflow-hidden">
      <div className="absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(67,112,90,.22),transparent_65%)]" />
      <header className="shell flex h-20 items-center justify-between border-b border-white/5">
        <a href="#" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#b6f36b] text-[#0a1420]"><Wallet size={21}/></span>
          <span><b className="block text-[15px] tracking-wide">DIRHAM <span className="green">EXCHANGE</span></b><small className="muted text-[10px] tracking-[.22em]">CURRENCY, MADE CLEAR</small></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a className="hover:text-white" href="#rates">Rates</a><a className="hover:text-white" href="#converter">Converter</a><a className="hover:text-white" href="#exchange">Exchange enquiry</a>
        </nav>
        <a href="#exchange" className="btn-primary hidden rounded-full px-5 py-3 text-sm md:block">Get a quote <ArrowRight className="ml-2 inline" size={15}/></a>
        <button className="text-white md:hidden" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu"><Menu/></button>
      </header>
      {mobileOpen && <nav className="shell flex flex-col gap-4 border-b border-white/10 py-4 text-sm md:hidden"><a href="#rates" onClick={() => setMobileOpen(false)}>Rates</a><a href="#converter" onClick={() => setMobileOpen(false)}>Converter</a><a href="#exchange" onClick={() => setMobileOpen(false)}>Exchange enquiry</a></nav>}

      <section className="shell grid gap-12 pb-20 pt-16 md:grid-cols-[1.04fr_.96fr] md:items-center md:pt-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#b6f36b]/20 bg-[#b6f36b]/[.07] px-3 py-2 text-xs text-[#c8f99a]"><span className="h-2 w-2 rounded-full bg-[#b6f36b]"/> Currency insights for a connected world</div>
          <h1 className="max-w-[650px] text-5xl font-semibold leading-[1.08] tracking-[-.045em] md:text-7xl">Move money with <span className="green">clarity.</span></h1>
          <p className="muted mt-6 max-w-lg text-base leading-7">Check indicative exchange rates, convert currencies in seconds, and send an enquiry for your next exchange.</p>
          <div className="mt-8 flex flex-wrap gap-3"><a href="#converter" className="btn-primary rounded-full px-6 py-3.5 text-sm">Convert currency <ArrowRight className="ml-2 inline" size={16}/></a><a href="#rates" className="rounded-full border border-white/15 px-6 py-3.5 text-sm text-slate-200 hover:bg-white/5">Explore rates</a></div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-xs muted"><span className="flex items-center gap-2"><ShieldCheck size={15} className="green"/> Transparent reference rates</span><span className="flex items-center gap-2"><Clock3 size={15} className="green"/> Updated periodically</span></div>
        </div>
        <div className="panel relative rounded-3xl p-6 md:p-8">
          <div className="mb-7 flex items-center justify-between"><div><p className="muted text-xs">QUICK CONVERSION</p><h2 className="mt-1 text-xl font-semibold">Currency calculator</h2></div><span className="rounded-xl bg-white/5 p-3 text-[#b6f36b]"><ArrowDownUp/></span></div>
          <div className="space-y-3">
            <label className="block rounded-2xl border border-white/10 bg-[#091321] p-4"><span className="muted text-xs">You send</span><div className="mt-3 flex items-center gap-3"><input className="min-w-0 flex-1 bg-transparent text-3xl font-semibold outline-none" type="number" min="0" value={amount} onChange={e => setAmount(e.target.value)} aria-label="Amount to convert"/><select className="field w-[112px] py-3" value={from} onChange={e => setFrom(e.target.value as Currency)}>{currencies.map(c => <option key={c}>{c}</option>)}</select></div></label>
            <div className="flex justify-center"><button onClick={swap} className="rounded-full border border-white/10 bg-[#17243a] p-3 text-[#b6f36b] hover:bg-[#22344d]" aria-label="Swap currencies"><ArrowDownUp size={18}/></button></div>
            <div className="rounded-2xl border border-[#b6f36b]/25 bg-[#b6f36b]/[.055] p-4"><span className="muted text-xs">You receive (indicative)</span><div className="mt-3 flex items-center gap-3"><div className="min-w-0 flex-1 truncate text-3xl font-semibold green">{money(result, to)}</div><select className="field w-[112px] py-3" value={to} onChange={e => setTo(e.target.value as Currency)}>{currencies.map(c => <option key={c}>{c}</option>)}</select></div></div>
          </div>
          <div className="mt-5 flex items-center justify-between text-xs muted"><span>Indicative mid-market conversion</span><span>1 {from} = {(rates[to] / rates[from]).toFixed(5)} {to}</span></div>
          <p className="mt-4 border-t border-white/10 pt-4 text-[11px] leading-5 text-slate-500">The calculator is for information only. Final customer rates may differ due to fees, spreads, availability and provider terms.</p>
        </div>
      </section>

      <section id="rates" className="shell pb-20">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="green text-xs font-bold tracking-[.2em]">MARKET SNAPSHOT</p><h2 className="mt-2 text-3xl font-semibold">Popular exchange rates</h2><p className="muted mt-2 text-sm">Reference value of 1 AED in selected currencies.</p></div><button onClick={() => void loadRates()} className="flex items-center gap-2 rounded-full border border-white/10 px-4 py-2.5 text-xs text-slate-300 hover:bg-white/5"><RefreshCw size={14} className={loading ? "animate-spin" : ""}/> Refresh rates</button></div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {(["INR","USD","EUR","GBP"] as Currency[]).map(c => <div key={c} className="panel rounded-2xl p-5"><div className="flex items-center justify-between"><span className="text-2xl">{flags[c]}</span><span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] muted">AED / {c}</span></div><p className="muted mt-5 text-xs">{c} per 1 AED</p><p className="mt-1 text-2xl font-semibold">{rates[c]?.toFixed(c === "INR" ? 3 : 4) ?? "—"}</p><p className="mt-2 text-[11px] muted">{symbols[c]} {c}</p></div>)}
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] muted"><span className="flex items-center gap-2"><span className={`h-2 w-2 rounded-full ${data ? "bg-[#b6f36b]" : "bg-amber-400"}`}/>{data ? `Feed: ${data.source}` : "Showing sample reference values while live rates are unavailable"}</span><span>Last updated: {updated}</span></div>
        {!data && <p className="mt-2 text-xs text-amber-300">Live data could not be loaded. Sample values are shown for layout preview only; do not use them for transactions.</p>}
      </section>

      <section id="exchange" className="shell grid gap-10 pb-24 md:grid-cols-[.85fr_1.15fr]">
        <div className="pt-4"><p className="green text-xs font-bold tracking-[.2em]">PERSONAL EXCHANGE ENQUIRY</p><h2 className="mt-3 text-3xl font-semibold leading-tight">Need a rate for your next exchange?</h2><p className="muted mt-4 max-w-sm text-sm leading-6">Send us your details and preferred currency. We’ll help you take the next step.</p><div className="mt-8 space-y-4 text-sm text-slate-300"><p className="flex items-center gap-3"><CheckCircle2 className="green" size={17}/> Request a personalised quote</p><p className="flex items-center gap-3"><CheckCircle2 className="green" size={17}/> Confirm availability before proceeding</p><p className="flex items-center gap-3"><CheckCircle2 className="green" size={17}/> No payment is collected on this website</p></div></div>
        <div className="panel rounded-3xl p-6 md:p-8"><h3 className="text-lg font-semibold">Request an exchange quote</h3><p className="muted mt-1 text-xs">Your request opens in WhatsApp for you to review and send.</p><form className="mt-6 grid gap-4 sm:grid-cols-2" onSubmit={e => { e.preventDefault(); window.open(whatsappUrl, "_blank", "noopener,noreferrer"); }}>
          <label className="text-xs text-slate-300">Your name<input required className="field mt-2" value={requestName} onChange={e => setRequestName(e.target.value)} placeholder="Full name"/></label>
          <label className="text-xs text-slate-300">Phone / WhatsApp<input required className="field mt-2" value={requestContact} onChange={e => setRequestContact(e.target.value)} placeholder="+971 ..."/></label>
          <label className="text-xs text-slate-300">Amount<input required min="1" type="number" className="field mt-2" value={requestAmount} onChange={e => setRequestAmount(e.target.value)}/></label>
          <label className="text-xs text-slate-300">Currency<select className="field mt-2" value={requestCurrency} onChange={e => setRequestCurrency(e.target.value as Currency)}>{currencies.map(c => <option key={c}>{c}</option>)}</select></label>
          <button className="btn-primary mt-2 rounded-xl px-5 py-4 text-sm sm:col-span-2" type="submit">Continue to WhatsApp <ArrowRight className="ml-2 inline" size={16}/></button>
        </form><p className="muted mt-4 text-[10px] leading-4">Do not send bank details, card information, passwords or one-time passcodes. A WhatsApp enquiry is not a confirmed transaction.</p></div>
      </section>

      <section className="border-y border-white/5 bg-[#0b1422] py-10"><div className="shell grid gap-6 sm:grid-cols-3"><div className="flex gap-3"><Globe2 className="green mt-1" size={20}/><div><b className="text-sm">Multiple currencies</b><p className="muted mt-1 text-xs">AED, INR, USD, EUR and GBP.</p></div></div><div className="flex gap-3"><BarChart3 className="green mt-1" size={20}/><div><b className="text-sm">Clear reference rates</b><p className="muted mt-1 text-xs">Indicative rates with source and update time.</p></div></div><div className="flex gap-3"><ShieldCheck className="green mt-1" size={20}/><div><b className="text-sm">Enquiry, not execution</b><p className="muted mt-1 text-xs">No customer funds or transfers are handled here.</p></div></div></div></section>
      <footer className="shell flex flex-col justify-between gap-4 py-8 text-xs muted sm:flex-row"><span>© {new Date().getFullYear()} Dirham Exchange. All rights reserved.</span><span>Indicative information only · Rates may change without notice</span></footer>
    </main>
  );
}
