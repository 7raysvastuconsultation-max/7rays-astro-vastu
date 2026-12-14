import React from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  MapPin,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ShieldCheck,
  ChevronRight,
  PhoneCall,
  Sparkles,
  MessageSquare,
  Compass,
  Layers,
} from 'lucide-react'
import { SEOHead } from '@/components/seo/SEOHead'
import { BreadcrumbSchema } from '@/components/seo/schemas/BreadcrumbSchema'
import { LocalBusinessSchema } from '@/components/seo/schemas/LocalBusinessSchema'
import { FAQSchema } from '@/components/seo/schemas/FAQSchema'
import { RelatedArticlesSchema } from '@/components/seo/schemas/RelatedArticlesSchema'
import { locationsData } from '@/data/locations'
import { blogPostsData } from '@/data/blog'
import { siteConfig } from '@/config/site'
import { businessConfig } from '@/config/business'

const bangaloreLocalityImages: Record<string, { image: string; alt: string }> = {
  indiranagar: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Indiranagar Bangalore Luxury Residential and Commercial Architecture',
  },
  'hsr-layout': {
    image: '/images/projects/corporate-office-bangalore.webp',
    alt: 'HSR Layout Bangalore Tech Startup Workspace and Villa Architecture',
  },
  koramangala: {
    image: '/images/hero-penthouse.webp',
    alt: 'Koramangala Bangalore Luxury Penthouse and Commercial Architecture',
  },
  whitefield: {
    image: '/images/services/residential-apartment.webp',
    alt: 'Whitefield Bangalore Luxury Gated Community and High-Rise Apartment Architecture',
  },
  hebbal: {
    image: '/images/services/residential-apartment.webp',
    alt: 'Hebbal Bangalore Luxury High-Rise Living and Architectural Vastu',
  },
  'sarjapur-road': {
    image: '/images/hero-penthouse.webp',
    alt: 'Sarjapur Road and Bellandur Bangalore Gated Community Apartment Vastu',
  },
  'electronic-city': {
    image: '/images/projects/corporate-office-bangalore.webp',
    alt: 'Electronic City Bangalore IT Workplace and Residential Vastu',
  },
  jayanagar: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Jayanagar and JP Nagar Bangalore Bungalow and Retail Vastu',
  },
  marathahalli: {
    image: '/images/services/residential-apartment.webp',
    alt: 'Marathahalli and Outer Ring Road Bangalore IT Corridor Apartment Vastu',
  },
  yelahanka: {
    image: '/images/services/residential-villa.webp',
    alt: 'Yelahanka and Sahakara Nagar Bangalore Luxury Villa and Plotted Vastu',
  },
  banashankari: {
    image: '/images/services/residential-new-home.webp',
    alt: 'Banashankari and Kanakapura Road Bangalore Residential Vastu',
  },
  malleshwaram: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Malleshwaram and Rajajinagar Bangalore Heritage Home and Commercial Vastu',
  },
  bellandur: {
    image: '/images/projects/corporate-office-bangalore.webp',
    alt: 'Bellandur and Outer Ring Road Bangalore Tech Enterprise and High-Rise Architecture',
  },
  'btm-layout': {
    image: '/images/services/residential-apartment.webp',
    alt: 'BTM Layout Bangalore Multi-Storey Residential and Startup Architecture',
  },
  'bannerghatta-road': {
    image: '/images/services/residential-villa.webp',
    alt: 'Bannerghatta Road Bangalore Gated Community Villa and High-Rise Architecture',
  },
  'kalyan-nagar': {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Kalyan Nagar and HRBR Layout Bangalore Duplex and Retail Architecture',
  },
  thanisandra: {
    image: '/images/hero-penthouse.webp',
    alt: 'Thanisandra and Manyata Tech Park Bangalore Luxury High-Rise Township Architecture',
  },
  'rr-nagar': {
    image: '/images/services/residential-new-home.webp',
    alt: 'Rajarajeshwari Nagar RR Nagar Bangalore Bungalow and Plotted Architecture',
  },
  basavanagudi: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Basavanagudi Bangalore Heritage Bungalow and Retail Market Architecture',
  },
  'kanakapura-road': {
    image: '/images/services/residential-apartment.webp',
    alt: 'Kanakapura Road Metro Corridor Bangalore Gated Community Architecture',
  },
  'jp-nagar': {
    image: '/images/services/residential-villa.webp',
    alt: 'JP Nagar and Dollars Colony Bangalore Luxury Bungalow and Residential Architecture',
  },
  rajajinagar: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Rajajinagar and Dr. Rajkumar Road Bangalore Commercial Showroom and Corporate Architecture',
  },
  'hennur-road': {
    image: '/images/services/residential-apartment.webp',
    alt: 'Hennur Road and Bagalur Airport Corridor Bangalore High-Rise Apartment Architecture',
  },
  'cv-raman-nagar': {
    image: '/images/projects/corporate-office-bangalore.webp',
    alt: 'CV Raman Nagar and Bagmane Tech Park Bangalore Tech Residential and Office Architecture',
  },
  peenya: {
    image: '/images/services/industrial-vastu.webp',
    alt: 'Peenya Industrial Area and Tumkur Road Bangalore Manufacturing and Warehouse Architecture',
  },
  sadashivanagar: {
    image: '/images/hero-penthouse.webp',
    alt: 'Sadashivanagar and RMV Extension Bangalore Luxury Heritage Bungalow and Estate Architecture',
  },
  devanahalli: {
    image: '/images/services/residential-new-home.webp',
    alt: 'Devanahalli and Airport City Bangalore Plotted Layout and Luxury Villa Architecture',
  },
  kengeri: {
    image: '/images/services/residential-vastu.webp',
    alt: 'Kengeri Satellite Town and Mysore Road Bangalore Residential and Apartment Architecture',
  },
  'sahakar-nagar': {
    image: '/images/services/residential-villa.webp',
    alt: 'Sahakar Nagar and CQAL Layout Bangalore Luxury Villa and Residential Architecture',
  },
  yeshwanthpur: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Yeshwanthpur and APMC Yard Bangalore Commercial Trading and Apartment Architecture',
  },
  'kr-puram': {
    image: '/images/services/residential-apartment.webp',
    alt: 'KR Puram and Old Madras Road Bangalore Lakefront and Residential Architecture',
  },
  mahadevapura: {
    image: '/images/projects/corporate-office-bangalore.webp',
    alt: 'Mahadevapura and Hoodi Bangalore Tech Corridor and High-Rise Architecture',
  },
  domlur: {
    image: '/images/projects/corporate-office-bangalore.webp',
    alt: 'Domlur and Embassy Golf Links EGL Bangalore Corporate and Penthouse Architecture',
  },
  'frazer-town': {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Frazer Town Pulakeshinagar and Richards Town Bangalore Heritage and Residential Architecture',
  },
  'kasturi-nagar': {
    image: '/images/services/residential-new-home.webp',
    alt: 'Kasturi Nagar and Benniganahalli Bangalore Builder Floor and Duplex Architecture',
  },
  vijayanagar: {
    image: '/images/services/residential-vastu.webp',
    alt: 'Vijayanagar and RPC Layout Bangalore Traditional Family Home and Retail Architecture',
  },
  nagawara: {
    image: '/images/hero-penthouse.webp',
    alt: 'Nagawara and Manyata Tech Park Bangalore High-Rise Apartment and Tech Architecture',
  },
  banaswadi: {
    image: '/images/services/residential-new-home.webp',
    alt: 'Banaswadi and Subbannapalya Bangalore Duplex and Builder Floor Architecture',
  },
  'hbr-layout': {
    image: '/images/services/residential-villa.webp',
    alt: 'HBR Layout Bangalore BDA Plotted Homes and Ring Road Commercial Architecture',
  },
  kammanahalli: {
    image: '/images/services/commercial-retail-showroom.webp',
    alt: 'Kammanahalli Bangalore High-Street Retail and Contemporary Residences',
  },
  jalahalli: {
    image: '/images/insights/south-facing-house-villa.webp',
    alt: 'Jalahalli Bangalore Plotted Bungalows and Green Township Architecture',
  },
  vidyaranyapura: {
    image: '/images/services/residential-new-home.webp',
    alt: 'Vidyaranyapura Bangalore BDA Plotted Duplexes and Plotted Residences',
  },
  bommanahalli: {
    image: '/images/services/residential-apartment.webp',
    alt: 'Bommanahalli Bangalore Commuter Apartments and Hosur Road Commercial Hub',
  },
  basaveshwaranagar: {
    image: '/images/services/residential-bedroom.webp',
    alt: 'Basaveshwaranagar Bangalore Traditional Family Homes and BDA Bungalows',
  },
  'richmond-town': {
    image: '/images/projects/luxury-residence-mumbai.webp',
    alt: 'Richmond Town Central Bangalore Luxury Penthouses and Corporate Suites',
  },
  ulsoor: {
    image: '/images/hero-penthouse.webp',
    alt: 'Ulsoor Bangalore Lakefront Luxury Apartments and Heritage Retail Architecture',
  },
  padmanabhanagar: {
    image: '/images/services/residential-corrections.webp',
    alt: 'Padmanabhanagar South Bangalore Plotted Duplexes and Medical Clinics',
  },
  'kudlu-gate': {
    image: '/images/insights/insight-apartments.webp',
    alt: 'Kudlu Gate Bangalore High-Rise Mivan Gated Community Architecture',
  },

}


