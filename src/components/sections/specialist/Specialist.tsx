import { SpecialistList } from "./SpecialistList";

export function Specialist() {
  return (
    <section id="specialist" className="section" aria-labelledby="specialist-title">
      <div className="section-head">
        <h2 id="specialist-title" data-reveal>Specialist work, quoted for your car</h2>
        <p data-reveal>
          Film, tint and restoration depend on the vehicle, the materials and the condition we find. Tell us what you
          have in mind and we will assess it individually.
        </p>
      </div>
      <SpecialistList />
    </section>
  );
}
