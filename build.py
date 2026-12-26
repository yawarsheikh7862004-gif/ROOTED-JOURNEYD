#!/usr/bin/env python3
"""The Safari Atlier - static site generator.
Edit CONFIG, run `python3 build.py`, upload the generated files to your host."""
import os, json, datetime
from PIL import Image, ImageDraw

# ---------------- CONFIG (edit these) ----------------
SITE = "https://www.thesafariatlier.com"   # <- your real domain, no trailing slash
BRAND = "The Safari Atlier"
TAG = "Explore. Learn. Capture."
PHONE = "+917339750472"; PHONE_SHOW = "+91-7339750472"
EMAIL = "enquiry@thesafariatlier.com"
ADDR = "Ranthambhor Road, near Hotel City Heart, Sawai Madhopur, Rajasthan 322001"
GA_ID = ""   # e.g. "G-XXXXXXXXXX" to enable Google Analytics
OUT = "dist"
TODAY = datetime.date.today().isoformat()
# ------------------------------------------------------

G, T, GOLD, IV = "#1B3B2B", "#C86D51", "#C5A059", "#FAF7F2"
os.makedirs(f"{OUT}/assets", exist_ok=True)

# ---------- SVG art (hand-built, AI-free, brand colours) ----------
def tiger(w=600, h=520):
    stripes = "".join(f'<path d="M{x} {y}q{dx} 28 {dx//2} 62" />' for x, y, dx in
        [(205,150,-18),(235,135,-10),(265,128,-4),(335,128,4),(365,135,10),(395,150,18),
         (160,260,-26),(150,320,-22),(440,260,26),(450,320,22),(235,210,-8),(365,210,8)])
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 520" role="img" aria-label="Illustration of a Bengal tiger face">
<defs><clipPath id="c"><circle cx="300" cy="270" r="250"/></clipPath></defs>
<circle cx="300" cy="270" r="250" fill="{G}"/>
<g clip-path="url(#c)" fill="none" stroke="{GOLD}" stroke-width="2" opacity=".45">
<path d="M0 470q150-70 300-20t300-30"/><path d="M0 500q150-60 300-10t300-30"/><path d="M60 80q60 40 20 100M520 70q-50 50-10 110"/></g>
<circle cx="165" cy="140" r="52" fill="{T}"/><circle cx="435" cy="140" r="52" fill="{T}"/>
<circle cx="165" cy="140" r="26" fill="{IV}"/><circle cx="435" cy="140" r="26" fill="{IV}"/>
<path d="M300 85c-105 0-170 70-170 170 0 120 80 195 170 195s170-75 170-195c0-100-65-170-170-170z" fill="{T}"/>
<path d="M300 300c-70 0-120 40-120 95 0 35 50 55 120 55s120-20 120-55c0-55-50-95-120-95z" fill="{IV}"/>
<g stroke="{G}" stroke-width="9" stroke-linecap="round" fill="none">{stripes}</g>
<ellipse cx="238" cy="240" rx="26" ry="17" fill="{IV}"/><ellipse cx="362" cy="240" rx="26" ry="17" fill="{IV}"/>
<circle cx="240" cy="240" r="11" fill="{GOLD}"/><circle cx="360" cy="240" r="11" fill="{GOLD}"/>
<circle cx="240" cy="240" r="5" fill="{G}"/><circle cx="360" cy="240" r="5" fill="{G}"/>
<path d="M272 312h56l-28 34z" fill="{G}"/>
<path d="M300 346v28M300 374q-30 22-50 4M300 374q30 22 50 4" stroke="{G}" stroke-width="6" fill="none" stroke-linecap="round"/>
<g stroke="{G}" stroke-width="3" opacity=".7"><path d="M250 355h-80M252 368l-74 14M350 355h80M348 368l74 14"/></g>
</svg>'''

def logo():
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" role="img" aria-label="{BRAND} logo">
<path d="M10 60V28C10 14 20 6 32 3c12 3 22 11 22 25v32z" fill="{G}"/>
<path d="M15 58V29c0-11 7-18 17-21 10 3 17 10 17 21v29z" fill="none" stroke="{GOLD}" stroke-width="1.5"/>
<circle cx="32" cy="34" r="13" fill="{T}"/>
<g stroke="{G}" stroke-width="2.4" stroke-linecap="round"><path d="M26 25l6 9M38 25l-6 9M22 34h20M26 43l6-9M38 43l-6-9" opacity=".0"/>
<path d="M32 21v26M20 28l24 12M20 40l24-12"/></g>
<circle cx="32" cy="34" r="5" fill="{IV}"/><circle cx="32" cy="34" r="2.2" fill="{G}"/>
<path d="M32 9l1.6 4.2L38 14.5l-4.4 1.3L32 20l-1.6-4.2L26 14.5l4.4-1.3z" fill="{GOLD}"/></svg>'''