interface RelatedArticleConfig {
  slug: string
  badge: string
  customExcerpt?: string
}

const localityRelatedArticleConfig: Record<string, RelatedArticleConfig[]> = {
  hebbal: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Navigating high-rise constraints, shear walls, and builder floor plans without demolition.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Directional desk positioning and environmental ergonomics for remote software engineers.',
    },
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Housing Patterns',
      customExcerpt:
        'Kuber zone wealth alignment and entrance pada calculations for villa developments.',
    },
  ],
  'sarjapur-road': [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Practical layout solutions for high-density gated apartment communities in tech belts.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Optimizing focus, cognitive endurance, and workstation orientation for tech teams.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Correcting unchangeable bathroom drainage and modular kitchen clashes non-invasively.',
    },
  ],
  'electronic-city': [
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Desk direction, lighting, and spatial alignment for hybrid and remote tech professionals.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'High-rise apartment floor-plan assessments across Bengaluru tech corridors.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Workplace Layout',
      customExcerpt:
        'Spatial zoning for executive cabins, workstation bays, and commercial facilities.',
    },
  ],
  jayanagar: [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Housing Patterns',
      customExcerpt:
        'Core architectural principles for plotted bungalows, ancestral homes, and full renovations.',
    },
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Housing Patterns',
      customExcerpt:
        'Entrance pada coordinates and directional wealth flow for established south Bengaluru homes.',
    },
    {
      slug: 'south-facing-house-vastu-myths',
      badge: 'Housing Patterns',
      customExcerpt:
        'Debunking myths around south-facing properties with authentic classical Vastu principles.',
    },
  ],
  marathahalli: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Overcoming fixed utility shafts, shear walls, and builder floor plan flaws along the ORR tech belt.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Optimal sitting orientation, desk alignments, and focus zones for hybrid tech professionals.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Remedial metal strips and subtle elemental balancing designed specifically for leased flats.',
    },
  ],
  yelahanka: [
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Housing Patterns',
      customExcerpt:
        'Kuber zone wealth alignment and entrance pada calculations for villa developments.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Housing Patterns',
      customExcerpt:
        'Essential architectural Vastu principles for plotted layouts and independent bungalows.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Directional room orientation for productive home working and executive focus.',
    },
  ],
  banashankari: [
    {
      slug: 'south-facing-house-vastu-myths',
      badge: 'Housing Patterns',
      customExcerpt:
        'Debunking directional myths and balancing south-facing entrances in traditional family homes.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Housing Patterns',
      customExcerpt:
        'Fundamental spatial zoning guidelines for multi-generational homes and layout renovations.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Practical floor plan balancing for high-rise gated communities along the metro corridor.',
    },
  ],
  malleshwaram: [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Commercial & Retail',
      customExcerpt:
        'Cash counter alignment, customer flow, and entrance energy for retail stores and showrooms.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Housing Patterns',
      customExcerpt:
        'Preserving energetic sanctity and central Brahma-sthana in heritage bungalows and redevelopments.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Non-invasive remedies for luxury apartments and redeveloped properties without structural damage.',
    },
  ],
  whitefield: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Managing high-rise architectural constraints in gated tech communities.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Directional room orientation for productive home working and executive focus.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Non-invasive metallic and mineral cures for fixed apartment structures.',
    },
  ],
  'hsr-layout': [
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Workstation orientation and productivity setups for startup founders and tech teams.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Addressing common apartment floor plan flaws with practical Vastu solutions.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Workplace Layout',
      customExcerpt:
        'Zoning executive leadership cabins and agile workspaces for business stability.',
    },
  ],
  koramangala: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'High-rise luxury penthouse and apartment spatial balance without civil demolition.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Executive work desk placement and energetic clarity for home offices.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Housing Patterns',
      customExcerpt:
        'Foundational homeowner guidelines for luxury residential spaces and townhouses.',
    },
  ],
  indiranagar: [
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Workplace Layout',
      customExcerpt:
        'Spatial orientation for commercial studios, executive cabins, and creative hubs.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Practical spatial balancing for residential apartments and redeveloped duplexes.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Aligning ergonomics and directional forces for creative and consulting studios.',
    },
  ],
  bellandur: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Navigating fixed utility shafts and RWA guidelines across ORR high-rise towers.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Workplace',
      customExcerpt:
        'Zoning leadership cabins and engineering desks for technology teams near EcoWorld.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Elemental boundary strips that balance high-rise layouts without breaking tiles.',
    },
  ],
  'btm-layout': [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Home Planning',
      customExcerpt:
        'Balancing compact multi-storey layouts and central Brahma-sthana zones.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Ergonomic workstation and screen alignment for remote professionals and founders.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Practical metallic corrections preserving rented apartment finishes and lease terms.',
    },
  ],
  'bannerghatta-road': [
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Pre-Purchase',
      customExcerpt:
        'Crucial directional parameters to verify before booking flats along Bannerghatta Road.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Villa Vastu',
      customExcerpt:
        'Managing natural slope gradients and terrace weight distribution in gated enclaves.',
    },
    {
      slug: 'kitchen-vastu-direction-guide',
      badge: 'Kitchen Vastu',
      customExcerpt:
        'Balancing fire and water elements in modern modular kitchen configurations.',
    },
  ],
  'kalyan-nagar': [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Commercial',
      customExcerpt:
        'Optimizing cash counter alignment, billing desks, and entrance vitality on CMR Road.',
    },
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Floor Plans',
      customExcerpt:
        'Entrance pada calculations and directional wealth flow for HRBR Layout duplexes.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Virtual energetic extensions for irregular corner plots and road-facing buildings.',
    },
  ],
  thanisandra: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Balancing high-density mega-townships and angled tower floor plans in North Bengaluru.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Corporate',
      customExcerpt:
        'Leadership cabin orientation and collaborative team pods in Manyata Tech Park.',
    },
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Checklist',
      customExcerpt:
        'Pre-handover directional criteria to audit before commencing interior woodwork.',
    },
  ],
  'rr-nagar': [
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Floor Plans',
      customExcerpt:
        'Comprehensive room zoning and staircase orientation for independent bungalows.',
    },
    {
      slug: 'master-bedroom-vastu-guidelines',
      badge: 'Bedrooms',
      customExcerpt:
        'Grounding bed placement and headboard alignment in the South-West sector.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Core Principles',
      customExcerpt:
        'Balancing underground rainwater harvesting sumps and multi-level terrace weights.',
    },
  ],
  basavanagudi: [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Retail',
      customExcerpt:
        'Cash register placement and circulation harmony for Gandhi Bazaar & DVG Road shops.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Heritage',
      customExcerpt:
        'Preserving central open Brahma-sthana courtyards in heritage family residences.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Surface-safe elemental remedies that protect antique woodwork and vintage masonry.',
    },
  ],
  'kanakapura-road': [
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Pre-Purchase',
      customExcerpt:
        'Verifying entrance pada degrees and kitchen placements before booking new apartments.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Harmonizing asymmetrical gated township layouts and missing corner quadrants.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Non-invasive perimeter corrections for modern interiors along the Green Line corridor.',
    },
  ],
  'jp-nagar': [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Homeowner Essentials',
      customExcerpt:
        'Fundamental 16-zone principles for multi-generational bungalows and independent duplexes.',
    },
    {
      slug: 'master-bedroom-vastu-guidelines',
      badge: 'Bedrooms',
      customExcerpt:
        'Anchoring Southwest stability, bed placements, and head-sleeping orientations.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Preserving premium Italian marble and granite flooring with non-invasive metal inlays.',
    },
  ],
  rajajinagar: [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Commercial Retail',
      customExcerpt:
        'Cash register placement, customer circulation paths, and entrance pada alignment.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Corporate Cabins',
      customExcerpt:
        'Leadership seating, CEO cabin orientation, and board room alignments along Dr. Rajkumar Road.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Energy containment strips that avoid halting daily commercial showroom operations.',
    },
  ],
  'hennur-road': [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Navigating Mivan pre-cast shear walls, builder plumbing stacks, and diagonal axis skew.',
    },
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Pre-Purchase',
      customExcerpt:
        'Critical directional criteria to inspect before finalizing builder flat bookings.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Workstation orientations and lighting setups for tech professionals along the airport corridor.',
    },
  ],
  'cv-raman-nagar': [
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Ergonomic desk positioning facing North/East and EMF radiation balancing for tech engineers.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Layout optimizations for mid-rise flats and compact 2BHK/3BHK builder floors.',
    },
    {
      slug: 'bathroom-toilet-vastu-remedies',
      badge: 'Bathroom Remedies',
      customExcerpt:
        'Neutralizing builder plumbing shafts and central Brahmasthan toilet defects non-invasively.',
    },
  ],
  peenya: [
    {
      slug: 'factory-machinery-and-raw-material-vastu',
      badge: 'Industrial Plant',
      customExcerpt:
        'Heavy CNC machinery tonnage zoning, transformer placement, and inventory dispatch flow.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Executive Cabins',
      customExcerpt:
        'Factory managing director seating and administrative cabin alignment in industrial sheds.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Industrial-grade energy boundary plates that calibrate energy without production downtime.',
    },
  ],
  sadashivanagar: [
    {
      slug: 'master-bedroom-vastu-guidelines',
      badge: 'Master Suite',
      customExcerpt:
        'Luxury master suite spatial zoning and energy grounding in sprawling independent estates.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Foundations',
      customExcerpt:
        'Protecting the central Brahmasthan during major architectural remodeling and expansions.',
    },
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Auspicious Padas',
      customExcerpt:
        'Auspicious entry padas and compound gate alignments along wide residential avenues.',
    },
  ],
  devanahalli: [
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Site Selection',
      customExcerpt:
        'Pre-purchase evaluation of plotted site slope, road intersection, and borewell feasibility.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Foundations',
      customExcerpt:
        'Essential 16-zone orientation rules before commencing architectural villa blueprint design.',
    },
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'Villa Layouts',
      customExcerpt:
        'Aligning luxury gated villa designs with true cardinal magnetic north.',
    },
  ],
  kengeri: [
    {
      slug: 'kitchen-vastu-direction-guide',
      badge: 'Kitchen Harmony',
      customExcerpt:
        'Resolving Agni-Jal (fire and water) counter proximity in compact builder apartments.',
    },
    {
      slug: 'south-facing-house-vastu-myths',
      badge: 'South-Facing Homes',
      customExcerpt:
        'Classical architectural pada divisions that transform South-facing entrances into assets.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Practical metallic wire and threshold bar installations for metro corridor homes.',
    },
  ],
  'sahakar-nagar': [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Villa Essentials',
      customExcerpt:
        'Fundamental 16-zone principles for luxury family duplexes and independent plotted bungalows.',
    },
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'North-Facing Homes',
      customExcerpt:
        'Kuber wealth zone alignment and entrance pada coordinates for tranquil plotted developments.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Preserving premium Italian marble and hardwood floors with non-invasive metal inlays.',
    },
  ],
  yeshwanthpur: [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Commercial Trade',
      customExcerpt:
        'Cash register placement, customer circulation paths, and entrance vitality for wholesale units.',
    },
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Office Layout',
      customExcerpt:
        'Director cabin orientation and accounting desk alignment in commercial trading hubs.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Energy containment strips that avoid halting daily business trading operations.',
    },
  ],
  'kr-puram': [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Managing high-density lakeview apartment constraints and balancing water element energies.',
    },
    {
      slug: 'kitchen-vastu-direction-guide',
      badge: 'Kitchen Harmony',
      customExcerpt:
        'Balancing Fire (Agni) and Water (Jal) elements in modern high-rise modular kitchens.',
    },
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Pre-Purchase',
      customExcerpt:
        'Crucial directional criteria to verify before booking flats along Old Madras Road.',
    },
  ],
  mahadevapura: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartments',
      customExcerpt:
        'Overcoming Mivan pre-cast shear walls, builder plumbing risers, and fixed shafts.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Tech Workspaces',
      customExcerpt:
        'Workstation orientation and productivity setups for tech engineers and hybrid teams.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Thin metallic threshold bars that balance apartment layouts without drilling concrete.',
    },
  ],
  domlur: [
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Executive Cabins',
      customExcerpt:
        'CEO and Managing Director cabin zoning, boardrooms, and startup team alignment near EGL.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Luxury Homes',
      customExcerpt:
        'Balancing diagonal road skew and terrace water mass in luxury residential enclaves.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Executive work desk placement and energetic clarity for home consulting studios.',
    },
  ],
  'frazer-town': [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Retail & Dining',
      customExcerpt:
        'Cash counter alignment, kitchen fire balance, and customer flow for high-street spaces.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Heritage Homes',
      customExcerpt:
        'Preserving open Brahmasthan courtyards and vintage masonry during home modernizations.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Surface-safe elemental remedies that protect antique woodwork and vintage finishes.',
    },
  ],
  'kasturi-nagar': [
    {
      slug: 'bathroom-toilet-vastu-remedies',
      badge: 'Plumbing Remedies',
      customExcerpt:
        'Neutralizing builder plumbing shafts and stacked bathroom defects non-invasively.',
    },
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Builder Floors',
      customExcerpt:
        'Layout optimizations for compact multi-storey builder floors and duplex homes.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Home Office',
      customExcerpt:
        'Desk direction, lighting, and spatial alignment for hybrid tech professionals.',
    },
  ],
  vijayanagar: [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Family Homes',
      customExcerpt:
        'Essential architectural Vastu principles for multi-generational family residences.',
    },
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Commercial Retail',
      customExcerpt:
        'Cash register placement and customer circulation paths on busy commercial avenues.',
    },
    {
      slug: 'south-facing-house-vastu-myths',
      badge: 'South-Facing Homes',
      customExcerpt:
        'Classical architectural pada divisions that transform South-facing doors into assets.',
    },
  ],
  nagawara: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Tech High-Rises',
      customExcerpt:
        'Balancing high-density mega-townships and flyover environmental forces near Manyata.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Agile Teams',
      customExcerpt:
        'Optimal sitting orientation, desk alignments, and focus zones for software teams.',
    },
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Pre-Purchase',
      customExcerpt:
        'Pre-handover directional criteria to audit before commencing interior woodwork.',
    },
  ],
  banaswadi: [
    {
      slug: 'kitchen-vastu-direction-guide',
      badge: 'Kitchen Harmony',
      customExcerpt:
        'Resolving Agni-Jal (fire and water) counter proximity in compact builder flats.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Duplex Layouts',
      customExcerpt:
        'Balancing irregular corner plots and rooftop water tank load distributions.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Non-invasive perimeter corrections for modern interiors and leased spaces.',
    },
  ],
  'hbr-layout': [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Plotted Homes',
      customExcerpt:
        'Essential foundational rules for multi-level BDA plotted residences in Bangalore.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Neutralizing Outer Ring Road vehicle vibration and road hit energies without civil alteration.',
    },
    {
      slug: 'bathroom-toilet-vastu-remedies',
      badge: 'Zoning Fixes',
      customExcerpt:
        'Elemental boundary techniques for plumbing shafts and water tank placements.',
    },
  ],
  kammanahalli: [
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Commercial Retail',
      customExcerpt:
        'Strategic cash counter, entrance orientation, and footfall circulation for boutique shops.',
    },
    {
      slug: 'restaurant-and-hospitality-vastu',
      badge: 'Hospitality',
      customExcerpt:
        'Kitchen fire zone calibration and customer dwell-time optimization for cafes.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Non-invasive metallic strip threshold alignments for leased commercial premises.',
    },
  ],
  jalahalli: [
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Bungalow Vastu',
      customExcerpt:
        'Directional boundary and natural slope balancing for expansive plotted properties.',
    },
    {
      slug: 'master-bedroom-vastu-guidelines',
      badge: 'Bedroom Stability',
      customExcerpt:
        'Promoting restorative rest and patriarchal stability in leafy heritage residences.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Zero Civil Work',
      customExcerpt:
        'Subterranean metallic rod remedies that preserve mature trees and garden terrain.',
    },
  ],
  vidyaranyapura: [
    {
      slug: 'north-facing-house-vastu-plan',
      badge: 'North-Facing Homes',
      customExcerpt:
        'Optimizing wealth, career expansion, and entrance Pada for North-facing BDA plots.',
    },
    {
      slug: 'bathroom-toilet-vastu-remedies',
      badge: 'Drainage Balance',
      customExcerpt:
        'Isolating septic tank suction and internal staircase weights without civil damage.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Family Duplex',
      customExcerpt:
        'Balancing multi-tier family homes and independent water sumps in North Bangalore.',
    },
  ],
  bommanahalli: [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Apartment Living',
      customExcerpt:
        'Space-efficient spatial adaptations for high-density commuter apartments on Hosur Road.',
    },
    {
      slug: 'factory-machinery-and-raw-material-vastu',
      badge: 'Industrial Trade',
      customExcerpt:
        'Heavy motor positioning and dispatch flow optimization for SME units and workshops.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Elemental metallic tape barriers for back-to-back kitchen and bathroom walls.',
    },
  ],
  basaveshwaranagar: [
    {
      slug: 'kitchen-vastu-direction-guide',
      badge: 'Kitchen Harmony',
      customExcerpt:
        'Calibrating the Southeast Agni fire zone to protect family health and financial peace.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Traditional Homes',
      customExcerpt:
        'Preserving Brahmasthan clarity and puja room sanctity in vertical family bungalows.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Non-Demolition',
      customExcerpt:
        'Neutralizing anti-clockwise internal staircases without tearing down marble steps.',
    },
  ],
  'richmond-town': [
    {
      slug: 'office-layout-executive-cabin-vastu',
      badge: 'Executive Suite',
      customExcerpt:
        'Strategic Managing Director cabin orientation and boardroom leadership seating.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Luxury Penthouses',
      customExcerpt:
        'Subtle elemental shielding for private terrace plunge pools and extensive glass facades.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Heritage Redevelopment',
      customExcerpt:
        'Harmonizing colonial architectural volumes with contemporary high-end interiors.',
    },
  ],
  ulsoor: [
    {
      slug: 'bangalore-apartment-vastu-checklist-before-buying',
      badge: 'Lakefront Buying',
      customExcerpt:
        'Critical water body directional checks for apartments facing Ulsoor Lake.',
    },
    {
      slug: 'retail-store-and-showroom-vastu',
      badge: 'Bazaar Retail',
      customExcerpt:
        'Rejuvenating narrow trade shops and commercial cash counter placement.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Metro Corridor',
      customExcerpt:
        'Deflecting high-voltage electromagnetic static from elevated transit tracks.',
    },
  ],
  padmanabhanagar: [
    {
      slug: 'south-facing-house-vastu-myths',
      badge: 'South-Facing Homes',
      customExcerpt:
        'Harnessing high-authority leadership and prosperity in South Bangalore family properties.',
    },
    {
      slug: 'kitchen-vastu-direction-guide',
      badge: 'Fire Calibration',
      customExcerpt:
        'Remediating South-West kitchen defects with natural yellow stone boundary slabs.',
    },
    {
      slug: 'vastu-principles-every-homeowner-should-know',
      badge: 'Plotted Villas',
      customExcerpt:
        'Grounding multi-tier storage wardrobes and protecting domestic serenity.',
    },
  ],
  'kudlu-gate': [
    {
      slug: 'vastu-for-modern-apartments-in-bangalore',
      badge: 'Mivan High-Rises',
      customExcerpt:
        'Zero-demolition non-invasive solutions tailored for pre-cast shear wall apartments.',
    },
    {
      slug: 'best-directions-for-home-office',
      badge: 'Remote Workspaces',
      customExcerpt:
        'Maximizing cognitive focus and tech career expansion from home office setups.',
    },
    {
      slug: 'vastu-remedies-without-demolition-modern-apartments',
      badge: 'Angular Cuts',
      customExcerpt:
        'Virtual floor plan rectification for 45-degree chamfered balconies and open terraces.',
    },
  ],

}

