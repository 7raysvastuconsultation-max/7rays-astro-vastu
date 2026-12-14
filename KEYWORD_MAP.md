# 7Rays Astro Vastu — Master Keyword Map & Cannibalization Defense Architecture

> **Authoritative Invariant**: Every primary search query is owned by **exactly one canonical URL**.
> No two pages on `7raysastrovastu.in` may target, optimize for, or compete for the same primary search intent.
> Version: 1.0 (2026 Production Baseline)
> Reference Framework: Senior Technical SEO & Search Central Invariants

---

## 1. Anti-Cannibalization Invariants & Query Boundaries

To prevent search intent fragmentation, Google query-splitting, and internal ranking cannibalization, the site enforces strict hierarchical partitioning:

1. **National Pillar vs. Local Landing Page Separation**:
   - `/vastu/residential/` owns all pan-India, general home Vastu queries.
   - `/locations/bangalore/residential-vastu/` owns location-qualified Bangalore residential queries.
   - Bangalore locality pages (`/locations/hsr-layout/`, `/locations/whitefield/`, etc.) own hyper-local residential/office intent for that specific neighborhood only.
2. **Apartment Intent Tri-Partitioning**:
   - `/vastu/apartment-vastu/`: Pan-India commercial investigation & service offerings for high-rise apartments and leased flats.
   - `/locations/bangalore/apartment-vastu/`: Bangalore-specific apartment consultations, addressing high-density IT corridor towers and local RWA bylaws.
   - `/blog/vastu-for-modern-apartments-in-bangalore/`: Informational overview of architectural challenges in urban apartments.
   - `/blog/bangalore-apartment-vastu-checklist-before-buying/`: Informational pre-purchase evaluation checklist for homebuyers before signing agreement.
3. **Workplace & Commercial Scope Partitioning**:
   - `/vastu/commercial/`: Broad umbrella service for commercial enterprises, retail showrooms, co-working spaces, and businesses across India.
   - `/vastu/office-vastu/`: Specialized workplace desk ergonomics, executive cabin seating, and team productivity.
   - `/vastu/corporate/`: Enterprise-level headquarter planning, corporate campus zoning, and multi-floor real estate audits.
   - `/locations/bangalore/commercial-vastu/`: Commercial consultations conducted within Bengaluru commercial districts.
   - `/locations/bangalore/office-vastu/`: IT tech parks and office cabin consulting in Bengaluru corridors.
4. **Non-Demolition Intent Partitioning**:
   - `/vastu/non-demolition/`: Pan-India national service page for structural preservation, metallic inlays (brass, copper, zinc, lead), and non-invasive energy alignment.
   - `/locations/bangalore/non-demolition-vastu/`: Bangalore apartment and leased office non-demolition consultations.
   - `/blog/vastu-remedies-without-demolition-modern-apartments/`: Purely informational guide explaining the physics and methodology of elemental remedies.
5. **Astro-Vastu Synthesis vs. Individual Verticals**:
   - `/services/astro-vastu-synthesis`: Unique hybrid methodology integrating Janma Kundli (horoscope) with 16-zone spatial mapping.
   - `/astrology/*`: Pure birth chart, career, marriage, and business astrological readings without architectural mapping.
   - `/vastu/*`: Spatial architectural alignment without mandatory individual horoscopic analysis.

6. **Main Entrance Intent Partitioning**:
   - `/vastu/residential/`: Broad residential entry guidelines within complete home layouts.
   - `/blog/main-entrance-vastu-direction-padas-remedies/`: Deep informational technical guide explaining the 32-pada angular matrix, deity energies, cardinal directional evaluations, and non-demolition metallic threshold corrections.
   - `/blog/north-facing-house-vastu-plan/`: Focuses exclusively on complete North-facing layout blueprints, Kuber zone, and room placements.
   - `/blog/south-facing-house-vastu-myths/`: Focuses on debunking South-facing house taboos and overall South-quadrant spatial planning.

---

## 2. Master URL & Keyword Allocation Matrix

### 2.1 Core Brand, Authority & Conversion Hubs

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/` | 7rays astro vastu | vastu consultant india, scientific vastu shastra, vastu purusha mandala, rishwa sinha vastu | Navigational / Brand | `Organization`, `LocalBusiness`, `WebSite` | Owns brand terms, founder identity, and umbrella philosophy. Defers specific service intent to dedicated service pages. **Must not target "vastu consultant in Bangalore" in title/H1** (retargeted 2026-12-04; links to `/locations/bangalore/` with that anchor). |
| `https://7raysastrovastu.in/about/` | about 7rays astro vastu | rishwa sinha vastu consultant, certified vastu expert bangalore, scientific vastu methodology | Informational / Brand | `AboutPage`, `Person` | Focuses exclusively on consultant qualifications, 5+ years experience, and foundational values. |
| `https://7raysastrovastu.in/consultant/rishwa-sinha/` | rishwa sinha | rishwa sinha vastu, certified vastu consultant rishwa sinha, vastu expert bangalore | Navigational / Entity | `ProfilePage`, `Person` | Authoritative entity profile for founder E-E-A-T. Captures personal name queries. |
| `https://7raysastrovastu.in/the-7-rays/` | the 7 rays vastu philosophy | solar spectrum vastu, seven rays cosmic energy, subtle energy healing vastu | Informational | `Article`, `BreadcrumbList` | Explains the esoteric and scientific theory of the seven cosmic rays. Avoids commercial service CTAs. |
| `https://7raysastrovastu.in/process/` | vastu consultation process | how vastu consultation works, 16 zone vastu analysis steps, what happens during vastu audit | Informational | `ItemPage`, `BreadcrumbList` | Details the 4-stage audit workflow (Intake, Mapping, Remedial Prescription, Follow-up). |
| `https://7raysastrovastu.in/contact/` | contact 7rays astro vastu | vastu consultant phone number, book vastu consultation bangalore, 7rays contact | Transactional | `ContactPage` | Conversion capture only. Contains official NAP, phone number (+91 70910 21616), and intake form. |
| `https://7raysastrovastu.in/faq/` | vastu shastra questions | common vastu questions, non demolition vastu faqs, astro vastu answers | Informational | `FAQPage` | Aggregates general FAQs across all disciplines. Cross-links to specific service pages for deep dives. |
| `https://7raysastrovastu.in/sitemap/` | 7rays sitemap | site index 7rays astro vastu, html sitemap | Navigational | `ItemPage` | Complete HTML navigational directory for crawlers and human visitors. |
| `https://7raysastrovastu.in/shop/` | authentic vastu remedies shop | metallic vastu inlays, brass strips for vastu, copper wire vastu remedy, zinc dividers | Commercial Investigation | `CollectionPage` | Catalog of authentic metallic inlay materials (brass, copper, zinc, lead). Strictly adheres to no-gemstone policy. |