def favicon_svg():
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="{G}"/>
<circle cx="32" cy="34" r="17" fill="{T}"/><g stroke="{G}" stroke-width="3.2" stroke-linecap="round"><path d="M32 17v34M17.3 25.5l29.4 17M17.3 42.5l29.4-17"/></g>
<circle cx="32" cy="34" r="7" fill="{IV}"/><circle cx="32" cy="34" r="3" fill="{G}"/><circle cx="32" cy="10" r="3" fill="{GOLD}"/></svg>'''

def png_icon(size, path, pad=0):
    s = size * 4
    im = Image.new("RGBA", (s, s), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    d.rounded_rectangle([0, 0, s - 1, s - 1], radius=int(s * .22), fill=G)
    c = s / 2; r = s * .27
    d.ellipse([c - r, c - r * .9 + s * .03, c + r, c + r * 1.1 + s * .03], fill=T)
    cy = c + s * .03 + r * .1
    d.ellipse([c - r * .4, cy - r * .4, c + r * .4, cy + r * .4], fill=IV)
    d.ellipse([c - r * .17, cy - r * .17, c + r * .17, cy + r * .17], fill=G)
    d.ellipse([c - s * .04, s * .11, c + s * .04, s * .19], fill=GOLD)
    im = im.resize((size, size), Image.LANCZOS); im.save(path)
    return im

w = lambda p, t: open(f"{OUT}/{p}", "w", encoding="utf-8").write(t)
w("assets/tiger.svg", tiger()); w("assets/logo.svg", logo()); w("favicon.svg", favicon_svg())
for n, s in [("favicon-16x16.png",16),("favicon-32x32.png",32),("apple-touch-icon.png",180),
             ("android-chrome-192x192.png",192),("android-chrome-512x512.png",512)]:
    png_icon(s, f"{OUT}/{n}")
png_icon(256, f"{OUT}/_t.png").save(f"{OUT}/favicon.ico", sizes=[(16,16),(32,32),(48,48),(64,64)]); os.remove(f"{OUT}/_t.png")
# social share image 1200x630
og = Image.new("RGB", (1200, 630), G); d = ImageDraw.Draw(og)
d.rectangle([30, 30, 1170, 600], outline=GOLD, width=3)
t = png_icon(300, f"{OUT}/_t.png"); os.remove(f"{OUT}/_t.png"); og.paste(t, (450, 120), t)
d.text((600, 470), BRAND.upper(), fill=IV, anchor="mm"); d.text((600, 510), TAG + "  Ranthambore Safari Booking", fill=GOLD, anchor="mm")
og.save(f"{OUT}/assets/og-image.jpg", quality=90)
w("site.webmanifest", json.dumps({"name": BRAND, "short_name": "Safari Atlier", "start_url": "/", "display": "standalone",
    "background_color": IV, "theme_color": G, "icons": [{"src": "/android-chrome-192x192.png", "sizes": "192x192", "type": "image/png"},
    {"src": "/android-chrome-512x512.png", "sizes": "512x512", "type": "image/png"}]}, indent=2))

# ---------- CSS / JS ----------
CSS = f""":root{{--g:{G};--t:{T};--gold:{GOLD};--iv:{IV};--ink:#1d2620;--mut:#5b665f;--line:#e3dccd}}
*{{box-sizing:border-box}}html{{scroll-behavior:smooth}}
body{{margin:0;font:17px/1.65 "Source Sans 3",system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--iv)}}
h1,h2,h3{{font-family:"Cormorant Garamond",Georgia,"Times New Roman",serif;color:var(--g);line-height:1.1;margin:0 0 .5em;font-weight:600}}
h1{{font-size:clamp(2.4rem,6vw,4.4rem)}}h2{{font-size:clamp(1.8rem,4vw,2.7rem)}}h3{{font-size:1.5rem}}
a{{color:var(--t)}}img,svg{{max-width:100%}}p{{max-width:68ch}}
.wrap{{max-width:1120px;margin:auto;padding:0 22px}}
.skip{{position:absolute;left:-999px}}.skip:focus{{left:10px;top:10px;background:#fff;padding:8px;z-index:99}}
:focus-visible{{outline:3px solid var(--gold);outline-offset:2px}}
header.top{{background:var(--g);position:sticky;top:0;z-index:20}}
.nav{{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 22px;max-width:1120px;margin:auto}}
.brand{{display:flex;align-items:center;gap:10px;color:var(--iv);text-decoration:none;font:600 1.45rem "Cormorant Garamond",Georgia,serif}}
.brand img{{width:38px;height:38px}}
nav ul{{display:flex;gap:6px;list-style:none;margin:0;padding:0;flex-wrap:wrap}}
nav a{{color:var(--iv);text-decoration:none;padding:8px 11px;border-radius:6px;font-size:.98rem}}
nav a:hover,nav a[aria-current]{{background:rgba(197,160,89,.22);color:var(--gold)}}
.btn{{display:inline-block;background:var(--t);color:#fff;text-decoration:none;padding:13px 26px;border-radius:4px;font-weight:600;border:0;cursor:pointer;font-size:1rem}}
.btn:hover{{background:#b35c42}}.btn.alt{{background:transparent;border:2px solid var(--gold);color:var(--gold)}}
.hero{{background:var(--g);color:var(--iv);padding:64px 0 72px;overflow:hidden}}
.hero .wrap{{display:grid;grid-template-columns:1.2fr .8fr;gap:40px;align-items:center}}
.hero h1{{color:var(--iv)}}.hero p{{color:#e6e0d2;font-size:1.15rem}}
.tag{{font:italic 500 1.5rem "Cormorant Garamond",Georgia,serif;color:var(--gold);margin:0 0 14px}}
.hero .acts{{display:flex;gap:14px;flex-wrap:wrap;margin-top:26px}}
.hero svg{{width:100%;height:auto;filter:drop-shadow(0 18px 30px rgba(0,0,0,.35))}}
section{{padding:68px 0}}section.alt{{background:#f1ebde}}
.grid{{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:26px}}
.card{{background:#fff;border-top:4px solid var(--gold);padding:26px;border-radius:0 0 6px 6px}}
.card.t{{border-top-color:var(--t)}}.card p{{margin:.3em 0 0;color:var(--mut)}}
table{{border-collapse:collapse;width:100%;background:#fff}}th,td{{padding:12px 14px;border-bottom:1px solid var(--line);text-align:left}}
th{{background:var(--g);color:var(--iv);font-weight:600}}.scroll{{overflow-x:auto}}
details{{background:#fff;border:1px solid var(--line);border-radius:6px;padding:14px 18px;margin-bottom:12px}}
summary{{cursor:pointer;font-weight:600;color:var(--g)}}
form{{background:#fff;padding:28px;border-top:4px solid var(--t);display:grid;gap:16px;grid-template-columns:1fr 1fr}}
form .full{{grid-column:1/-1}}label{{display:grid;gap:6px;font-weight:600;font-size:.95rem}}
input,select,textarea{{font:inherit;padding:11px;border:1px solid #cfc7b5;border-radius:4px;background:var(--iv);width:100%}}
.crumbs{{font-size:.9rem;color:var(--mut);padding-top:18px}}.crumbs a{{color:var(--mut)}}
.note{{background:#fff7e6;border-left:4px solid var(--gold);padding:14px 18px;margin:20px 0}}
.split{{display:grid;grid-template-columns:1fr 1fr;gap:40px;align-items:center}}
.split svg{{background:var(--g);border-radius:8px;padding:14px}}
footer{{background:var(--g);color:#d9d3c4;padding:50px 0 24px}}footer a{{color:var(--gold)}}
footer .grid{{grid-template-columns:2fr 1fr 1fr 1.4fr}}footer h3{{color:var(--iv);font-size:1.2rem}}
footer ul{{list-style:none;padding:0;margin:0}}footer li{{margin:6px 0}}.fine{{font-size:.85rem;margin-top:30px;border-top:1px solid rgba(255,255,255,.15);padding-top:16px}}
.wa{{position:fixed;right:18px;bottom:18px;background:#25d366;color:#fff;border-radius:50px;padding:12px 18px;text-decoration:none;font-weight:600;z-index:30;box-shadow:0 4px 14px rgba(0,0,0,.25)}}
@media(max-width:820px){{.hero .wrap,.split,form,footer .grid{{grid-template-columns:1fr}}.hero svg{{max-width:340px;margin:auto}}}}
@media(prefers-reduced-motion:reduce){{html{{scroll-behavior:auto}}}}"""
w("assets/style.css", CSS)

JS = """document.querySelectorAll('form[data-wa]').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(f));
const m=`Hello, I would like to book a Ranthambore safari.%0AName: ${d.name}%0APhone: ${d.phone}%0AEmail: ${d.email}%0AGuests: ${d.guests}%0AVehicle: ${d.vehicle}%0ADate: ${d.date}%0AShift: ${d.shift}%0AZone preference: ${d.zone||'Any'}%0ANotes: ${d.notes||'-'}`;
window.open('https://wa.me/"""+PHONE.lstrip('+')+"""?text='+m,'_blank','noopener');}));
const dt=document.querySelector('input[type=date]');if(dt)dt.min=new Date().toISOString().split('T')[0];"""
w("assets/main.js", JS)

# ---------- Page template ----------
NAV = [("index.html", "Home", "/"), ("ranthambore-safari-booking.html", "Book safari", "/ranthambore-safari-booking"),
       ("ranthambore-safari-zones.html", "Zones", "/ranthambore-safari-zones"),
       ("ranthambore-tigers.html", "Tigers", "/ranthambore-tigers"),
       ("faq.html", "FAQ", "/faq"), ("contact.html", "Contact", "/contact")]
org = {"@context": "https://schema.org", "@type": ["TravelAgency", "LocalBusiness"], "name": BRAND, "url": SITE + "/",
       "logo": SITE + "/android-chrome-512x512.png", "image": SITE + "/assets/og-image.jpg", "telephone": PHONE, "email": EMAIL,
       "description": "Ranthambore jungle safari booking assistance: Gypsy and Canter safaris, zone guidance and photography-focused tours.",
       "address": {"@type": "PostalAddress", "streetAddress": "Ranthambhor Road, near Hotel City Heart", "addressLocality": "Sawai Madhopur",
                   "addressRegion": "Rajasthan", "postalCode": "322001", "addressCountry": "IN"},
       "areaServed": "Ranthambore National Park", "priceRange": "$$", "slogan": TAG}

def page(fn, title, desc, h1, body, crumbs=None, extra_ld=None, noindex=False):
    path = "/" if fn == "index.html" else "/" + fn[:-5]
    url = SITE + path
    nav = "".join(f'<li><a href="{p}"{" aria-current=page" if fn==f else ""}>{l}</a></li>' for f, l, p in NAV)
    ld = [org]
    if crumbs:
        ld.append({"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": SITE + u} for i, (n, u) in enumerate([("Home", "/")] + crumbs)]})
    if extra_ld: ld.append(extra_ld)
    ga = f'<script async src="https://www.googletagmanager.com/gtag/js?id={GA_ID}"></script><script>window.dataLayer=[];function gtag(){{dataLayer.push(arguments)}}gtag("js",new Date());gtag("config","{GA_ID}")</script>' if GA_ID else ""
    bc = ""
    if crumbs:
        bc = '<div class="wrap crumbs"><a href="/">Home</a> / ' + " / ".join(f'<a href="{u}">{n}</a>' for n, u in crumbs) + '</div>'
    return f'''<!DOCTYPE html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title><meta name="description" content="{desc}">