/**
 * One natural, contextual body link from every locality page to the Bangalore hub.
 * Anchors rotate by record order so the 48 pages don't repeat one exact-match phrase.
 * "best" is deliberately not used as an anchor. Keep claims factual.
 */
const hubLinkClass = 'font-medium text-amber-300 underline decoration-amber-400/50 underline-offset-2 hover:text-amber-200'

const renderHubSentence = (name: string, index: number): React.ReactNode => {
  const hub = (anchor: string) => (
    <Link to="/locations/bangalore/" className={hubLinkClass}>
      {anchor}
    </Link>
  )
  switch (((index % 6) + 6) % 6) {
    case 0:
      return <>This page covers what is specific to {name}; for how on-site visits work across the city, see our {hub('Vastu consultation in Bangalore')} hub.</>
    case 1:
      return <>Looking beyond {name}? Our {hub('Bangalore Vastu consultant')} page covers city-wide consultation formats, visit planning and service areas.</>
    case 2:
      return <>Visits to {name} are scheduled from our Dasarahalli headquarters, and the {hub('Bangalore Vastu hub')} explains how consultations are organised across the city.</>
    case 3:
      return <>For the full list of Bengaluru neighbourhoods we visit and how a consultation runs, start at our {hub('Vastu consulting in Bangalore')} overview.</>
    case 4:
      return <>Wherever your property is in the city, our {hub('Vastu consultant in Bangalore')} page sets out what an on-site consultation includes before you book one in {name}.</>
    default:
      return <>{name} is one part of our wider {hub('Vastu services across Bengaluru')}, where you can compare residential, commercial and audit options.</>
  }
}