---

### 2.2 Pan-India Core Service Hubs

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/vastu-services/` | vastu consultation services india | professional vastu services, scientific vastu consultants, residential commercial vastu | Commercial Investigation | `CollectionPage`, `Service` | High-level category hub. Must link to individual service leaf pages without stealing leaf-specific queries. |
| `https://7raysastrovastu.in/vastu/residential/` | residential vastu consultant | home vastu consultation, vastu for house, vastu for flats and villas, scientific residential vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | **Owns all national residential home Vastu queries.** Defers Bengaluru-specific queries to Bangalore residential page. |
| `https://7raysastrovastu.in/vastu/apartment-vastu/` | apartment vastu consultant | vastu for flats, high rise apartment vastu remedies, flat entrance vastu, vastu for leased apartment | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Owns pan-India apartment and multi-storey flat queries. Emphasizes non-structural constraints in leased/owned flats. |
| `https://7raysastrovastu.in/vastu/commercial/` | commercial vastu consultant | vastu for business premises, commercial space vastu, retail shop vastu, commercial showroom vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | **Owns broad commercial and retail space queries nationwide.** Links down to specialized office and corporate pages. |
| `https://7raysastrovastu.in/vastu/office-vastu/` | office vastu consultant | vastu for office layout, executive cabin vastu direction, office seating vastu, it office vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses strictly on office interiors, desk orientations, conference rooms, and workforce productivity. |
| `https://7raysastrovastu.in/vastu/corporate/` | corporate vastu consultation | enterprise vastu services, vastu for corporate headquarters, large business campus vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Targets enterprise leadership, corporate HQs, and multi-floor commercial complexes. |
| `https://7raysastrovastu.in/vastu/industrial/` | industrial vastu consultant | factory vastu consultation, manufacturing plant vastu layout, warehouse vastu shastra, industrial plot vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | **Owns all industrial, factory, warehouse, and heavy machinery layout queries.** |
| `https://7raysastrovastu.in/vastu/non-demolition/` | vastu without demolition | non demolition vastu remedies, vastu correction without structural changes, metallic strips for vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on remedial techniques: elemental metal inlays (brass, copper, zinc, lead), color balancing, and directional remedies. |
| `https://7raysastrovastu.in/services/online-vastu-consultation/` | online vastu consultation | remote vastu audit, cad blueprint vastu consultation, online vastu expert india | Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Captures users seeking remote digital consultations via floor plans, Google Earth, and video calls. |
| `https://7raysastrovastu.in/services/astro-vastu-synthesis/` | astro vastu consultation | astro vastu consultant, horoscope and vastu synthesis, kundli based vastu remedies, janma kundli vastu | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | **Sole owner of Astro-Vastu synthesis queries.** Connects personal planetary Dasha cycles with 16-zone spatial grids. |
| `https://7raysastrovastu.in/vastu-services/vastu-audit/` | vastu audit service | comprehensive vastu inspection, home vastu energy audit, 16 zone energy assessment | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on the diagnostic evaluation phase: digital compass mapping, Gauss meter scans, and report generation. |
| `https://7raysastrovastu.in/international/` | international vastu consultation | global vastu consultant, vastu for nri homes, online vastu usa uk dubai | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Targets NRI and international property owners requiring remote timezone-flexible audits. |

---

### 2.3 Astrology Consultation Services

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/astrology/` | vedic astrology consultation | certified vedic astrologer, online astrology reading india, authentic horoscope analysis | Commercial / Informational | `CollectionPage`, `Service` | Umbrella hub for Vedic astrological services. Links to specific life-domain sub-services. |
| `https://7raysastrovastu.in/astrology/birth-chart/` | birth chart reading | janma kundli analysis, online kundali reading, lagna chart evaluation, dasha analysis | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Dedicated to foundational natal chart (Janma Kundli) analysis and planetary positions. |
| `https://7raysastrovastu.in/astrology/career/` | career astrology consultation | job promotion astrology, business vs job horoscope, 10th house astrology guidance | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Strictly targets career, professional path, and workplace advancement queries. |
| `https://7raysastrovastu.in/astrology/business/` | business astrology consultation | horoscope for business partnership, company registration muhurat, financial astrology | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on commercial venture timing, partnership compatibility, and enterprise growth. |
| `https://7raysastrovastu.in/astrology/marriage/` | marriage astrology consultation | kundali matching for marriage, relationship horoscope analysis, 7th house astrology | Commercial / Transactional | `Service`, `FAQPage`, `BreadcrumbList` | Targets matrimonial compatibility, marital harmony, and relationship timing. |