<meta name="robots" content="{'noindex,follow' if noindex else 'index,follow,max-image-preview:large'}">
<link rel="canonical" href="{url}"><meta name="theme-color" content="{G}">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png"><link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website"><meta property="og:site_name" content="{BRAND}"><meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}"><meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/assets/og-image.jpg">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{title}"><meta name="twitter:description" content="{desc}">
<meta name="twitter:image" content="{SITE}/assets/og-image.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Source+Sans+3:wght@400;600&display=swap">
<link rel="stylesheet" href="/assets/style.css">
<script type="application/ld+json">{json.dumps(ld)}</script>{ga}</head>
<body><a class="skip" href="#main">Skip to content</a>
<header class="top"><div class="nav"><a class="brand" href="/"><img src="/assets/logo.svg" width="38" height="38" alt="">{BRAND}</a>
<nav aria-label="Main"><ul>{nav}</ul></nav></div></header>
<main id="main">{bc}{body}</main>
<footer><div class="wrap"><div class="grid"><div><h3>{BRAND}</h3><p>{TAG} Ranthambore safari booking assistance from Sawai Madhopur, Rajasthan.</p></div>
<div><h3>Explore</h3><ul><li><a href="/ranthambore-safari-booking">Book a safari</a></li><li><a href="/ranthambore-safari-zones">Safari zones</a></li><li><a href="/ranthambore-tigers">Famous tigers</a></li><li><a href="/faq">FAQ</a></li></ul></div>
<div><h3>Policies</h3><ul><li><a href="/privacy-policy">Privacy</a></li><li><a href="/terms-and-conditions">Terms</a></li><li><a href="/cancellation-policy">Cancellation</a></li></ul></div>
<div><h3>Contact</h3><ul><li><a href="tel:{PHONE}">{PHONE_SHOW}</a></li><li><a href="mailto:{EMAIL}">{EMAIL}</a></li><li>{ADDR}</li></ul></div></div>
<p class="fine">&copy; {datetime.date.today().year} {BRAND}. This is a privately operated travel service providing safari booking assistance. We are not the Forest Department or park authority.</p></div></footer>
<a class="wa" href="https://wa.me/{PHONE.lstrip('+')}?text=Hello%2C%20I%20would%20like%20to%20enquire%20about%20Ranthambore%20safari%20planning." rel="noopener" target="_blank">WhatsApp us</a>
<script src="/assets/main.js" defer></script></body></html>'''

FORM = '''<form data-wa aria-label="Safari booking enquiry">
<label>Full name<input name="name" required autocomplete="name"></label>
<label>Phone / WhatsApp<input name="phone" type="tel" required autocomplete="tel" placeholder="+91 …"></label>
<label>Email<input name="email" type="email" required autocomplete="email"></label>
<label>Total guests<input name="guests" type="number" min="1" max="20" value="2" required></label>
<label>Vehicle<select name="vehicle"><option>Gypsy (6-seater jeep)</option><option>Canter (20-seater)</option></select></label>
<label>Visiting date<input name="date" type="date" required></label>
<label>Safari shift<select name="shift"><option>Morning</option><option>Afternoon</option><option>Both</option></select></label>
<label>Zone preference<select name="zone"><option value="">No preference</option>''' + "".join(f"<option>Zone {i}</option>" for i in range(1, 11)) + '''</select></label>
<label class="full">Notes<textarea name="notes" rows="3" placeholder="Photography, children, special requests"></textarea></label>
<div class="full"><button class="btn" type="submit">Send booking enquiry on WhatsApp</button> <small>We reply with availability and pricing. Nothing is charged by sending this form.</small></div></form>'''

FAQS = [("What documents are required for a Ranthambore safari?", "Each visitor needs a valid government photo ID (Aadhaar, driving licence, passport or voter ID). Foreign nationals must carry their passport."),
 ("How early should I book a Ranthambore safari?", "Book 10 to 15 days ahead, and earlier for weekends, holidays and the peak season from October to March."),
 ("What is the difference between a Gypsy and a Canter safari?", "A Gypsy is a private open 6-seater jeep, best for families and photographers. A Canter is a 20-seater open bus, more affordable for large groups and solo travellers."),
 ("Can I choose my safari zone?", "Zones are allotted by the Forest Department based on availability. We advise which zones suit you and request your preferred one, but cannot guarantee it."),
 ("Is a tiger sighting guaranteed?", "No. Tigers are wild animals. Ranthambore has one of India's best sighting rates, and good zone choice improves your odds."),
 ("What is the best time to visit Ranthambore?", "The park is open October to June and closed during the monsoon (July to September). October to March is pleasant; April to June is hot but tigers often visit water bodies."),
 ("Are any zones closed on certain days?", "Yes. Zones 6 to 10 are closed on Tuesday and Zones 1 to 5 on Wednesday for routine management. Confirm before travelling, as the Forest Department can change this.")]
faq_ld = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [
    {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in FAQS]}
faq_html = "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in FAQS)

pages = {}
# Home
pages["index.html"] = page("index.html", "Ranthambore Jungle Safari Booking | Gypsy & Canter | The Safari Atlier",
 "Book a Ranthambore tiger safari with local experts in Sawai Madhopur. Gypsy and Canter bookings, zone guidance and photography-friendly tours. Explore. Learn. Capture.", "", f'''
