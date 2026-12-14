import { describe, expect, it } from "vitest";
import { book, bookStructuredData } from "@/content/book";

describe("Published book editions", () => {
  it("identifies the author's published book", () => {
    expect(bookStructuredData.name).toBe("OMEGA: The Architecture of a New Civilization");
    expect(bookStructuredData.author.name).toBe("Amine Radi");
    expect(bookStructuredData["@type"]).toBe("Book");
  });
  it("links the paperback edition to the supplied Amazon listing", () => {
    expect(book.paperbackUrl).toBe("https://www.amazon.com/dp/B0HVVMCZP7");
    expect(bookStructuredData.workExample[0]).toMatchObject({ bookFormat: "https://schema.org/Paperback", url: "https://www.amazon.com/dp/B0HVVMCZP7" });
  });
  it("links the Kindle edition to the supplied Amazon listing", () => {
    expect(book.kindleUrl).toBe("https://www.amazon.com/dp/B0HTKHC9PW");
    expect(bookStructuredData.workExample[1]).toMatchObject({ bookFormat: "https://schema.org/EBook", url: "https://www.amazon.com/dp/B0HTKHC9PW" });
  });
});