---

### 2.4 Bengaluru Location Master & Specialized Service Pages

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/locations/` | vastu consultant locations | vastu consultant bangalore and metro cities, vastu consultation service areas | Navigational | `CollectionPage` | Gateway directory for all geographical hubs (Bangalore and Pan-India regional metros). |
| `https://7raysastrovastu.in/locations/bangalore/` | vastu consultant bangalore | best vastu consultant in bangalore, vastu consultant in bangalore, vastu consultants in bangalore, vastu consulting in bangalore, vastu expert in bangalore, top vastu expert bangalore, scientific vastu consultant bengaluru | Commercial / Local | `LocalBusiness`, `FAQPage`, `BreadcrumbList` | **Primary local money page.** Owns all general Bangalore Vastu searches and physical office entity signals in Dasarahalli. |
| `https://7raysastrovastu.in/locations/bangalore/residential-vastu/` | residential vastu consultant bangalore | home vastu consultation bangalore, vastu for house in bangalore, villa vastu bangalore | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Owns Bangalore-specific residential home, independent villa, and plotted development queries. |
| `https://7raysastrovastu.in/locations/bangalore/commercial-vastu/` | commercial vastu consultant bangalore | office vastu in bangalore, vastu for commercial space bengaluru, business vastu bangalore | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Owns Bangalore commercial retail, co-working, and business property queries. |
| `https://7raysastrovastu.in/locations/bangalore/industrial-vastu/` | industrial vastu consultant bangalore | factory vastu consultant bangalore, peenya factory vastu, bommasandra industrial vastu | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Targets manufacturing hubs in Bengaluru (Peenya, Bommasandra, Bidadi, Dabaspet). |
| `https://7raysastrovastu.in/locations/bangalore/apartment-vastu/` | apartment vastu consultant bangalore | flat vastu in bangalore, high rise apartment vastu bangalore, vastu for bangalore flats | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | **Dedicated to Bangalore apartment owners.** Targets high-density corridor flats (Whitefield, Bellandur, Sarjapur). |
| `https://7raysastrovastu.in/locations/bangalore/office-vastu/` | office vastu consultant bangalore | it office vastu bangalore, executive cabin vastu bengaluru, tech park office vastu | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Focuses on Bangalore's IT tech corridors and startup offices (Manyata, Ecospace, Bagmane). |
| `https://7raysastrovastu.in/locations/bangalore/non-demolition-vastu/` | non demolition vastu bangalore | vastu remedies without demolition bangalore, flat vastu correction bangalore | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Targets Bangalore tenants and apartment owners prohibited from civil remodeling. |
| `https://7raysastrovastu.in/locations/bangalore/vastu-audit/` | vastu audit in bangalore | on site vastu visit bangalore, home energy audit bengaluru, compass audit bangalore | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Targets physical on-site diagnostic visits and instrument audits across Bengaluru. |
| `https://7raysastrovastu.in/locations/bangalore/astrology/` | astrologer in bangalore | best astrologer bangalore, vedic astrology consultation bengaluru, horoscope reading bangalore | Commercial / Local | `Service`, `LocalBusiness`, `FAQPage` | Captures localized Vedic astrology and horoscope reading searches within Bangalore. |

---

