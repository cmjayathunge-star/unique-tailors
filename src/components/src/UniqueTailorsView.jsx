import React, { useState, useEffect, useRef } from "react";
import { Search, Heart, ShoppingBag, Menu, X, Home, Shirt, Building2, Ruler, Plus, Minus, Trash2, Check, Copy, MessageCircle, ArrowUpRight } from "lucide-react";

import { LOGO, VIDEO, ANIM } from "../data/assets.js";
import { WHATSAPP, CUR, CATS, PRODUCTS, CHART, WEAR } from "../data/uniforms.js";
import { CSS } from "./styles.js";

const Logo = ({ h = "h-9" }) => <img src={LOGO} alt="Unique" className={`${h} w-auto rounded-md ring-1 ring-white/30 shadow-lg`} />;

const field = "w-full rounded-lg border border-stone-300 bg-white text-stone-900 px-3 py-2 text-sm";

function Sheet({ title, onClose, drawer, children }) {
  return (
    <div className={`fixed inset-0 z-50 flex bg-black/70 ${drawer ? "justify-end" : "items-end sm:items-center justify-center sm:p-4"}`} onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()} className={`cream flex flex-col w-full max-w-md ${drawer ? "h-full" : "max-h-full rounded-t-2xl sm:rounded-2xl"}`}>
        <div className="flex items-center justify-between p-4 border-b border-stone-300">
          <h2 className="disp text-xl">{title}</h2>
          <button onClick={onClose} aria-label="Close" className="p-2"><X size={20} /></button>
        </div>
        <div className="overflow-y-auto p-4 pb-8 space-y-4">{children}</div>
      </div>
    </div>
  );
}

function Card({ p, saved, onSave, onAdd, onQuote }) {
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState(p.sizes[Math.min(1, p.sizes.length - 1)]);
  const [fit, setFit] = useState(p.fit);
  const zoom = "absolute inset-0 w-full h-full transition-transform duration-300 group-hover:scale-105";
  return (
    <article className="cream rounded-xl overflow-hidden flex flex-col group">
      <div className="relative overflow-hidden bg-stone-200" style={{ aspectRatio: "2/3" }}>
        <img src={p.img} alt={`${p.name} on a mannequin`} className={`${zoom} object-cover object-top`} />
        <button onClick={onSave} aria-label={`Save ${p.name}`} aria-pressed={saved} className="frost absolute z-10 top-2 right-2 p-2 rounded-full">
          <Heart size={16} color={saved ? "#DF342C" : "#44403c"} fill={saved ? "#DF342C" : "none"} />
        </button>
        {p.img && color !== p.colors[0] && <span className="absolute z-10 bottom-2 inset-x-2 rounded-md bg-black/75 text-white text-xs text-center py-1">Photo shows {p.colors[0][0].toLowerCase()}</span>}
      </div>
      <div className="p-3 flex flex-col flex-1 gap-2">
        <h3 className="disp leading-tight">{p.name}</h3>
        <p className="text-xs text-stone-600">{p.gsm} GSM {p.weave.toLowerCase()}{!p.fits && <><br />{p.fit} fit</>}</p>
        <div className="flex gap-2 items-center">
          {p.colors.map((c) => <button key={c[0]} onClick={() => setColor(c)} aria-label={c[0]} aria-pressed={color === c} title={c[0]} className={`w-6 h-6 rounded-full border border-stone-400 ${color === c ? "ring-2 ring-offset-2 ring-stone-900" : ""}`} style={{ background: c[1] }} />)}
        </div>
        <select aria-label="Size" value={size} onChange={(e) => setSize(e.target.value)} className={field}>{p.sizes.map((s) => <option key={s}>{s}</option>)}</select>
        {p.fits && <select aria-label="Fit" value={fit} onChange={(e) => setFit(e.target.value)} className={field}>{p.fits.map((f) => <option key={f} value={f}>{f} fit</option>)}</select>}
        <div className="mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="disp text-lg">{CUR}{p.price}</span>
          <button onClick={() => onAdd(p, color[0], size, fit)} className="pill acc px-3 py-2 text-sm">Add to Bag<ArrowUpRight size={16} /></button>
        </div>
        {p.img && <button onClick={() => onQuote(p, color[0], fit)} className="pill ink py-2 text-sm">Bulk Quote<ArrowUpRight size={16} /></button>}
      </div>
    </article>
  );
}