<section class="hero"><div class="wrap"><div><p class="tag">{TAG}</p><h1>Ranthambore jungle safari booking, planned by locals</h1>
<p>We handle your Gypsy or Canter safari, choose the zone with the best chance of a tiger, and guide you from Sawai Madhopur to the park gate.</p>
<div class="acts"><a class="btn" href="/ranthambore-safari-booking">Book your safari</a><a class="btn alt" href="/ranthambore-safari-zones">Compare the zones</a></div></div>
<img src="/assets/tiger.svg" width="600" height="520" alt="Illustration of a Bengal tiger face in forest green and terracotta" fetchpriority="high"></div></section>
<section><div class="wrap"><h2>Safari options in Ranthambore National Park</h2><div class="grid">
<div class="card"><h3>Gypsy (jeep) safari</h3><p>A private open-roof 6-seater. Best for families, couples and photographers who want a flexible, personal drive.</p></div>
<div class="card t"><h3>Canter safari</h3><p>A shared 20-seater open bus. A budget-friendly choice for large groups and solo travellers.</p></div>
<div class="card"><h3>Chambal boat safari</h3><p>A calm river ride to spot gharial, river dolphins and migratory birds. Ask us to add it to your trip.</p></div></div></div></section>
<section class="alt"><div class="wrap split"><div><h2>Why book your Ranthambore safari with us</h2>
<p>Safari seats sell out weeks ahead in season. We are based in Sawai Madhopur, know how each zone behaves through the year, and share recent sightings so you pick the right drive.</p>
<p>Our name means a craftsman's studio: every itinerary is built around you, whether you want a family day, a birding trip or a long photography session.</p>
<a class="btn" href="/contact">Talk to our team</a></div>
<img src="/assets/tiger.svg" width="600" height="520" alt="Stylised Bengal tiger artwork" loading="lazy"></div></section>
<section><div class="wrap"><h2>Ranthambore safari timings</h2><div class="scroll">{TIMINGS if False else ""}</div>TIMINGS_TABLE
<p class="note"><strong>Closure days:</strong> Zones 6 to 10 are closed on Tuesday and Zones 1 to 5 on Wednesday. The park is closed July to September.</p></div></section>
<section class="alt"><div class="wrap"><h2>Plan your trip</h2><p>Send your dates and group size. We confirm availability and pricing on WhatsApp.</p>{FORM}</div></section>
<section><div class="wrap"><h2>Questions we hear most</h2>{faq_html}<p><a href="/faq">See all questions</a></p></div></section>''')

TIMES = [("October 1 to October 31", "6:30 am to 10:00 am", "2:30 pm to 6:00 pm"), ("November 1 to January 31", "7:00 am to 10:30 am", "2:00 pm to 5:30 pm"),
 ("February 1 to March 31", "6:30 am to 10:00 am", "2:30 pm to 6:00 pm"), ("April 1 to May 15", "6:00 am to 9:30 am", "3:00 pm to 6:30 pm"),
 ("May 16 to June 30", "6:00 am to 9:30 am", "3:30 pm to 7:00 pm")]
tt = '<div class="scroll"><table><caption class="skip">Ranthambore safari timings by month</caption><thead><tr><th>Months</th><th>Morning safari</th><th>Afternoon safari</th></tr></thead><tbody>' + \
     "".join(f"<tr><td>{a}</td><td>{b}</td><td>{c}</td></tr>" for a, b, c in TIMES) + "</tbody></table></div><p><small>Timings can change; we confirm them when you book.</small></p>"
pages["index.html"] = pages["index.html"].replace('<div class="scroll"></div>TIMINGS_TABLE', tt)

pages["ranthambore-safari-booking.html"] = page("ranthambore-safari-booking.html", "Book Ranthambore Safari Online | Gypsy & Canter Tickets",
 "Send a Ranthambore safari booking enquiry: choose Gypsy or Canter, morning or afternoon, and your preferred zone. Fast replies from Sawai Madhopur.",
 "", f'''<section><div class="wrap"><h1>Book a Ranthambore safari</h1><p>Tell us your dates and group size. We check availability with the booking system, suggest the best zone and send you a price on WhatsApp.</p>{FORM}