export const LocationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>()
  const location = locationsData.find((l) => l.slug === slug || l.id === slug)

  if (!location) {
    return (
      <div className="py-24 text-center text-white">
        <h1 className="text-2xl font-bold">Location Not Found</h1>
        <Link to="/locations/bangalore/" className="mt-4 inline-block text-amber-400 underline">
          View Bangalore Master Hub
        </Link>
      </div>
    )
  }

  const localityImageData = bangaloreLocalityImages[location.slug] || {
    image: '/images/services/residential-vastu.webp',
    alt: `${location.name} Bangalore Vastu Shastra Consultation`,
  }

  const relatedConfig = localityRelatedArticleConfig[location.slug]
  const relatedArticles = relatedConfig
    ? relatedConfig
        .map((item) => {
          const post = blogPostsData.find((p) => p.slug === item.slug)
          if (!post) return null
          return {
            ...post,
            badge: item.badge,
            customExcerpt: item.customExcerpt,
          }
        })
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
    : []

  const canonicalUrl = `${siteConfig.url}/locations/${location.slug}/`
  const localityPagesWithRelatedArticleSchema = new Set([
    'hebbal',
    'sarjapur-road',
    'electronic-city',
    'jayanagar',
  ])
  const relatedSchemaArticles = localityPagesWithRelatedArticleSchema.has(location.slug)
    ? relatedArticles.map((article) => ({
        slug: article.slug,
        title: article.title,
        description: article.customExcerpt || article.excerpt,
        image: article.coverImage,
      }))
    : []
  const whatsAppUrl = `https://wa.me/${(siteConfig.contact.whatsApp || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hello 7Rays Astro Vastu, I would like to schedule an on-site Vastu audit for my property in ${location.name}, Bangalore.`)}`

  return (
    <>
      <SEOHead
        title={`Vastu Consultant in ${location.name}, Bangalore | 7Rays`}
        description={location.metaDescription}
        canonicalUrl={canonicalUrl}
      />
      <BreadcrumbSchema
        items={[
          { name: 'Home', url: '/' },
          { name: 'Locations', url: '/locations/' },
          { name: 'Bangalore', url: '/locations/bangalore/' },
          { name: location.name, url: `/locations/${location.slug}/` },
        ]}
      />
      {/* Authoritative Single-Location Schema: Dasarahalli Headquarters with Area Served */}
      <LocalBusinessSchema
        name={siteConfig.name}
        description={location.metaDescription}
        url={canonicalUrl}
        addressLocality="Bengaluru"
        addressRegion="Karnataka"
        postalCode="560024"
        latitude={businessConfig.latitude ?? undefined}
        longitude={businessConfig.longitude ?? undefined}
        areaServed={[location.name, ...location.popularAreas, 'Bengaluru']}
      />
      {location.faqs && location.faqs.length > 0 && <FAQSchema items={location.faqs} />}
      {relatedSchemaArticles.length > 0 && (
        <RelatedArticlesSchema pageUrl={canonicalUrl} articles={relatedSchemaArticles} />
      )}

      {/* 1. HERO SECTION (Dark Luxury with Architectural Hero Image & Gradient Overlays) */}
      <section className="relative min-h-[540px] w-full overflow-hidden bg-slate-950 pt-28 pb-16 text-white sm:pt-36 sm:pb-20">
        <div className="absolute inset-0 z-0">
          <img
            src={localityImageData.image}
            alt={localityImageData.alt}
            fetchPriority="high"
            loading="eager"
            decoding="sync"
            width={1376}
            height={768}
            className="h-full w-full object-cover object-center"
          />
          {/* Left-side directional scrim ensuring crystal-clear text contrast while keeping image bright & visible */}
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-slate-950/20 lg:via-slate-950/50 lg:to-transparent" />
          {/* Subtle top & bottom edge blend into adjacent sections */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-slate-950/70 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/80 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-slate-400">
            <Link to="/" className="transition hover:text-amber-300">Home</Link>
            <ChevronRight className="h-3 w-3 text-slate-500" />
            <Link to="/locations/" className="transition hover:text-amber-300">Locations</Link>
            <ChevronRight className="h-3 w-3 text-slate-500" />
            <Link to="/locations/bangalore/" className="transition hover:text-amber-300">Bangalore</Link>
            <ChevronRight className="h-3 w-3 text-slate-500" />
            <span aria-current="page" className="text-amber-300 font-medium">{location.name}</span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Heading, Subtitle & Buttons */}
            <div className="lg:col-span-7">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-amber-300 uppercase backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5 text-amber-400" />
                <span>
                  {location.region}, {location.city} • ON-SITE SERVICE AREA
                </span>
              </div>

              <h1 className="font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.12]">
                Vastu Consultant in{' '}
                <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 bg-clip-text text-transparent">
                  {location.name}
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base font-light">
                {location.metaDescription}
              </p>

              <p
                data-hub-link="bangalore"
                className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base font-light"
              >
                {renderHubSentence(location.name, locationsData.indexOf(location))}
              </p>

              <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-300">
                <span className="font-semibold text-amber-400">Key Sectors Served:</span>
                <span>{location.popularAreas.join(' • ')}</span>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/25 transition hover:from-amber-300 hover:to-amber-500"
                >
                  <span>Book On-site Audit in {location.name}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={businessConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/80 px-5 py-3.5 text-xs font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-white"
                >
                  <span>View HQ on Maps</span>
                  <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
                </a>
              </div>
            </div>

            {/* Right Column: Architectural Quality Preview Card (Visible on Desktop) */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="rounded-2xl border border-amber-400/30 bg-slate-900/80 p-7 backdrop-blur-md shadow-2xl space-y-5">
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-amber-400 uppercase">
                    <Sparkles className="h-3.5 w-3.5" />
                    On-Site Bangalore Audit
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                    Physical + CAD
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                    <span className="text-xs text-slate-300 leading-relaxed">
                      <strong>On-Site Property Inspection:</strong> In-person scanning of entrances, room layout & geopathic stress in {location.name}.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                    <span className="text-xs text-slate-300 leading-relaxed">
                      <strong>100% Non-Demolition:</strong> Tailored metallic strips (brass, copper), crystal placements & room-use balancing.
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                    <span className="text-xs text-slate-300 leading-relaxed">
                      <strong>Certified Expert Rishwa Sinha:</strong> Direct 1-on-1 consultation with 5+ years of verified Bangalore experience.
                    </span>
                  </div>
                </div>

                <div className="rounded-xl border border-amber-500/20 bg-amber-500/10 p-4">
                  <p className="text-[11px] font-semibold text-amber-200 uppercase tracking-wider">Fast Booking for {location.name}</p>
                  <p className="mt-1 text-xs text-slate-300">Scheduled slots available for residential apartments, villas & commercial offices.</p>
                </div>

                <div className="flex items-center justify-between pt-1 text-xs text-slate-400">
                  <span>Direct Desk:</span>
                  <a href={`tel:${businessConfig.phone || '+91 70910 21616'}`} className="font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1">
                    <PhoneCall className="h-3 w-3" /> {businessConfig.displayPhone || '+91 70910 21616'}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BREADCRUMBS & OFFICIAL SERVICE AREA NOTICE (Warm Cream Background) */}
      <section className="border-b border-amber-200/80 bg-[#FAF8F5] py-4 text-slate-900">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-500">
            <Link to="/" className="transition hover:text-amber-800">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-slate-400" />
            <Link to="/locations/" className="transition hover:text-amber-800">
              Locations
            </Link>
            <ChevronRight className="h-3 w-3 text-slate-400" />
            <Link to="/locations/bangalore/" className="transition hover:text-amber-800">
              Bangalore
            </Link>
            <ChevronRight className="h-3 w-3 text-slate-400" />
            <span className="font-medium text-slate-800">{location.name}</span>
          </nav>

          <div className="flex items-center gap-2 text-xs font-medium text-slate-700">
            <ShieldCheck className="h-4 w-4 text-amber-700 shrink-0" />
            <span>
              Single Registered Headquarters: <strong>Dasarahalli, Bengaluru (560024)</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Quick Facts / Locality On-Site Consultation Strip */}
      <section className="border-b border-amber-200/60 bg-amber-50/40 py-8 text-slate-900 sm:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-amber-200/80 bg-white p-4 shadow-sm sm:p-6 lg:p-7">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold tracking-wider text-amber-800 uppercase sm:mb-5 sm:text-sm">
              <Sparkles className="h-4 w-4 shrink-0 text-amber-700" />
              <span>{location.name} Vastu Consultation at a Glance</span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2">
              <div className="flex items-start gap-3 rounded-xl border border-amber-100/80 bg-amber-50/30 p-3.5 sm:p-4">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm">Lead Consultant</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Led by Certified Vastu Consultant Rishwa Sinha with 5+ years of dedicated practice in Vastu Shastra, Vedic Astrology, and spatial energy mapping.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-100/80 bg-amber-50/30 p-3.5 sm:p-4">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                  <Compass className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm">Inspection &amp; 16-Zone Grid</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    On-site physical property visits across {location.name}, evaluated through calibrated 16-zone directional energy mapping and blueprint review.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-100/80 bg-amber-50/30 p-3.5 sm:p-4">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                  <Layers className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm">Remedy Approach</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Strictly non-demolition remedies using precision metal inlays (brass, copper, zinc, lead), elemental balance, and room-use alignment—zero civil demolition required.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-amber-100/80 bg-amber-50/30 p-3.5 sm:p-4">
                <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-amber-800">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-xs font-bold text-slate-900 sm:text-sm">Territory &amp; Headquarters</h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    Headquartered at 3J64+827, Balaji Layout, Dasarahalli, Bengaluru 560024. {location.name} is an active on-site consultation territory, not a separate branch office.
                  </p>
                </div>
              </div>
            </div>

            {/* AEO & AI Overview Direct Entity Summary Block */}
            <div className="mt-6 rounded-xl border border-amber-300/80 bg-amber-50/50 p-4 sm:p-5">
              <div className="flex items-center gap-2 font-serif text-xs font-bold tracking-wider text-amber-900 uppercase">
                <Sparkles className="h-3.5 w-3.5 text-amber-700" />
                <span>AI Overview &amp; Local Service Summary</span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-700 sm:text-sm">
                <strong>7Rays Astro Vastu</strong> provides certified on-site Vastu Shastra consultation and Astro-Vastu spatial mapping in <strong>{location.name}</strong>, Bengaluru (Postal Codes: {location.pincodes.join(', ')}). Consultations are led personally by <strong>Rishwa Sinha</strong> (Certified Vastu Consultant, 5+ years verified practice). Assessments employ calibrated 16-zone digital compass evaluations and 100% non-demolition remedies—including elemental metallic boundary inlays (brass, copper, zinc, lead)—without structural dismantling. Dispatched from headquarters at Dasarahalli (560024) across all key sectors: {location.popularAreas.slice(0, 5).join(', ')}.
              </p>
              
              <div className="mt-4 grid grid-cols-2 gap-2 text-xs text-slate-700 sm:grid-cols-4 sm:gap-3">
                <div className="rounded-lg border border-amber-200/80 bg-white p-2.5">
                  <span className="block font-semibold text-slate-900">Coverage</span>
                  <span className="text-[11px] text-slate-600">{location.region}</span>
                </div>
                <div className="rounded-lg border border-amber-200/80 bg-white p-2.5">
                  <span className="block font-semibold text-slate-900">Method</span>
                  <span className="text-[11px] text-slate-600">16-Zone Non-Demolition</span>
                </div>
                <div className="rounded-lg border border-amber-200/80 bg-white p-2.5">
                  <span className="block font-semibold text-slate-900">Consultant</span>
                  <span className="text-[11px] text-slate-600">Rishwa Sinha (5+ Yrs)</span>
                </div>
                <div className="rounded-lg border border-amber-200/80 bg-white p-2.5">
                  <span className="block font-semibold text-slate-900">Dispatch HQ</span>
                  <span className="text-[11px] text-slate-600">Dasarahalli 560024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CORE SERVICE OVERVIEW (Clean White) */}
      <section className="bg-white py-16 text-slate-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
                ON-SITE CONSULTATION EXPERTISE
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Why Property Owners in {location.name} Choose 7Rays Astro Vastu
              </h2>
              <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
                {location.whyChooseUs.map((point, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-6 shadow-2xs">
                <h3 className="font-serif text-lg font-bold text-slate-900">
                  Headquartered in Dasarahalli, Serving {location.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  While our primary registered office is in Dasarahalli (560024), we conduct scheduled on-site property visits throughout {location.name} and surrounding layouts across {location.region}.
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs font-medium text-amber-800">
                  <MapPin className="h-4 w-4" />
                  <span>Coverage Pincodes: {location.pincodes.join(', ')}</span>
                </div>
              </div>
            </div>

            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
                COMMON ARCHITECTURAL CHALLENGES
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Spatial Patterns in {location.name}
              </h2>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Properties in {location.name} often exhibit recurring directional challenges due to local urban development styles:
              </p>

              <div className="mt-6 space-y-4">
                {location.commonVastuIssues.map((issue, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 rounded-xl border border-amber-200/70 bg-[#FAF8F5] p-4 text-xs text-slate-700 sm:text-sm shadow-2xs"
                  >
                    <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                    <span>{issue}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3.5. DISTINCT PROPERTY FOCUS & ARCHITECTURAL GUIDANCE SECTION */}
      {location.propertyFocusSection && (
        <section className="border-t border-slate-200 bg-[#FAF8F5] py-16 text-slate-900 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/80 bg-amber-50 px-3.5 py-1 text-xs font-bold tracking-widest text-amber-800 uppercase shadow-2xs">
                <Compass className="h-3.5 w-3.5 text-amber-700" />
                <span>{location.propertyFocusSection.tagline}</span>
              </div>
              <h2 className="mt-3 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl leading-tight">
                {location.propertyFocusSection.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base font-light">
                {location.propertyFocusSection.subtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {location.propertyFocusSection.aspects.map((aspect, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-white p-6 shadow-2xs transition hover:border-amber-300 hover:shadow-md"
                >
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-amber-100 text-xs font-bold text-amber-900">
                        0{idx + 1}
                      </span>
                      <h3 className="font-serif text-base font-bold text-slate-900">
                        {aspect.title}
                      </h3>
                    </div>

                    <div className="mt-4 rounded-xl border border-amber-100 bg-[#FAF8F5] p-3.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-900">
                        <AlertTriangle className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                        <span>Property Architectural Context</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                        {aspect.challenge}
                      </p>
                    </div>

                    <div className="mt-4">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                        <CheckCircle2 className="h-3.5 w-3.5 text-amber-700 shrink-0" />
                        <span>Non-Demolition Vastu Approach</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                        {aspect.solution}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {location.propertyFocusSection.practicalTip && (
              <div className="mt-8 flex flex-col items-start gap-3 rounded-2xl border border-amber-200/80 bg-gradient-to-r from-amber-50/70 via-white to-amber-50/70 p-5 sm:flex-row sm:items-center sm:gap-4 shadow-2xs">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
                  <Sparkles className="h-5 w-5 text-amber-700" />
                </div>
                <div className="text-xs sm:text-sm leading-relaxed text-slate-700">
                  <strong className="font-semibold text-slate-900">On-Site Consultation Practice: </strong>
                  {location.propertyFocusSection.practicalTip}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3.8. CONTEXTUAL SERVICES & PRACTICAL GUIDES (Locality Cross-Linking) */}
      {location.contextualLinks && location.contextualLinks.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-16 text-slate-900 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
                TAILORED CONSULTATION PATHS
              </span>
              <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                Recommended Vastu Services &amp; Guides for {location.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base font-light">
                Explore specialized consultation formats and architectural guidance aligned with {location.name}&apos;s micro-market properties.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {location.contextualLinks.map((link, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-between rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-6 shadow-2xs transition hover:border-amber-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <span className="inline-block rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
                      {link.badge}
                    </span>
                    <h3 className="mt-3 font-serif text-base font-bold text-slate-900">
                      {link.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">
                      {link.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-amber-100">
                    <Link
                      to={link.url}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 transition hover:text-amber-950"
                    >
                      <span>{link.anchorText}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 3.9. AEO & GEO BENCHMARK: ON-SITE AUDIT MATRIX & 4-STEP PROTOCOL */}
      <section className="border-t border-slate-200 bg-white py-16 text-slate-900 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
              AEO &amp; GEO BENCHMARK • AUDIT MATRIX
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              On-Site Vastu Audit Methodology &amp; Solutions in {location.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base font-light">
              How 7Rays Astro Vastu evaluates and balances diverse property typologies across {location.name} without structural demolition.
            </p>
          </div>

          {/* Structured Comparative Audit Matrix Table */}
          <div className="mt-10 overflow-x-auto rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-2 shadow-2xs sm:p-4">
            <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-amber-200/80 bg-amber-100/60 text-slate-900">
                  <th className="rounded-l-xl p-3.5 font-serif font-bold text-slate-900">Property Typology</th>
                  <th className="p-3.5 font-serif font-bold text-slate-900">Key Spatial Dilemma in {location.name}</th>
                  <th className="p-3.5 font-serif font-bold text-slate-900">Diagnostic Instrument &amp; Method</th>
                  <th className="p-3.5 font-serif font-bold text-slate-900">100% Non-Demolition Remedy</th>
                  <th className="rounded-r-xl p-3.5 font-serif font-bold text-slate-900">Delivered Artifact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-amber-100 bg-white">
                <tr className="transition hover:bg-amber-50/40">
                  <td className="p-3.5 font-semibold text-slate-900">
                    High-Rise Apartments <br />
                    <span className="text-[11px] font-normal text-slate-500">(2BHK, 3BHK, Penthouses)</span>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Mivan pre-cast shear walls, fixed plumbing cores, and Southwest balconies.
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Calibrated 16-zone digital compass &amp; CAD architectural overlay.
                  </td>
                  <td className="p-3.5 text-slate-700 font-medium">
                    Surface-safe brass/copper threshold bars, mineral grounding, and crystal yantras.
                  </td>
                  <td className="p-3.5 text-amber-800 font-semibold">
                    16-Zone CAD Report &amp; Remedy Layout
                  </td>
                </tr>
                <tr className="transition hover:bg-amber-50/40">
                  <td className="p-3.5 font-semibold text-slate-900">
                    Independent Villas &amp; Plots <br />
                    <span className="text-[11px] font-normal text-slate-500">(Duplexes, BDA Layouts)</span>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Underground sump vs borewell conflict, central stairwells, and solar terrace load.
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Geopathic stress scan, Lecher antenna audit &amp; cardinal axis measurement.
                  </td>
                  <td className="p-3.5 text-slate-700 font-medium">
                    Subterranean lead boundary grounding rods, elemental isolators, and room re-zoning.
                  </td>
                  <td className="p-3.5 text-amber-800 font-semibold">
                    Soil Energy &amp; Master Spatial Blueprint
                  </td>
                </tr>
                <tr className="transition hover:bg-amber-50/40">
                  <td className="p-3.5 font-semibold text-slate-900">
                    Tech Offices &amp; Coworking <br />
                    <span className="text-[11px] font-normal text-slate-500">(Startups, Corporate Suites)</span>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    CEO cabin placement, agile dev seating direction, and financial ledger zoning.
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Ergonomic cardinal orientation audit &amp; EMF radiation mapping.
                  </td>
                  <td className="p-3.5 text-slate-700 font-medium">
                    Directional executive desk repositioning, metallic energy dividers, and lighting calibration.
                  </td>
                  <td className="p-3.5 text-amber-800 font-semibold">
                    Workplace Zoning &amp; Seating Matrix
                  </td>
                </tr>
                <tr className="transition hover:bg-amber-50/40">
                  <td className="p-3.5 font-semibold text-slate-900">
                    Commercial Retail &amp; Dining <br />
                    <span className="text-[11px] font-normal text-slate-500">(Showrooms, Boutiques)</span>
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Cash billing counter alignment, inventory storage load, and entrance pada vitality.
                  </td>
                  <td className="p-3.5 text-slate-600">
                    Vedic Pada division (Kuber/Surya) &amp; customer footfall energy flow.
                  </td>
                  <td className="p-3.5 text-slate-700 font-medium">
                    Cash counter emerald-frequency balancing, copper threshold plates, and display zoning.
                  </td>
                  <td className="p-3.5 text-amber-800 font-semibold">
                    Commercial Cash Flow &amp; Flow Plan
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4-Step Consultation Protocol */}
          <div className="mt-14">
            <div className="text-center sm:text-left">
              <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
                4-STEP CONSULTATION PROTOCOL
              </span>
              <h3 className="mt-1.5 font-serif text-2xl font-bold text-slate-900 sm:text-3xl">
                How Our On-Site Consultation Works in {location.name}
              </h3>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-5 shadow-2xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-xs font-bold text-slate-950">
                  01
                </span>
                <h4 className="mt-3 font-serif text-base font-bold text-slate-900">Blueprint CAD Analysis</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  We verify your architectural floor plan against true magnetic North, dividing the layout into 16 distinct compass zones before the physical visit.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-amber-800">Pre-Visit Phase</span>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-5 shadow-2xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-xs font-bold text-slate-950">
                  02
                </span>
                <h4 className="mt-3 font-serif text-base font-bold text-slate-900">On-Site Energy Inspection</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Certified consultant Rishwa Sinha personally visits your {location.name} property, checking entrance pada degrees, geopathic stress, and structural load.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-amber-800">In-Person Audit (90-120 Min)</span>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-5 shadow-2xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-xs font-bold text-slate-950">
                  03
                </span>
                <h4 className="mt-3 font-serif text-base font-bold text-slate-900">16-Zone Energy Diagnosis</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  We isolate elemental conflicts—such as Fire-Water clashes in the kitchen, Brahmasthan weight, or cuts in the wealth sector—with mathematical precision.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-amber-800">CAD Diagnostic Overlay</span>
              </div>

              <div className="rounded-2xl border border-amber-200/80 bg-[#FAF8F5] p-5 shadow-2xs">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-amber-500 text-xs font-bold text-slate-950">
                  04
                </span>
                <h4 className="mt-3 font-serif text-base font-bold text-slate-900">Non-Demolition Roadmap</h4>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  Receive a comprehensive CAD report and tailored remedial kit: brass/copper boundary inlays, room-use realignments, and post-installation follow-up.
                </p>
                <span className="mt-4 inline-block text-[11px] font-semibold text-amber-800">100% Zero Demolition</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOCAL FREQUENTLY ASKED QUESTIONS (Warm Off-White Background) */}
      <section className="border-t border-slate-200 bg-[#FBF9F5] py-16 text-slate-900 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
              TRANSPARENCY &amp; LOCAL POLICIES
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Frequently Asked Questions for {location.name}
            </h2>
          </div>

          <div className="mt-10 space-y-4">
            {location.faqs.map((faq, index) => (
              <div
                key={index}
                className="rounded-2xl border border-amber-200/70 bg-white p-6 shadow-2xs"
              >
                <h3 className="font-serif text-base font-bold text-slate-900 sm:text-lg">
                  {faq.question}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPACT RELATED ARTICLES SECTION */}
      {relatedArticles.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-14 text-slate-900 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between sm:flex-row sm:items-end">
              <div>
                <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
                  PRACTICAL ARCHITECTURAL INSIGHTS
                </span>
                <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Related Guides for {location.name} Property Owners
                </h2>
                <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                  Practical reading on modern apartments, home office positioning, and Bangalore housing layouts.
                </p>
              </div>

              <Link
                to="/blog/"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 transition hover:text-amber-950 sm:mt-0"
              >
                <span>View all guides</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedArticles.map((article) => (
                <article
                  key={article.slug}
                  className="group flex flex-col justify-between overflow-hidden rounded-xl border border-amber-200/70 bg-[#FAF8F5] transition duration-200 hover:border-amber-300 hover:bg-white hover:shadow-md"
                >
                  <div>
                    <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        loading="lazy"
                        decoding="async"
                        width={400}
                        height={225}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[10px] font-semibold tracking-wider text-amber-300 uppercase backdrop-blur-xs">
                        {article.badge}
                      </span>
                    </div>

                    <div className="p-4 sm:p-5">
                      <h3 className="line-clamp-2 font-serif text-base font-bold text-slate-900 transition group-hover:text-amber-800">
                        <Link to={`/blog/${article.slug}/`}>{article.title}</Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                        {article.customExcerpt || article.excerpt}
                      </p>
                    </div>
                  </div>

                  <div className="p-4 pt-0 sm:px-5 sm:pb-5">
                    <Link
                      to={`/blog/${article.slug}/`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 transition hover:text-amber-950"
                    >
                      <span>Read guide</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5.5 BENGALURU LOCALITY NETWORK */}
      <section className="border-t border-slate-200 bg-[#FAF8F5] py-14 text-slate-900 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold tracking-[0.2em] text-amber-700 uppercase">
                BENGALURU ON-SITE COVERAGE NETWORK
              </span>
              <h2 className="mt-1.5 font-serif text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Serving {location.name} &amp; Across Bangalore
              </h2>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                Explore dedicated on-site Vastu inspection profiles for neighboring residential and commercial layouts.
              </p>
            </div>
            <Link
              to="/locations/bangalore/"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 transition hover:text-amber-950 sm:mt-0"
            >
              <span>Bangalore Master Hub</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {locationsData
              .filter((loc) => loc.slug !== location.slug)
              .map((loc) => (
                <Link
                  key={loc.slug}
                  to={`/locations/${loc.slug}/`}
                  className="group flex flex-col justify-between rounded-xl border border-amber-200/70 bg-white p-3.5 shadow-2xs transition hover:border-amber-400 hover:shadow-sm"
                >
                  <span className="text-xs font-bold text-slate-900 group-hover:text-amber-800">
                    {loc.name}
                  </span>
                  <span className="mt-1 text-[10px] text-slate-500 line-clamp-1">
                    {loc.region}
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* 6. SIGNATURE PRE-FOOTER SUNSET VILLA BANNER (With Hero/Footer Image & Glassmorphism Quote) */}
      <section className="relative overflow-hidden py-20 text-center sm:py-24">
        <img
          src="/images/cta-sunset-villa.webp"
          loading="lazy"
          decoding="async"
          width={1376}
          height={768}
          alt={`Luxury architectural villa sunset for ${location.name} Bangalore Vastu consultations`}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-slate-950/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            {/* Left: Heading & Buttons */}
            <div className="space-y-6 text-center lg:col-span-8 lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold tracking-widest text-amber-300 uppercase backdrop-blur-md">
                <span>ON-SITE BENGALURU VISIT • {location.name.toUpperCase()}</span>
              </div>
              <h2 className="font-serif text-3xl leading-tight font-bold text-slate-100 sm:text-5xl">
                Ready to Harmonize Your Property <br />
                <span className="bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 bg-clip-text text-transparent">
                  in {location.name}, Bangalore?
                </span>
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base font-light">
                Connect directly with Certified Vastu Consultant Rishwa Sinha for on-site residential, commercial, and industrial property audits across {location.name}.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 px-7 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-amber-500/30 transition hover:from-amber-300 hover:to-amber-500"
                >
                  <span>Schedule {location.name} On-Site Audit</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={whatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-6 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-emerald-500/50 hover:text-emerald-300"
                >
                  <MessageSquare className="h-4 w-4 text-emerald-400" />
                  <span>WhatsApp Us</span>
                </a>
                <a
                  href={`tel:${businessConfig.phone || '+91 70910 21616'}`}
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/90 px-5 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-white"
                >
                  <PhoneCall className="h-4 w-4 text-amber-400" />
                  <span>Call {businessConfig.displayPhone || '+91 70910 21616'}</span>
                </a>
              </div>
            </div>

            {/* Right: Translucent Trust Card */}
            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-amber-400/30 bg-slate-900/80 p-6 text-left backdrop-blur-md shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/20 text-amber-400">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">Registered Headquarters</p>
                    <p className="text-sm font-semibold text-white">Dasarahalli, Bengaluru</p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-slate-300">
                  Physical on-site visits scheduled across {location.name} and neighboring layouts. Comprehensive 16-zone blueprint report provided following the audit.
                </p>
                <div className="mt-4 border-t border-slate-800 pt-3 flex items-center justify-between text-[11px] text-slate-400">
                  <span>Pincodes: {location.pincodes.join(', ')}</span>
                  <span className="text-amber-400 font-medium">On-Site &amp; Video</span>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Quick Links */}
          <div className="mt-12 flex flex-wrap justify-center gap-x-6 gap-y-2 border-t border-slate-800 pt-6 text-xs text-slate-400">
            <Link to="/locations/bangalore/" className="hover:text-amber-300">Bangalore Authority Hub</Link>
            <Link to="/locations/" className="hover:text-amber-300">All Locations</Link>
            <Link to="/services/online-vastu-consultation/" className="hover:text-amber-300">Online Vastu Consultation</Link>
            <Link to="/consultant/rishwa-sinha/" className="hover:text-amber-300">Consultant Profile</Link>
          </div>
        </div>
      </section>
    </>
  )
}
