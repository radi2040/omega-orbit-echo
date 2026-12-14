import { ArrowUpRight, BookOpen } from "lucide-react";

import { Button } from "@/components/ui/button";
import { book, bookCoverUrl } from "@/content/book";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./primitives";

export function BookSection() {
  const t = useT();

  return (
    <section id="book" aria-labelledby="book-title" data-evidence={book.evidence} className="container-omega scroll-mt-28 py-16">
      <div className={cn("grid items-center gap-10 border-y border-border py-12 md:gap-16", bookCoverUrl && "md:grid-cols-[minmax(0,0.65fr)_minmax(0,1fr)]")}>
        {bookCoverUrl && (
          <a href={book.paperbackUrl} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-[300px] shadow-[var(--shadow-deep)] transition-transform duration-300 hover:-translate-y-1.5 motion-reduce:transform-none md:max-w-[340px]">
            <img src={bookCoverUrl} alt={t(book.coverAlt)} width={680} height={1020} loading="lazy" className="block h-auto w-full" />
          </a>
        )}
        <div className="min-w-0 max-w-2xl">
          <Eyebrow><BookOpen size={14} aria-hidden="true" />{t(book.label)}</Eyebrow>
          <h2 id="book-title" className="mt-5 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">{t(book.title)}</h2>
          <p className="mt-5 text-lg text-primary">{t(book.author)}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{t(book.description)}</p>
          <p className="mt-6 font-mono text-xs text-dim">{t(book.formats)}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center sm:w-auto">
              <a href={book.paperbackUrl} target="_blank" rel="noopener noreferrer">{t(book.paperbackLabel)}<ArrowUpRight aria-hidden="true" /></a>
            </Button>
            <Button asChild variant="outline" className="h-auto min-h-12 w-full whitespace-normal px-5 py-3 text-center sm:w-auto">
              <a href={book.kindleUrl} target="_blank" rel="noopener noreferrer">{t(book.kindleLabel)}<ArrowUpRight aria-hidden="true" /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}