### 2.5 Bengaluru 20 Neighborhood Locality Pages

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/locations/indiranagar/` | vastu consultant indiranagar | vastu in indiranagar bangalore, office vastu 100 feet road indiranagar | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Indiranagar residential bungalows and retail high-street commercial queries. |
| `https://7raysastrovastu.in/locations/hsr-layout/` | vastu consultant hsr layout | vastu in hsr layout, startup office vastu hsr layout, flat vastu hsr sectors | Local / Transactional | `LocalBusiness`, `FAQPage` | **Resolved HSR intent**: Focuses on startup tech offices and multi-sector residential plots. |
| `https://7raysastrovastu.in/locations/koramangala/` | vastu consultant koramangala | vastu expert koramangala, commercial vastu 80 feet road koramangala | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Koramangala startup hubs, co-working spaces, and premium residences. |
| `https://7raysastrovastu.in/locations/whitefield/` | vastu consultant whitefield | flat vastu whitefield, itpl office vastu, apartment vastu consultant whitefield | Local / Transactional | `LocalBusiness`, `FAQPage` | Focuses on major gated high-rise apartment communities and ITPL tech campuses. |
| `https://7raysastrovastu.in/locations/hebbal/` | vastu consultant hebbal | vastu in hebbal, bellary road apartment vastu, north bangalore vastu consultant | Local / Transactional | `LocalBusiness`, `FAQPage` | Focuses on North Bangalore high-rises, airport corridor developments, and villas. |
| `https://7raysastrovastu.in/locations/sarjapur-road/` | vastu consultant sarjapur road | apartment vastu sarjapur road, villa vastu sarjapur, tech corridor vastu bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Targets high-growth gated villa communities and multi-tower apartment societies. |
| `https://7raysastrovastu.in/locations/electronic-city/` | vastu consultant electronic city | vastu for office electronic city, phase 1 flat vastu, phase 2 apartment vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Targets IT industrial campuses, tech workspaces, and surrounding residential flats. |
| `https://7raysastrovastu.in/locations/jayanagar/` | vastu consultant jayanagar | vastu in jayanagar bangalore, traditional home vastu jayanagar | Local / Transactional | `LocalBusiness`, `FAQPage` | Focuses on South Bangalore heritage plotted houses, bungalows, and retail shopping complexes. |
| `https://7raysastrovastu.in/locations/marathahalli/` | vastu consultant marathahalli | vastu in marathahalli, outer ring road apartment vastu, flat vastu marathahalli | Local / Transactional | `LocalBusiness`, `FAQPage` | Targets ORR tech corridor commuters, rental apartments, and retail high streets. |
| `https://7raysastrovastu.in/locations/yelahanka/` | vastu consultant yelahanka | vastu expert yelahanka, plotted layout vastu yelahanka new town | Local / Transactional | `LocalBusiness`, `FAQPage` | Focuses on plotted layouts, independent villas, and emerging North Bengaluru apartments. |
| `https://7raysastrovastu.in/locations/banashankari/` | vastu consultant banashankari | vastu in banashankari, bsk 2nd stage vastu, south bangalore home vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Focuses on multi-stage residential developments, independent homes, and family retail. |
| `https://7raysastrovastu.in/locations/malleshwaram/` | vastu consultant malleshwaram | vastu in malleshwaram bangalore, traditional residential vastu malleshwaram | Local / Transactional | `LocalBusiness`, `FAQPage` | Focuses on traditional residential estates, heritage houses, and local commercial shops. |
| `https://7raysastrovastu.in/locations/bellandur/` | vastu consultant bellandur | vastu in bellandur bangalore, outer ring road office vastu, ecospace flat vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Bellandur and Outer Ring Road tech enterprise corridors and high-rise gated society queries. |
| `https://7raysastrovastu.in/locations/btm-layout/` | vastu consultant btm layout | vastu in btm layout, btm 1st stage vastu, btm 2nd stage office vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns BTM 1st & 2nd Stage compact multi-storey builder floors and boutique startup office queries. |
| `https://7raysastrovastu.in/locations/bannerghatta-road/` | vastu consultant bannerghatta road | vastu in bannerghatta road bangalore, arekere flat vastu, hulimavu villa vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Bannerghatta Road, Arekere, Hulimavu, and JP Nagar Extension gated communities and villa queries. |
| `https://7raysastrovastu.in/locations/kalyan-nagar/` | vastu consultant kalyan nagar | vastu in kalyan nagar bangalore, hrbr layout vastu, kammanahalli commercial vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Kalyan Nagar, HRBR Layout, and Kammanahalli high-street retail and residential duplex queries. |
| `https://7raysastrovastu.in/locations/thanisandra/` | vastu consultant thanisandra | vastu in thanisandra main road, manyata tech park office vastu, bhartiya city flat vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Thanisandra township megatowers, Bhartiya City apartments, and Manyata tech enterprise queries. |
| `https://7raysastrovastu.in/locations/rr-nagar/` | vastu consultant rr nagar | vastu consultant rajarajeshwari nagar, beml layout vastu, ideal homes bungalow vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Rajarajeshwari Nagar (RR Nagar) independent plotted bungalows, villas, and multi-level residence queries. |
| `https://7raysastrovastu.in/locations/basavanagudi/` | vastu consultant basavanagudi | vastu in basavanagudi bangalore, gandhi bazaar shop vastu, dvg road commercial vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Basavanagudi heritage ancestral bungalows, traditional family courtyards, and DVG Road retail queries. |
| `https://7raysastrovastu.in/locations/kanakapura-road/` | vastu consultant kanakapura road | vastu in kanakapura road bangalore, konanakunte flat vastu, thalaghattapura villa vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Kanakapura Road metro corridor gated communities, pre-handover apartment audits, and green township queries. |
| `https://7raysastrovastu.in/locations/jp-nagar/` | vastu consultant jp nagar | vastu in jp nagar bangalore, dollars colony vastu jp nagar, flat vastu jp nagar phases | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns JP Nagar Phases 1 to 9, Dollars Colony (JP Nagar), and Brigade Millennium corridor residential queries. |
| `https://7raysastrovastu.in/locations/rajajinagar/` | vastu consultant rajajinagar | vastu in rajajinagar bangalore, dr rajkumar road office vastu, commercial showroom vastu rajajinagar | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Rajajinagar commercial high-street retail showrooms, Dr. Rajkumar Road corporate offices, and heritage residential queries. |
| `https://7raysastrovastu.in/locations/hennur-road/` | vastu consultant hennur road | vastu in hennur road bangalore, bagalur flat vastu, airport corridor villa vastu hennur | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Hennur Road, Bagalur expansion belt, and airport link gated high-rise society and luxury villa queries. |
| `https://7raysastrovastu.in/locations/cv-raman-nagar/` | vastu consultant cv raman nagar | vastu in kaggadasapura, bagmane tech park office vastu, flat vastu cv raman nagar | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns CV Raman Nagar, Kaggadasapura, and Bagmane Tech Park tech employee residential apartments and office cabin queries. |
| `https://7raysastrovastu.in/locations/peenya/` | industrial vastu consultant peenya | factory vastu peenya industrial area, manufacturing plant vastu tumkur road, warehouse vastu peenya | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Peenya Industrial Area (1st–4th Phases) and Tumkur Road heavy machinery, manufacturing plant, and warehouse queries. |
| `https://7raysastrovastu.in/locations/sadashivanagar/` | vastu consultant sadashivanagar | luxury bungalow vastu sadashivanagar, rmv extension villa vastu, heritage estate vastu bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Sadashivanagar and RMV Extension luxury standalone bungalows, diplomats' residences, and heritage estate queries. |
| `https://7raysastrovastu.in/locations/devanahalli/` | vastu consultant devanahalli | plotted layout vastu devanahalli, airport city villa vastu, kiadb aerospace park industrial vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Devanahalli aerotropolis plotted layouts, pre-construction villa blueprints, and KIADB Aerospace Park queries. |
| `https://7raysastrovastu.in/locations/kengeri/` | vastu consultant kengeri | vastu in kengeri satellite town, mysore road flat vastu, independent house vastu kengeri | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Kengeri Satellite Town, Mysore Road metro corridor, and West Bangalore independent house and builder floor queries. |
| `https://7raysastrovastu.in/locations/sahakar-nagar/` | vastu consultant in sahakar nagar bangalore | vastu for villas in sahakar nagar, sahakara nagar vastu expert | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Sahakar Nagar, CQAL Layout, Byatarayanapura, and North Bangalore luxury plotted villa queries. |
| `https://7raysastrovastu.in/locations/yeshwanthpur/` | vastu consultant in yeshwanthpur | commercial vastu consultant yeshwanthpur, apmc yard vastu expert bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Yeshwanthpur commercial wholesale, APMC trade units, and Tumkur Road metro corridor queries. |
| `https://7raysastrovastu.in/locations/kr-puram/` | vastu consultant in kr puram | vastu consultant bhattarahalli, old madras road apartment vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns KR Puram, TC Palya, and Old Madras Road lakefront high-rise and plotted queries. |
| `https://7raysastrovastu.in/locations/mahadevapura/` | vastu consultant in mahadevapura | vastu for apartments in hoodi, outer ring road vastu consultant bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Mahadevapura, Hoodi, and Bagmane Tech Park residential high-rise Mivan and shear wall queries. |
| `https://7raysastrovastu.in/locations/domlur/` | vastu consultant in domlur | vastu expert embassy golf links, amarjyoti layout luxury vastu bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Domlur, EGL corporate executive cabins, and Amarjyoti Layout luxury penthouses queries. |
| `https://7raysastrovastu.in/locations/frazer-town/` | vastu consultant in frazer town | vastu consultant pulakeshinagar, richards town heritage vastu bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Frazer Town, Pulakeshinagar, Cox Town, and Richards Town heritage and modern redevelopment queries. |
| `https://7raysastrovastu.in/locations/kasturi-nagar/` | vastu consultant in kasturi nagar | builder floor vastu kasturi nagar, benniganahalli vastu services | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Kasturi Nagar and Benniganahalli builder floors, duplexes, and tech professional housing queries. |
| `https://7raysastrovastu.in/locations/vijayanagar/` | vastu consultant in vijayanagar bangalore | vastu expert rpc layout, west bangalore family home vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Vijayanagar, RPC Layout, and Chord Road multi-generational family home and retail shop queries. |
| `https://7raysastrovastu.in/locations/nagawara/` | vastu consultant in nagawara | vastu expert manyata tech park, nagawara lake apartment vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Nagawara junction, Manyata tech corridor, and high-rise lakeview apartment queries. |
| `https://7raysastrovastu.in/locations/banaswadi/` | vastu consultant in banaswadi | vastu for duplex in banaswadi, subbannapalya vastu consultant | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Banaswadi, Subbannapalya, and HRBR border residential duplex and compact flat queries. |
| `https://7raysastrovastu.in/locations/hbr-layout/` | vastu consultant in hbr layout | vastu consultant nagawara ring road, hbr layout plotted house vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns HBR Layout 1st to 5th blocks, Outer Ring Road service avenues, and BDA multi-tier homes. |
| `https://7raysastrovastu.in/locations/kammanahalli/` | vastu consultant in kammanahalli | commercial vastu nehru road kammanahalli, retail vastu consultant bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Kammanahalli Main Road, Nehru Road high-street retail, cafes, and duplex redevelopments. |
| `https://7raysastrovastu.in/locations/jalahalli/` | vastu consultant in jalahalli | vastu for bungalows in jalahalli, bel colony vastu consultant bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Jalahalli East/West, HMT township, BEL colony, and natural sloping plotted bungalow queries. |
| `https://7raysastrovastu.in/locations/vidyaranyapura/` | vastu consultant in vidyaranyapura | bda plot vastu vidyaranyapura, bel layout vastu expert bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Vidyaranyapura, BEL Layout, Thindlu, and North Bangalore multi-generational family homes. |
| `https://7raysastrovastu.in/locations/bommanahalli/` | vastu consultant in bommanahalli | apartment vastu begur road bommanahalli, hosur road commercial vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Bommanahalli, Begur Road, Hosur Highway transit corridor, and SME industrial units. |
| `https://7raysastrovastu.in/locations/basaveshwaranagar/` | vastu consultant in basaveshwaranagar | vastu consultant gruhalakshmi layout, west bangalore family home vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Basaveshwaranagar, KHBF Layout, Gruhalakshmi Layout, and traditional West Bangalore family homes. |
| `https://7raysastrovastu.in/locations/richmond-town/` | vastu consultant in richmond town | luxury penthouse vastu richmond road, langford town corporate vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Richmond Town, Langford Town, central luxury penthouses, and boutique corporate suites. |
| `https://7raysastrovastu.in/locations/ulsoor/` | vastu consultant in ulsoor | lake view apartment vastu ulsoor, bazaar street commercial vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Ulsoor Lake promenade, Someshwara temple precinct, Bazaar Street retail, and Cambridge Layout border. |
| `https://7raysastrovastu.in/locations/padmanabhanagar/` | vastu consultant in padmanabhanagar | vastu expert deve gowda road, south bangalore plotted villa vastu | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Padmanabhanagar, Deve Gowda Road, Kadirenahalli, and doctor clinic / family duplex queries. |
| `https://7raysastrovastu.in/locations/kudlu-gate/` | vastu consultant in kudlu gate | mivan apartment vastu kudlu gate, haralur road high rise vastu bangalore | Local / Transactional | `LocalBusiness`, `FAQPage` | Owns Kudlu Gate, Haralur Road, Singasandra, and high-rise Mivan shear wall gated societies. |