function FitFinder({ onClose }) {
  const [unit, setUnit] = useState("in");
  const [m, setM] = useState({ chest: "", waist: "" }); // stored in inches
  const [raw, setRaw] = useState({ chest: "", waist: "" });
  const k = unit === "in" ? 1 : 2.54;
  const show = (v) => (v ? String(+(v * k).toFixed(1)) : "");
  const swap = (u) => { const f = u === "in" ? 1 : 2.54; setUnit(u); setRaw({ chest: m.chest ? String(+(m.chest * f).toFixed(1)) : "", waist: m.waist ? String(+(m.waist * f).toFixed(1)) : "" }); };
  const match = CHART.find((r) => m.chest <= r[1] && m.waist <= r[2]);
  return (
    <Sheet title="Fit Finder" onClose={onClose}>
      <div className="flex gap-2">{["in", "cm"].map((u) => <button key={u} onClick={() => swap(u)} className={`px-4 py-1 rounded-full border border-stone-900 text-sm ${unit === u ? "ink" : ""}`}>{u === "in" ? "Inches" : "Centimetres"}</button>)}</div>
      <div className="grid grid-cols-2 gap-3">
        {["chest", "waist"].map((n) => <label key={n} className="text-sm capitalize">{n} ({unit})<input type="number" min="0" className={field} value={raw[n]} onChange={(e) => { setRaw({ ...raw, [n]: e.target.value }); setM({ ...m, [n]: e.target.value / k }); }} /></label>)}
      </div>
      {m.chest > 0 && m.waist > 0 && <p className="red rounded-lg p-3 font-semibold">{match ? `Your size: ${match[0]}` : "Above our ready sizes. Choose a made-to-measure suit or note your measurements in the bag."}</p>}
      <table className="w-full text-sm text-center">
        <thead><tr className="border-b border-stone-900">{["Size", "Chest", "Waist", "Shoulder", "Sleeve"].map((h) => <th key={h} className="py-2">{h}</th>)}</tr></thead>
        <tbody>{CHART.map(([s, ...v]) => <tr key={s} className="border-b border-stone-300"><th className="py-2">{s}</th>{v.map((x, i) => <td key={i}>{show(x)}</td>)}</tr>)}</tbody>
      </table>
      <p className="text-xs text-stone-600">Body measurements. Measure around the fullest part of the chest and your natural waist, keeping the tape level.</p>
    </Sheet>
  );
}

