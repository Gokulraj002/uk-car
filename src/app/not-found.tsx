import Link from "next/link";

export const metadata = { title: "Page not found | Detail Circuit" };

export default function NotFound() {
  return (
    <section className="section" style={{ minHeight: "60vh" }}>
      <div>
        <h1>We could not find that page</h1>
        <p className="lead" style={{ margin: "1.1rem 0 1.75rem" }}>The link may be old or mistyped. Our services and prices are a click away.</p>
        <div className="actions">
          <Link href="/services" className="btn">See all services</Link>
          <Link href="/" className="btn btn-quiet">Go to the home page</Link>
        </div>
      </div>
    </section>
  );
}