---

### 2.6 Pan-India Regional Metro Hubs (Remote Consultations)

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/locations/mumbai/` | vastu consultant mumbai | vastu in mumbai, high rise flat vastu mumbai, south mumbai vastu consultation | Commercial / Regional | `Service`, `FAQPage`, `BreadcrumbList` | Positions remote CAD and on-site visits for sea-facing penthouses, MMR high-rises, and corporate offices. |
| `https://7raysastrovastu.in/locations/delhi-ncr/` | vastu consultant delhi ncr | vastu expert gurgaon, noida apartment vastu, south delhi villa vastu | Commercial / Regional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on NCR high-rises, builder floors, and corporate IT parks across Gurgaon and Noida. |
| `https://7raysastrovastu.in/locations/hyderabad/` | vastu consultant hyderabad | vastu in hyderabad, hitup city office vastu, gachibowli flat vastu | Commercial / Regional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on HITEC City IT campuses, Gachibowli high-rises, and Jubilee Hills villas. |
| `https://7raysastrovastu.in/locations/pune/` | vastu consultant pune | vastu in pune, hinjewadi flat vastu, baner apartment vastu consultant | Commercial / Regional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on Hinjewadi IT professionals, Baner/Kothrud apartments, and manufacturing units. |
| `https://7raysastrovastu.in/locations/kolkata/` | vastu consultant kolkata | vastu expert kolkata, salt lake office vastu, new town apartment vastu | Commercial / Regional | `Service`, `FAQPage`, `BreadcrumbList` | Focuses on Salt Lake IT offices, New Town multi-storey apartments, and traditional residences. |

