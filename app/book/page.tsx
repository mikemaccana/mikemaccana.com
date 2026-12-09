import type { Metadata } from "next";

import {
  amazonUrl,
  barnesAndNobleUrl,
  book,
  bookUrl,
  hardcoverIsbn,
  isbn,
  JsonLd,
} from "../structured-data";

const hardcoverUrl = "https://www.amazon.com/dp/B0HTWV6YHP";

export const metadata: Metadata = {
  title: "Book · Mike MacCana",
  description:
    "The definitive guide to creating financial products on the world's most active blockchain.",
};

export default function BookPage() {
  return (
    <main>
      <JsonLd data={book} />
      <p className="kicker page-kicker">Book</p>
      <h1 className="page-title">The Solana Book</h1>
      <div className="book">
        <img
          className="cover hardcover"
          src="/images/book-hardcover.webp"
          alt="Hardcover of Building Financial Software on Solana, by Mike MacCana"
          width={580}
          height={940}
        />
        <div>
          <p>
            I am the author of <a href={bookUrl}>Building Financial Software on Solana</a>, also known as the Solana
            Finance Book or just The Solana Book.
          </p>
          <p>
            The book shows how real financial products work onchain, from exchanges and lending markets to managed
            funds and derivatives. Diagrams trace the movement of assets and the changes in state, while ten complete,
            tested programs show developers how to build them.
          </p>
          <blockquote>
            <p>
              &ldquo;All financial and superintelligence players need to pick this book up and start building.&rdquo;
            </p>
            <cite>Iqram Magdon-Ismail, cofounder of Venmo</cite>
          </blockquote>
          <blockquote>
            <p>
              &ldquo;A great practical guide for any engineer, even those already familiar with Solana like myself, who
              wants to learn more about how onchain APIs can be composed to build products.&rdquo;
            </p>
            <cite>Alessandro Decina, Solana Core Engineer, Anza</cite>
          </blockquote>
        </div>
      </div>
      <div className="book-spreads">
        <img
          src="/images/book-spread-pages-138-139.webp"
          alt="Pages 138–139, from the order book chapter: how bids and asks sit on either side of the spread, and how the book stores orders so the best price always fills first."
          width={2000}
          height={1350}
        />
        <img
          src="/images/book-spread-pages-230-231.webp"
          alt="Pages 230–231, from the managed fund chapter: Bob invests 480 USDC, the program buys the fund’s stocks at its target weights and mints his shares last, and the manager’s fee arrives as new shares that dilute every holder in proportion."
          width={2000}
          height={1350}
        />
      </div>
      <p>
        <a className="cta" href={hardcoverUrl}>
          Buy hardcover
        </a>{" "}
        <a className="cta" href={amazonUrl}>
          Buy paperback
        </a>{" "}
        <a className="cta" href={barnesAndNobleUrl}>
          Buy at Barnes &amp; Noble
        </a>{" "}
        <a className="cta" href={bookUrl}>
          Download digital
        </a>
      </p>
      <p className="muted">
        Hardcover ISBN {hardcoverIsbn}
        <br />
        Paperback ISBN {isbn}
      </p>
    </main>
  );
}
