import { l } from "@/lib/i18n";
import type { Evidence } from "@/content/evidence";
import bookShare from "@/assets/omega-book-share.jpg.asset.json";

export const book = {
  title: l(
    "OMEGA: The Architecture of a New Civilization",
    "OMEGA: The Architecture of a New Civilization",
  ),
  author: l("Amine Radi", "Amine Radi"),
  description: l(
    "Designing network institutions beyond the nation-state. A rigorous look at decentralized, polycentric coordination for governments, corporations, universities and open-source communities.",
    "Netzwerkinstitutionen jenseits des Nationalstaats gestalten. Eine fundierte Untersuchung dezentraler, polyzentrischer Koordination für Regierungen, Unternehmen, Universitäten und Open-Source-Gemeinschaften.",
  ),
  label: l("Book", "Buch"),
  formats: l("Paperback & Kindle e-book", "Taschenbuch & Kindle-E-Book"),
  paperbackLabel: l("Buy Paperback on Amazon", "Taschenbuch bei Amazon kaufen"),
  kindleLabel: l("Get Kindle Edition", "Kindle-Ausgabe kaufen"),
  coverAlt: l(
    "Cover of OMEGA: The Architecture of a New Civilization by Amine Radi",
    "Cover von OMEGA: The Architecture of a New Civilization von Amine Radi",
  ),
  paperbackUrl: "https://www.amazon.com/dp/B0HVVMCZP7",
  kindleUrl: "https://www.amazon.com/dp/B0HTKHC9PW",
  evidence: "published" satisfies Evidence,
};

export const bookCoverUrl = "/images/omega-book-cover.jpg";
export const bookShareUrl = `https://omega-orbit-echo.lovable.app${bookShare.url}`;

export const bookStructuredData = {
  "@context": "https://schema.org",
  "@type": "Book",
  name: book.title.en,
  author: { "@type": "Person", name: book.author.en },
  description: book.description.en,
  image: bookShareUrl,
  workExample: [
    {
      "@type": "Book",
      name: book.title.en,
      bookFormat: "https://schema.org/Paperback",
      url: book.paperbackUrl,
    },
    {
      "@type": "Book",
      name: book.title.en,
      bookFormat: "https://schema.org/EBook",
      url: book.kindleUrl,
    },
  ],
};