function Quote({ q, setQ, onClose }) {
  const [msg, setMsg] = useState("");
  const set = (k) => (e) => setQ({ ...q, [k]: e.target.value });
  const ready = q.company.trim() && q.staff > 0 && q.items.length;
  const text = `Unique Tailors uniform quotation request\nCompany: ${q.company}\nContact: ${q.contact || "-"}\nStaff: ${q.staff}\nSets per person: ${q.sets}\nGarments: ${q.items.join(", ")}\nFabric and notes: ${q.notes || "-"}`;
  const copy = async () => { try { await navigator.clipboard.writeText(text); setMsg("Quote copied"); } catch { setMsg("Copy blocked. Select the text above and copy it."); } };
  return (
    <Sheet title="Uniform quotation" onClose={onClose} drawer>
      {[["company", "Company or resort name"], ["contact", "Contact name and phone"], ["staff", "Number of staff", "number"], ["sets", "Sets per person", "number"]].map(([k, l, t]) => <label key={k} className="block text-sm">{l}<input type={t || "text"} min="1" value={q[k]} onChange={set(k)} className={field} /></label>)}
      <fieldset><legend className="text-sm mb-2">Garments needed</legend><div className="flex flex-wrap gap-2">{[...new Set([...WEAR, ...q.items])].map((w) => { const on = q.items.includes(w); return <button key={w} aria-pressed={on} onClick={() => setQ({ ...q, items: on ? q.items.filter((i) => i !== w) : [...q.items, w] })} className={`px-3 py-1 rounded-full border border-stone-900 text-sm ${on ? "ink" : ""}`}>{w}</button>; })}</div></fieldset>
      <label className="block text-sm">Fabric notes, colours, logo embroidery, delivery date<textarea rows="3" value={q.notes} onChange={set("notes")} className={field} /></label>
      {ready ? <>
        <textarea readOnly rows="8" value={text} aria-label="Quote summary" onFocus={(e) => e.target.select()} className={field} />
        <div className="grid grid-cols-2 gap-2">
          <button onClick={copy} className="pill ink py-3 text-sm"><Copy size={18} />Copy quote</button>
          <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer" className="pill acc py-3 text-sm"><MessageCircle size={18} />Send on WhatsApp</a>
        </div>
        <p role="status" className="text-sm">{msg}</p>
      </> : <p className="text-sm text-stone-600">Add a company name, staff number and at least one garment to see your summary.</p>}
    </Sheet>
  );
}

function Splash({ onDone }) {
  const [out, setOut] = useState(false);
  // 1.55s intro, then 0.5s slide up
  useEffect(() => {
    const t = setTimeout(() => (out ? onDone() : setOut(true)), out ? 500 : 1550);
    return () => clearTimeout(t);
  }, [out]);
  return (
    <div className={`splash fixed inset-0 z-50 flex flex-col items-center justify-center px-4 ${out ? "out pointer-events-none" : ""}`}>
      <div className="s-logo rounded-md"><Logo h="h-28" /></div>
      <div className="relative w-56 mt-8" aria-hidden="true">
        <div className="border-t-2 border-dashed border-white/10" />
        <div className="s-stitch absolute inset-x-0 top-0" />
      </div>
      <p className="s-text mt-4 text-xs font-semibold text-center text-stone-300">BESPOKE TAILORING & UNIFORMS</p>
      <button onClick={() => setOut(true)} aria-label="Skip intro" className="ghost absolute bottom-6 right-4 rounded-full px-4 py-2 text-xs">Skip</button>
    </div>
  );
}

