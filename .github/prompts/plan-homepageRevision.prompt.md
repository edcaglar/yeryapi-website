## Plan: Yer Yapi Group Homepage Refresh

Revise the homepage into a stronger corporate showcase using only catalog-sourced content, keeping the existing layout language but upgrading hierarchy, credibility, and clarity. Keep the slider (simplified), add the missing corporate sections, centralize content in a data file, and improve SEO metadata.

**Steps**
1. Extract the required copy and lists from the PDF at the provided path, then map current sections to the new structure (Hero, Services, Why Us, Metrics, Equipment, Project Experience, References, Process, CTA).  
2. Create a centralized data module with TypeScript types for hero copy, services, metrics, equipment groups, project categories, references, and contact info; include a TODO for the future /projeler route.  
3. Update Hero to be data-driven, add trust badges, ensure a single H1, and reuse the existing hero visual with improved composition and alt text.  
4. Reshape Services into two categories (Jeolojik/Jeoteknik + Jeofizik) with short, client-friendly descriptions from the catalog list.  
5. Add new sections as reusable components: Why Yer Yapi, Numerical Trust Metrics, Equipment Summary, Project Experience, References/Categories, Work Process, and Final CTA.  
6. Keep the slider but reduce motion/auto-rotation intensity to avoid “slider chaos.”  
7. Align Header/QuickContact/Footer with catalog-accurate contact details and phone numbers; do not change the contact page route.  
8. Update SEO metadata (title/description) and ensure semantic HTML and aria-labels across new sections.  
9. Validate responsive grids (mobile single column) and ensure no mock data or fabricated numbers remain.

**Relevant files**
- [src/app/page.tsx](src/app/page.tsx) — compose the new section order and ensure single H1  
- [src/app/layout.tsx](src/app/layout.tsx) — metadata updates  
- [src/components/Hero.tsx](src/components/Hero.tsx) — data-driven hero, trust badges  
- [src/components/Services.tsx](src/components/Services.tsx) — two-category services layout  
- [src/components/Slider.tsx](src/components/Slider.tsx) — simplify motion  
- [src/components/QuickContact.tsx](src/components/QuickContact.tsx) — catalog-accurate contact CTA  
- [src/components/LogosStrip.tsx](src/components/LogosStrip.tsx) — replace with text-based references  
- [src/components/Footer.tsx](src/components/Footer.tsx) — contact details  
- [src/app/globals.css](src/app/globals.css) — optional palette refinements for corporate tone  
- [src/data/homepage.ts](src/data/homepage.ts) — new centralized content and types  

**Verification**
1. Run `npm run lint` and `npm run build`.  
2. Check homepage on mobile and desktop for layout, readability, and that only catalog data is used.  
3. Confirm a single H1, H2 section titles, and accessible aria-labels on CTAs.  

**Decisions**
- Slider stays but is simplified.  
- “Projelerimizi Incele” links to /projeler with a TODO note.  
- WhatsApp CTA is omitted.  

If this plan looks good, I will proceed with implementation.
