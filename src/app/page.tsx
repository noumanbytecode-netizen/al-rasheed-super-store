import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Bulk from "@/components/Bulk";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "GroceryStore",
    "name": "AL-Rasheed Super Store",
    "image": "https://al-rasheed-super-store.com/father-portrait.png",
    "url": "https://al-rasheed-super-store.com/",
    "telephone": ["+923086798260", "+923215223196"],
    "foundingDate": "1979",
    "priceRange": "₨₨",
    "description": "Quality-focused family grocery store with a complete range of food, household items and bulk event supplies. Verified by Punjab Food Authority.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gulshan Colony, Street No. 2, Chak No. 8 N.B",
      "addressLocality": "Bhalwal",
      "addressRegion": "Sargodha",
      "addressCountry": "PK"
    },
    "hasMap": "https://maps.app.goo.gl/E3cRmTxzeVfaHWPV8",
    "makesOffer": [
      { "@type": "Offer", "name": "Bulk Event Grocery Supply" },
      { "@type": "Offer", "name": "Daily Groceries & Household Essentials" }
    ]
  };

  return (
    <main className="min-h-screen relative selection:bg-brand-500 selection:text-white bg-slate-950 overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <Hero />
      <About />
      <Products />
      <Bulk />
      <Contact />
      <Footer />
    </main>
  );
}