<h2 style="margin-top:50px">What to carry</h2><p>A valid photo ID for every guest, light earth-toned clothing, sunscreen, a hat, and a warm layer for winter mornings. Photographers should bring a zoom lens of 200 mm or longer.</p>
<h2>Safari timings</h2>{tt}</div></section>''', [("Book safari", "/ranthambore-safari-booking")])

zones = [("Zones 1 to 5", "The classic Ranthambore circuit, with lakes, old ruins and some of the park's best-known tigers. Popular, so book early."),
         ("Zones 6 to 10", "Newer and quieter zones with open grassland and hills. Good for tigers and leopards with fewer vehicles."),
         ("Choosing a zone", "Tiger movement changes by season and by cub activity. Tell us your dates and we suggest the zone that currently looks best.")]
pages["ranthambore-safari-zones.html"] = page("ranthambore-safari-zones.html", "Ranthambore Safari Zones Guide | Zones 1-10 Explained",
 "Compare Ranthambore National Park safari zones 1 to 10, closure days and what to expect, then ask us to request your preferred zone.", "",
 f'''<section><div class="wrap"><h1>Ranthambore safari zones</h1><p>Ranthambore has ten safari zones. The Forest Department allots zones on availability, so we list a preference and keep a backup.</p><div class="grid">''' +
 "".join(f'<div class="card{" t" if i==1 else ""}"><h3>{a}</h3><p>{b}</p></div>' for i, (a, b) in enumerate(zones)) +
 '''</div><p class="note">Zones 6 to 10 are closed on Tuesday and Zones 1 to 5 on Wednesday.</p><a class="btn" href="/ranthambore-safari-booking">Request a zone</a></div></section>''',
 [("Safari zones", "/ranthambore-safari-zones")])

tigers = [("Noor (T-39)", "A calm, skilled hunter of Zone 2, known for staying relaxed around vehicles."),
 ("Arrowhead (T-84)", "Carries the Machali bloodline and holds the lakeside territories of Zones 3 and 4."),
 ("Machali (T-16)", "The empress who ruled Ranthambore for almost two decades and raised 11 cubs."),
 ("Lightning (T-83)", "A rising star in Zone 6, named for a bolt-shaped stripe on her flank."),
 ("Krishna (T-19)", "Machali's daughter, who raised five cubs to adulthood, a rare feat in the wild."),
 ("Sultan (T-72)", "The park's largest male, over 250 kg, with a battle-scarred face.")]
pages["ranthambore-tigers.html"] = page("ranthambore-tigers.html", "Famous Ranthambore Tigers | Noor, Arrowhead, Machali, Sultan",
 "Meet the famous tigers of Ranthambore National Park: Noor, Arrowhead, Machali, Lightning, Krishna and Sultan, with zones and family lines.", "",
 '<section><div class="wrap"><h1>Famous tigers of Ranthambore</h1><p>Territories shift over time, so treat zones here as where each tiger is best known.</p><div class="grid">' +
 "".join(f'<div class="card{" t" if i%2 else ""}"><h3>{a}</h3><p>{b}</p></div>' for i, (a, b) in enumerate(tigers)) +
 '</div><p style="margin-top:30px"><a class="btn" href="/ranthambore-safari-booking">Plan a tiger safari</a></p></div></section>', [("Tigers", "/ranthambore-tigers")])

pages["faq.html"] = page("faq.html", "Ranthambore Safari FAQ | Documents, Timings, Zones, Booking",
 "Answers on Ranthambore safari documents, Gypsy vs Canter, zones, best time to visit, booking in advance and sighting chances.", "",
 f'<section><div class="wrap"><h1>Ranthambore safari FAQ</h1>{faq_html}</div></section>', [("FAQ", "/faq")], faq_ld)

pages["contact.html"] = page("contact.html", "Contact The Safari Atlier | Ranthambore Safari Booking, Sawai Madhopur",
 "Call, WhatsApp or email The Safari Atlier in Sawai Madhopur to plan your Ranthambore safari.", "",
 f'''<section><div class="wrap split"><div><h1>Contact us</h1><p><strong>Phone / WhatsApp:</strong> <a href="tel:{PHONE}">{PHONE_SHOW}</a><br><strong>Email:</strong> <a href="mailto:{EMAIL}">{EMAIL}</a><br><strong>Address:</strong> {ADDR}</p>