---

### 2.7 Educational Knowledge Base & Editorial Blog Articles

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/blog/` | vastu blog india | vastu shastra articles, scientific vastu tips, vedic astrology insights | Informational | `CollectionPage`, `Blog` | Blog index. Lists educational articles categorized by topic. |
| `https://7raysastrovastu.in/blog/how-to-choose-vastu-consultation-services/` | how to choose vastu consultant | what to look for in vastu consultant, certified vastu expert questions, fake vastu warning | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Educates buyers on evaluating qualifications, avoiding demolition fraud, and checking credentials. |
| `https://7raysastrovastu.in/blog/vastu-for-modern-apartments-in-bangalore/` | vastu for modern apartments | apartment vastu challenges, high rise flat vastu tips, non structural vastu for apartments | Informational | `Article`, `FAQPage`, `BreadcrumbList` | **Informational editorial**. Analyzes common structural constraints in modern builder layouts. |
| `https://7raysastrovastu.in/blog/bangalore-apartment-vastu-checklist-before-buying/` | apartment vastu checklist before buying | flat purchase vastu checklist, vastu audit before token money, apartment selection vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | **Pre-purchase decision guide**. Step-by-step checklist for buyers evaluating builder blueprints. |
| `https://7raysastrovastu.in/blog/main-entrance-vastu-direction-padas-remedies/` | main entrance vastu | best direction for main door as per vastu, 32 entrance padas vastu, main entrance vastu remedies without demolition | Informational | `Article`, `FAQPage`, `BreadcrumbList` | **Main entrance authority guide**. Details 32 door padas, auspicious zones, and non-demolition threshold remedies. |
| `https://7raysastrovastu.in/blog/vastu-remedies-without-demolition-modern-apartments/` | vastu remedies without demolition | how to fix vastu dosh without breaking walls, metal strip vastu remedies, non demolition techniques | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Educational guide explaining the physics, metallurgy, and zone balancing of non-demolition tools. |
| `https://7raysastrovastu.in/blog/vastu-principles-every-homeowner-should-know/` | basic vastu principles for home | vastu tips for homeowners, 16 vastu zones explained, 5 elements vastu pancha tattva | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Comprehensive introductory primer on elemental directions and zone functions. |
| `https://7raysastrovastu.in/blog/best-directions-for-home-office/` | best vastu direction for home office | work from home vastu, wfh desk direction vastu, study table vastu direction | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Practical WFH desk placements, lighting, and laptop orientations for professionals. |
| `https://7raysastrovastu.in/blog/master-bedroom-vastu-guidelines/` | master bedroom vastu direction | southwest bedroom vastu, bed placement vastu rules, sleep direction according to vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Rules for Southwest sector alignment, head-sleeping directions, and avoiding mirrors. |
| `https://7raysastrovastu.in/blog/kitchen-vastu-direction-guide/` | kitchen direction as per vastu | kitchen vastu direction, vastu for kitchen, kitchen stove direction as per vastu, gas stove direction as per vastu, hob position as per vastu, vastu for kitchen sink and stove, cooking direction as per vastu, sink direction as per vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Zone-by-zone kitchen direction table, gas stove and cooking direction, hob types (built-in, induction, island), sink-stove separation by layout. Sole owner of residential kitchen-direction queries; commercial kitchen queries stay with `/blog/restaurant-and-hospitality-vastu/`. |
| `https://7raysastrovastu.in/blog/bathroom-toilet-vastu-remedies/` | bathroom toilet vastu remedies | north east toilet vastu remedy, toilet seat direction vastu, bathroom dosh correction | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Non-demolition metal wire/strip remedies for misaligned toilets and drainage sectors. |
| `https://7raysastrovastu.in/blog/north-facing-house-vastu-plan/` | north facing house vastu plan | kubera direction vastu, north facing main door benefits, north entrance pada rules | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Analysis of North-facing layouts, entrance pada divisions, and common placement myths. |
| `https://7raysastrovastu.in/blog/south-facing-house-vastu-myths/` | south facing house vastu myths | is south facing house bad in vastu, south facing entrance remedies, yama direction vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Debunks myths around South-facing properties with classical texts and architectural Pada rules. |
| `https://7raysastrovastu.in/blog/office-layout-executive-cabin-vastu/` | office layout vastu guidelines | md cabin vastu direction, ceo desk placement vastu, conference room vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | In-depth layout guide for executive leadership cabins, accounts desks, and reception areas. |
| `https://7raysastrovastu.in/blog/retail-store-and-showroom-vastu/` | retail store vastu | showroom cash counter vastu, retail store entrance direction, display rack vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Focuses on pedestrian circulation, cash box placement, and merchandise display energy. |
| `https://7raysastrovastu.in/blog/restaurant-and-hospitality-vastu/` | restaurant vastu guidelines | commercial kitchen vastu direction, restaurant seating vastu, bar counter vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Guidelines for dining layouts, commercial ranges, freezer storage, and bar orientation. |
| `https://7raysastrovastu.in/blog/factory-machinery-and-raw-material-vastu/` | factory machinery placement vastu | industrial plant vastu layout, transformer boiler vastu direction, factory dispatch vastu | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Technical zoning for heavy equipment tonnage, generator sets, and dispatch bays. |
| `https://7raysastrovastu.in/blog/how-geopathic-stress-causes-insomnia-and-fatigue/` | geopathic stress vastu | earth radiation sleep issues, dowsing rods geopathic stress, gauss meter electromagnetic scan | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Scientific overview of subterranean water veins, magnetic grid lines, and diagnostic tools. |
| `https://7raysastrovastu.in/blog/what-is-vedic-astrology-birth-chart-guide/` | what is vedic astrology birth chart | how to read janma kundli, 12 houses vedic astrology, ascendant lagna meaning | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Educational primer explaining the 12 houses, zodiac signs, and planetary rulerships. |
| `https://7raysastrovastu.in/blog/career-astrology-professional-path-guidelines/` | career astrology guidelines | 10th house career planetary indicators, saturn job changes astrology, promotion timing kundli | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Detailed guide on assessing vocation, planetary periods, and career inflection points. |
| `https://7raysastrovastu.in/blog/astrology-vs-vastu-difference-and-synthesis/` | vastu vs astrology | astrology vs vastu, astrology vs vastu difference, difference between vastu and astrology, how horoscope and vastu work together (not: astro vastu consultation — services page; vastu & astrology consultation — homepage) | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Compares spatial external environment (Vastu) with internal karmic timeline (Astrology). |
| `https://7raysastrovastu.in/blog/understanding-dasha-cycles-and-transitions/` | understanding dasha cycles astrology | vimshottari dasha transitions, mahadasha antardasha effects, major dasha shifts | Informational | `Article`, `FAQPage`, `BreadcrumbList` | Explains Vimshottari Dasha mechanics, timing life transitions, and remedial pacing. |

