import Container from "../common/Container";

const practiceAreas = [
  {
    number: "01",
    title: "Criminal Defence",
    description:
      "Representation in criminal investigations, anticipatory bail, regular bail, trial proceedings and appeals.",
  },
  {
    number: "02",
    title: "Civil Litigation",
    description:
      "Property disputes, injunction suits, money recovery, civil appeals and declaratory proceedings.",
  },
  {
    number: "03",
    title: "Corporate & Commercial Law",
    description:
      "Business advisory, commercial agreements, corporate governance and commercial disputes.",
  },
  {
    number: "04",
    title: "Property & Real Estate",
    description:
      "Title verification, partition, registration, property disputes and builder-related matters.",
  },
  {
    number: "05",
    title: "Banking & Consumer Litigation",
    description:
      "Consumer disputes, banking litigation, debt recovery and financial claims.",
  },
  {
    number: "06",
    title: "Arbitration & Mediation",
    description:
      "Alternative dispute resolution through arbitration, mediation and negotiated settlements.",
  },
];

export default function PracticeAreas() {
  return (
    <section className="bg-[#FCFBF8] py-28">
      <Container>

        <div className="max-w-3xl">

          <p className="uppercase tracking-[0.35em] text-sm text-[#B38B42]">
            Areas of Practice
          </p>

          <h2 className="mt-5 font-serif text-4xl text-[#232323] md:text-5xl">
            Comprehensive Legal Representation Across Diverse Areas of Law.
          </h2>

        </div>

        <div className="mt-20">

          {practiceAreas.map((area) => (

            <div
              key={area.number}
              className="group border-t border-[#DDD6C9] py-12 transition-all duration-300"
            >

              <div className="grid gap-8 md:grid-cols-[80px_1fr_180px]">

                <div className="font-serif text-3xl text-[#B38B42]">
                  {area.number}
                </div>

                <div>

                  <h3 className="font-serif text-3xl text-[#232323] transition-colors duration-300 group-hover:text-[#B38B42]">
                    {area.title}
                  </h3>

                  <p className="mt-5 max-w-2xl leading-8 text-[#666666]">
                    {area.description}
                  </p>

                </div>

                <div className="flex items-end md:justify-end">

                  <button className="text-sm uppercase tracking-[0.18em] text-[#B38B42] transition-all duration-300 group-hover:translate-x-2">
                    Explore Practice →
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </Container>
    </section>
  );
}