<a class="btn" href="/ranthambore-safari-booking">Send a booking enquiry</a></div><div>{FORM}</div></div></section>''', [("Contact", "/contact")])

def legal(fn, title, text):
    pages[fn] = page(fn, f"{title} | {BRAND}", f"{title} for {BRAND}.", "", f'<section><div class="wrap"><h1>{title}</h1>{text}<p class="note">Template text: have it reviewed and adapted to your business before publishing.</p></div></section>', [(title, "/" + fn[:-5])])
legal("privacy-policy.html", "Privacy Policy", f"<p>We collect the name, phone, email and travel details you send us only to arrange your safari. We do not sell your data. Contact us at {EMAIL} to correct or delete it.</p>")
legal("terms-and-conditions.html", "Terms &amp; Conditions", "<p>We are a private travel service that helps with safari bookings. Tickets and zones are allotted by the Forest Department. Sightings are never guaranteed. Guests must carry valid photo ID and follow park rules.</p>")
legal("cancellation-policy.html", "Cancellation Policy", "<p>Cancellation and refund terms depend on the Forest Department's rules and the service booked. We state them clearly before you pay. Contact us as early as possible to change dates.</p>")
pages["404.html"] = page("404.html", f"Page not found | {BRAND}", "This page could not be found.", "", '<section><div class="wrap"><h1>Page not found</h1><p>That page does not exist. Try the <a href="/">home page</a> or <a href="/ranthambore-safari-booking">book a safari</a>.</p></div></section>', noindex=True)

for fn, html in pages.items(): w(fn, html)

# ---------- robots, sitemap, htaccess ----------
w("robots.txt", f"User-agent: *\nAllow: /\nDisallow: /404\n\nSitemap: {SITE}/sitemap.xml\n")
prio = {"index.html": "1.0", "ranthambore-safari-booking.html": "0.9", "ranthambore-safari-zones.html": "0.8", "ranthambore-tigers.html": "0.7", "faq.html": "0.7", "contact.html": "0.6"}
urls = "".join(f"<url><loc>{SITE}{'/' if f=='index.html' else '/'+f[:-5]}</loc><lastmod>{TODAY}</lastmod><changefreq>{'weekly' if f=='index.html' else 'monthly'}</changefreq><priority>{p}</priority></url>"
               for f, p in {**prio, "privacy-policy.html": "0.2", "terms-and-conditions.html": "0.2", "cancellation-policy.html": "0.2"}.items())
w("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">{urls}</urlset>')
w(".htaccess", """RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}/$1 [R=301,L]
RewriteCond %{REQUEST_FILENAME} !-d
RewriteCond %{REQUEST_FILENAME}.html -f
RewriteRule ^(.+?)/?$ $1.html [L]
RewriteCond %{THE_REQUEST} \\s/+(.+?)\\.html[\\s?] [NC]
RewriteRule ^ /%1 [R=301,L]
ErrorDocument 404 /404.html
<IfModule mod_expires.c>
ExpiresActive On
ExpiresByType image/svg+xml "access plus 1 month"
ExpiresByType image/png "access plus 1 month"
ExpiresByType text/css "access plus 1 week"
</IfModule>
<IfModule mod_deflate.c>
AddOutputFilterByType DEFLATE text/html text/css application/javascript image/svg+xml application/json
</IfModule>
""")
print("built", len(pages), "pages")
