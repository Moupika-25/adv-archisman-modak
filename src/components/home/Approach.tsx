import Container from "../common/Container";

const steps = [
  {
    number: "01",
    title: "Consultation",
    description:
      "Every legal matter begins with understanding the facts, listening carefully to the client's concerns, identifying the legal issues and defining the desired outcome.",
  },
  {
    number: "02",
    title: "Strategic Legal Research & Advice",
    description:
      "Each matter is supported by detailed legal research, judicial precedents, statutory analysis and practical legal advice to determine the strongest course of action.",
  },
  {
    number: "03",
    title: "Strategic Planning",
    description:
      "Every case demands a tailored legal strategy. A clear roadmap is developed based on the facts, applicable law, potential risks and the client's objectives.",
  },
  {
    number: "04",
    title: "Courtroom Advocacy",
    description:
      "Whether before the High Courts or District Courts, every matter is presented with meticulous preparation, persuasive advocacy and professional integrity.",
  },
  {
    number: "05",
    title: "Client Commitment",
    description:
      "Professional communication, timely updates, ethical conduct and dedicated representation remain at the heart of every legal engagement.",
  },
];

export default function Approach() {
  return (
    <section className="bg-[#FCFBF8] py-28">
      <Container>

        {/* Section Header */}

        <div className="max-w-4xl">

          <p className="font-serif text-[26px] font-semibold tracking-[0.12em] text-[#B38B42]">
            THE ARCHISMAN METHOD
          </p>

          <h2 className="mt-5 font-serif text-[42px] leading-[1.15] font-semibold text-[#232323] md:text-[52px] lg:text-[58px]">
            A Disciplined Process for Effective Legal Representation.
          </h2>

          <div className="mt-8 h-[2px] w-24 bg-[#B38B42]" />

        </div>

        {/* Process Steps */}

        <div className="mt-20">

          {steps.map((step) => (

            <div
              key={step.number}
              className="grid gap-8 border-t border-[#E7DCC7] py-12 md:grid-cols-[90px_280px_1fr]"
            >

              {/* Number */}

              <div className="font-serif text-[34px] font-semibold text-[#B38B42]">
                {step.number}
              </div>

              {/* Title */}

              <h3 className="font-serif text-[34px] leading-tight font-semibold text-[#232323]">
                {step.title}
              </h3>

              {/* Description */}

              <p className="max-w-2xl text-[18px] leading-9 text-[#555555]">
                {step.description}
              </p>

            </div>

          ))}

          <div className="border-t border-[#E7DCC7]" />

        </div>

      </Container>
    </section>
  );
}