---

### 2.8 Real Estate Case Studies & Proof Points

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/case-studies/` | vastu consultation case studies | real life vastu case studies, scientific vastu results, before after vastu audit | Informational | `CollectionPage` | Directory of verified architectural case study narratives. |
| `https://7raysastrovastu.in/case-studies/whitefield-apartment-health-harmony/` | whitefield apartment vastu case study | 3bhk flat vastu remedies whitefield, apartment sleep correction case study | Informational | `Article` | Anonymized case study of bedroom alignment and zinc metallic strip threshold inlays. |
| `https://7raysastrovastu.in/case-studies/fintech-startup-growth-hsr-layout/` | hsr layout office vastu case study | startup office vastu hsr layout, executive cabin alignment case study | Informational | `Article` | Anonymized case study of tech startup desk layout and cash flow sector realignment. |
| `https://7raysastrovastu.in/case-studies/corporate-office-bangalore/` | corporate office vastu case study bangalore | tech park commercial vastu case study, corporate conference room alignment | Informational | `Article` | Anonymized case study of enterprise IT office layout and leadership cabin zoning. |
| `https://7raysastrovastu.in/case-studies/luxury-residence-mumbai/` | luxury residence vastu case study mumbai | coastal penthouse vastu audit, 16 zone cad overlay case study | Informational | `Article` | Anonymized case study of high-rise penthouse entrance pada alignment using brass dividers. |
| `https://7raysastrovastu.in/case-studies/villa-goa/` | independent villa vastu case study | villa perimeter drainage vastu, geopathic stress survey goa case study | Informational | `Article` | Anonymized case study of independent plot orientation, soil evaluation, and Gauss meter scan. |
| `https://7raysastrovastu.in/case-studies/commercial-space-hyderabad/` | commercial space vastu case study hyderabad | retail showroom vastu case study, retail footfall circulation alignment | Informational | `Article` | Anonymized case study of retail showroom customer circulation and Southeast lighting layout. |

---

### 2.9 Legal & Compliance Pages

| Canonical URL | Primary Target Query | Secondary / LSI Queries | Search Intent | Schema Types | Cannibalization Defense Directive |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `https://7raysastrovastu.in/privacy-policy/` | 7rays privacy policy | data protection privacy terms 7rays | Navigational | `WebPage` | Complies with Indian IT Act and global privacy standards. Excluded from commercial keywords. |
| `https://7raysastrovastu.in/terms/` | 7rays terms of service | consultation terms and conditions 7rays | Navigational | `WebPage` | Official advisory terms, scope of service, and cancellation guidelines. |
| `https://7raysastrovastu.in/disclaimer/` | 7rays vastu disclaimer | astrological advisory disclaimer, scientific methodology notice | Navigational | `WebPage` | Required statutory disclosures: advisory nature, non-substitute for medical/structural engineering. |