function Hero({ onShop, onQuote, onUniforms }) {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(false);
  const play = () => ref.current?.play().catch(() => {});
  useEffect(() => {
    const v = ref.current;
    v.muted = v.defaultMuted = true; // autoplay needs this set before play()
    play();
    // Retry after a tap or on return to the tab, if the phone blocked autoplay
    const events = ["click", "touchend", "visibilitychange"];
    events.forEach((e) => document.addEventListener(e, play));
    return () => events.forEach((e) => document.removeEventListener(e, play));
  }, []);
  return (
    <section className="hero relative overflow-hidden pt-16 lg:pt-0 lg:flex lg:items-center">
      <div className="hero-media">
        {!playing && <img src={ANIM} alt="" className="absolute inset-0 w-full h-full object-cover" />}
        <video ref={ref} src={VIDEO} onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} preload="auto" autoPlay muted loop playsInline aria-hidden="true" className={`w-full h-full object-cover ${playing ? "" : "opacity-0"}`} />
        <div className="vignette absolute inset-0" />
      </div>
      <div className="relative w-full max-w-6xl mx-auto px-4 pb-8 -mt-16 lg:mt-0 lg:py-24 text-center lg:text-left">
        <div className="lg:max-w-xs">
          <h1 className="disp text-3xl sm:text-5xl lg:text-4xl font-extrabold leading-tight">Cut for you. Stitched for your whole team.</h1>
          <p className="mt-2 text-sm text-stone-300">Made-to-measure suits and uniforms for hotels, resorts and offices.</p>
          <div className="mt-4 flex flex-wrap justify-center lg:justify-start gap-2">
            <button onClick={onShop} className="pill acc px-5 py-3 text-sm">Shop Collection<ArrowUpRight size={18} /></button>
            <button onClick={onQuote} className="pill ghost px-5 py-3 text-sm">Request Quote<ArrowUpRight size={18} /></button>
          </div>
          <div className="glass rounded-3xl mt-5 p-4 flex flex-col items-start gap-3 text-left max-w-md mx-auto">
            <div>
              <p className="disp text-lg leading-tight">Executive chef coat set</p>
              <p className="flex items-center gap-2 text-xs mt-1"><span className="w-2 h-2 rounded-full bg-green-400" />Custom Orders Open</p>
            </div>
            <button onClick={onUniforms} className="pill acc px-4 py-2 text-sm">Explore Uniforms<ArrowUpRight size={16} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function UniqueTailorsView() {
  const [splash, setSplash] = useState(true);
  const [cat, setCat] = useState("All"), [sort, setSort] = useState("featured");
  const [query, setQuery] = useState(""), [searching, setSearching] = useState(false);
  const [saved, setSaved] = useState([]), [savedOnly, setSavedOnly] = useState(false);
  const [cart, setCart] = useState([]), [notes, setNotes] = useState(""), [order, setOrder] = useState("");
  const [panel, setPanel] = useState(""), [toast, setToast] = useState("");
  const [q, setQ] = useState({ company: "", contact: "", staff: "", sets: "2", items: [], notes: "" });

  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(""), 1800); return () => clearTimeout(t); }, [toast]);
  useEffect(() => { const esc = (e) => e.key === "Escape" && setPanel(""); window.addEventListener("keydown", esc); return () => window.removeEventListener("keydown", esc); }, []);

  const [tab, setTab] = useState("Home");
  useEffect(() => {
    const f = () => setTab(window.scrollY < 300 ? "Home" : "Shop");
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const active = panel === "cart" ? "Cart" : panel === "quote" ? "Uniforms" : savedOnly ? "Saved" : tab === "Home" ? "Home" : "Shop";

  const count = cart.reduce((n, i) => n + i.qty, 0), total = cart.reduce((n, i) => n + i.qty * i.price, 0);
  const list = PRODUCTS.filter((p) => (cat === "All" || p.cat === cat) && (!savedOnly || saved.includes(p.id)) && `${p.name} ${p.weave} ${p.cat}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => sort === "low" ? a.price - b.price : sort === "high" ? b.price - a.price : sort === "gsm" ? b.gsm - a.gsm : 0);

  const go = (c = "All", fav = false) => { setCat(c); setSavedOnly(fav); setQuery(""); setPanel(""); setTimeout(() => document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" }), 0); };
  const add = (p, color, size, fit) => {
    const key = `${p.id}-${color}-${size}-${fit}`;
    setCart((c) => c.some((i) => i.key === key) ? c.map((i) => i.key === key ? { ...i, qty: i.qty + 1 } : i) : [...c, { key, name: p.name, price: p.price, color, size, fit, qty: 1 }]);
    setOrder(""); setToast(`${p.name} added to bag`);
  };
  const qty = (key, d) => setCart((c) => c.map((i) => i.key === key ? { ...i, qty: i.qty + d } : i).filter((i) => i.qty > 0));
  const quote = (p, color, fit) => {
    const item = `${p.name} (${color}, ${fit} fit)`;
    setQ((v) => v.items.includes(item) ? v : { ...v, items: [...v.items, item] });
    setPanel("quote");
  };
  const home = () => { setSavedOnly(false); setCat("All"); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const Badge = ({ n }) => n > 0 && <span className="red absolute -top-1 -right-1 text-xs rounded-full min-w-max px-1.5">{n}</span>;
  const icon = "ghost relative p-1.5 sm:p-2 rounded-full transition";

  return (
    <div className="ink min-h-screen pb-28 md:pb-0">
      <style>{CSS}</style>
      {splash && <Splash onDone={() => setSplash(false)} />}

      <header className="fixed top-0 inset-x-0 z-40 px-2 pt-2">
        <div className="glass rounded-3xl max-w-6xl mx-auto">
        <div className="flex items-center justify-between px-3 py-2">
          <button onClick={home} className="flex items-center gap-2"><Logo /><span className="disp text-sm gold">Tailors</span></button>
          <div className="flex items-center gap-1">
            <button className={icon} aria-label="Search" onClick={() => { setSearching(!searching); setQuery(""); }}><Search size={20} /></button>
            <button className={icon} aria-label="Saved items" onClick={() => go("All", true)}><Heart size={20} /><Badge n={saved.length} /></button>
            <button className={icon} aria-label="Shopping bag" onClick={() => setPanel("cart")}><ShoppingBag size={20} /><Badge n={count} /></button>
            <button className="acc p-2 rounded-xl" aria-label="Send an inquiry" onClick={() => setPanel("quote")}><MessageCircle size={20} /></button>
            <button className={icon} aria-label="Menu" aria-expanded={panel === "menu"} onClick={() => setPanel(panel === "menu" ? "" : "menu")}>{panel === "menu" ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {searching && <div className="max-w-6xl mx-auto px-3 pb-2"><input autoFocus value={query} onChange={(e) => { setQuery(e.target.value); setCat("All"); setSavedOnly(false); document.getElementById("shop")?.scrollIntoView(); }} placeholder="Search blazer, linen, chef coat" aria-label="Search products" className={field} /></div>}
        {panel === "menu" && <nav className="max-w-6xl mx-auto px-4 pb-3 flex flex-col items-start">{[["Shop all", () => go()], ["Uniform quotation", () => setPanel("quote")], ["Fit Finder", () => setPanel("fit")]].map(([l, f]) => <button key={l} onClick={f} className="disp py-2 text-lg">{l}</button>)}</nav>}
        </div>
      </header>

      <Hero onShop={() => go()} onQuote={() => setPanel("quote")} onUniforms={() => go()} />

      <main id="shop" style={{ scrollMarginTop: 72 }} className="max-w-6xl mx-auto px-3 py-10">
        <div className="flex items-center justify-between gap-3">
          <h2 className="disp text-3xl">{savedOnly ? "Saved pieces" : "The collection"}</h2>
          <button onClick={() => setPanel("fit")} className="pill ghost px-3 py-2 text-sm whitespace-nowrap"><Ruler size={18} />Fit Finder</button>
        </div>
        <div className="flex gap-2 overflow-x-auto py-4">{CATS.map((c) => <button key={c} onClick={() => { setCat(c); setSavedOnly(false); }} className={`whitespace-nowrap rounded-full px-4 py-2 text-sm border ${cat === c && !savedOnly ? "acc font-semibold" : "ghost"}`}>{c}</button>)}</div>
        <div className="flex justify-between items-center text-sm mb-4">
          <span>{list.length} {list.length === 1 ? "item" : "items"}</span>
          <select aria-label="Sort" value={sort} onChange={(e) => setSort(e.target.value)} className="cream rounded-lg px-3 py-2">
            <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="gsm">Heaviest fabric</option>
          </select>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {list.map((p) => <Card key={p.id} p={p} saved={saved.includes(p.id)} onAdd={add} onQuote={quote} onSave={() => setSaved((s) => s.includes(p.id) ? s.filter((i) => i !== p.id) : [...s, p.id])} />)}
        </div>
        {!list.length && <div className="text-center py-12"><p className="mb-3">{savedOnly ? "Tap the heart on any piece to save it here." : "No matches. Try another word or category."}</p><button onClick={() => go()} className="pill acc px-4 py-2">Show all items<ArrowUpRight size={16} /></button></div>}
      </main>

      <footer className="border-t border-white/10 px-5 py-10 flex flex-col items-center gap-3 text-center text-sm text-stone-400">
        <Logo h="h-14" /><span className="disp gold text-lg">Tailors</span>
        <p>Tailoring, ready-to-wear and staff uniforms.</p>
      </footer>

      <nav className="md:hidden fixed bottom-3 inset-x-3 z-40 glass rounded-full p-1.5 grid grid-cols-5" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
        {[["Home", Home, home], ["Shop", Shirt, () => go()], ["Uniforms", Building2, () => setPanel("quote")], ["Saved", Heart, () => go("All", true), saved.length], ["Cart", ShoppingBag, () => setPanel("cart"), count]].map(([l, I, f, n]) => <button key={l} onClick={f} aria-current={active === l ? "page" : undefined} className={`rounded-full py-2 flex flex-col items-center text-xs gap-1 font-semibold transition ${active === l ? "acc" : "text-stone-300"}`}><span className="relative"><I size={20} /><Badge n={n} /></span>{l}</button>)}
      </nav>

      <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent("Hello Unique Tailors, I’d like to ask about uniforms.")}`} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="wa fixed right-4 z-30 w-14 h-14 rounded-full flex items-center justify-center text-white shadow-2xl"><MessageCircle size={28} /></a>

      {toast && <div role="status" className="cream fixed bottom-24 md:bottom-6 left-1/2 -translate-x-1/2 transform z-50 rounded-full shadow-xl px-4 py-2 text-sm flex gap-2 whitespace-nowrap"><Check size={18} />{toast}</div>}
      {panel === "fit" && <FitFinder onClose={() => setPanel("")} />}
      {panel === "quote" && <Quote q={q} setQ={setQ} onClose={() => setPanel("")} />}

      {panel === "cart" && <Sheet title="Your bag" drawer onClose={() => setPanel("")}>
        {order ? <div className="text-center py-10 space-y-3"><Check size={40} className="mx-auto" /><h3 className="disp text-2xl">Demo order {order}</h3><p className="text-sm">This is a preview checkout. No payment was taken and no order was sent.</p><button onClick={() => { setOrder(""); go(); }} className="pill acc px-5 py-3">Continue shopping<ArrowUpRight size={16} /></button></div>
        : !cart.length ? <div className="text-center py-10"><p className="mb-4">Your bag is empty.</p><button onClick={() => go()} className="pill acc px-5 py-3">Shop Collection<ArrowUpRight size={16} /></button></div>
        : <>
          {cart.map((i) => <div key={i.key} className="flex justify-between gap-3 border-b border-stone-300 pb-3">
            <div><p className="disp">{i.name}</p><p className="text-xs text-stone-600">{i.color}, {i.size}, {i.fit} fit</p>
              <div className="flex items-center gap-3 mt-2"><button aria-label="Decrease" onClick={() => qty(i.key, -1)} className="p-1 border rounded border-stone-400"><Minus size={14} /></button>{i.qty}<button aria-label="Increase" onClick={() => qty(i.key, 1)} className="p-1 border rounded border-stone-400"><Plus size={14} /></button></div></div>
            <div className="flex flex-col items-end justify-between"><span>{CUR}{i.price * i.qty}</span><button aria-label="Remove" onClick={() => qty(i.key, -i.qty)} className="p-1"><Trash2 size={16} /></button></div>
          </div>)}
          <label className="block text-sm">Tailoring notes<textarea rows="3" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Shorten sleeves by 1 inch" className={field} /></label>
          <div className="flex justify-between disp text-xl"><span>Subtotal</span><span>{CUR}{total}</span></div>
          <button onClick={() => { setOrder("UT-" + Math.floor(1000 + Math.random() * 9000)); setCart([]); setNotes(""); }} className="pill acc w-full py-3">Place demo order<ArrowUpRight size={16} /></button>
        </>}
      </Sheet>}
    </div>
  );
}
