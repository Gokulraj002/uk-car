import Link from "next/link";

export function ServiceMissing() {
  return (
    <section className="section">
      <h1>This service is not available at the moment</h1>
      <p className="lead">Have a look at everything else we offer.</p>
      <div className="actions"><Link href="/services" className="btn">See all services</Link></div>
    </section>
  );
}