---

## 3. Query Monitoring & Review Routine

1. **Monthly Google Search Console Audit**:
   - Filter queries with impressions across multiple URLs.
   - If an informational guide outranks a transactional service page for a commercial query, strengthen internal links pointing from the guide to the service page with descriptive commercial anchor text.
2. **Anchor Text Discipline**:
   - Always link to `/vastu/residential/` with anchors like "residential Vastu consultation", "home Vastu services".
   - Always link to `/locations/bangalore/` with anchors like "Vastu consultant in Bangalore", "Bengaluru Vastu office".
   - Always link to `/services/astro-vastu-synthesis/` with anchors like "Astro-Vastu consultation", "horoscope and Vastu synthesis".

---

## 4. Change Log & Checkpoints

### 2026-12-14 — `/blog/kitchen-vastu-direction-guide/` upgrade

- **Change:** new title/H1 and SEO title ("Kitchen Direction as per Vastu: Stove, Hob & Sink …"), answer-first direct answer, zone-by-zone direction table, gas stove + cooking-direction table, hob section (built-in, induction, island), sink/stove layout table, limits section; removed unsupported health/financial causal claims and material-remedy claims.
- **Primary query:** `kitchen direction as per vastu` (was `kitchen vastu direction`, kept as secondary).
- **Keyword data (Semrush, India database, pulled 2026-12-14):** kitchen direction as per vastu 6,600/mo, KD 20, CPC $0.02 · kitchen vastu 3,600, KD 20 · vastu for kitchen 3,600, KD 20 · kitchen vastu direction 2,900, KD 16 · vastu for kitchen sink and stove 2,400, KD 18 · kitchen stove direction as per vastu 1,900, KD 16 · gas stove direction as per vastu 880, KD 23 · sink direction as per vastu 590, KD 23 · cooking direction as per vastu 320, KD 11 · hob position as per vastu 140, KD 16.
- **Baseline (GSC, sc-domain:7raysastrovastu.in, 2026-11-10 to 2026-12-12, page filter):** 3 clicks, 192 impressions across 54 queries; e.g. "kitchen direction as per vastu" 16 impr / pos 35.5, "kitchen vastu" 11 / 17.3, "kitchen stove direction as per vastu" 9 / 69.9, "hob position as per vastu" 5 / 80.2. No other URL received kitchen-query impressions.
- **Commodity test:** unique zone-by-zone table with no-civil-work adjustments; clear point of view (adjust movable elements before civil work; separates traditional rule from modern convention). Named author shown; no first-party data yet.
- **Checkpoints:** day 14 = 2026-12-28, day 30 = 2027-01-13. Measure page clicks, impressions, average position for the primary query and the stove/hob/sink cluster, and CTR.
- **Revert rule:** if page clicks fall >30% vs the baseline window at day 30 and no Google core/spam update is confirmed in that window, revert title/H1 first; content stays unless rankings for the cluster also drop.
- **Next eligible edit to this page:** 2026-12-28.

### 2026-12-14 — `/blog/astrology-vs-vastu-difference-and-synthesis/` title & meta test
- **Change (title/meta only; visible article copy, H1 and updated date unchanged):**
  - SEO title: `Astrology vs Vastu: Key Differences & Synthesis Guide | 7Rays` → `Vastu vs Astrology: Difference Explained, Side by Side | 7Rays`
  - Meta/OG description (new `seoDescription` field; was the excerpt): `Astrology reads timing from your birth chart; Vastu reads your space. Compare them side by side, see which planet rules each direction, and how both combine.`
  - Code: optional `seoDescription` on `BlogPostItem`; `BlogPostPage` uses `seoDescription || excerpt` for meta and Article schema description.
- **Why:** page had impressions near page 1 but zero clicks. Title now leads with the top GSC query word order ("vastu vs astrology") and signals the comparison table already on the page.
- **Primary query:** `vastu vs astrology` (was `astrology vs vastu difference`). No other URL received astrology+vastu comparison impressions in the baseline window.
- **Keyword data (Semrush, India, 2026-12-14):** astrology vs vastu — 0/mo, KD 0, CPC $0; vastu vs astrology — None yet; difference between vastu and astrology — None yet; vastu and astrology — 720/mo, KD 10, CPC $0.17 (not assigned; overlaps homepage "Vastu & Astrology" intent); astro vastu — 1,300/mo, KD 10 (owned by brand/services, not this article).
- **Baseline (GSC, sc-domain:7raysastrovastu.in, 2026-11-14 → 2026-12-12):** 0 clicks, 80 impressions, 0% CTR, avg position 10.5. Visible queries: vastu vs astrology (5 impr, pos 8.2), vastu and astrology (4, pos 42), vs astrology (2, pos 34.5). Most impressions are anonymised queries. Prior 28 days (2026-10-17 → 2026-11-13): 39 impressions, 0 clicks, split across slash/non-slash URLs.
- **Commodity test:** not applicable — no new content; metadata-only test.
- **Checkpoints:** day 14 = 2026-12-28, day 30 = 2027-01-13. Compare against a matching-length window before the change. Measure page clicks, CTR, impressions, avg position, and the `vastu vs astrology` query row.
- **Success:** any clicks with CTR above 0% at a similar average position (±3). Low volume — treat day 14 as directional and decide at day 30.
- **Revert rule:** there are no baseline clicks, so the >30% click-drop rule cannot apply. Revert to the old title/meta if, at day 30, impressions fall >30% and avg position worsens by >3, or CTR is still 0% on ≥80 impressions — only after checking the Google Search Status Dashboard for a ranking update in the window.
- **Do not edit this page again before 2026-12-28.**
