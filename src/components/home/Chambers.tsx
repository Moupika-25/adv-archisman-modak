import Container from "../common/Container";
import SectionHeading from "../common/SectionHeading";

const values = [
  {
    title: "Integrity",
    description:
      "Every matter is handled with honesty, professional ethics and complete transparency.",
  },
  {
    title: "Strategic Thinking",
    description:
      "Every legal issue is approached with careful planning and practical legal strategy.",
  },
  {
    title: "Confidentiality",
    description:
      "Clients can expect complete discretion and strict confidentiality at every stage.",
  },
  {
    title: "Client Commitment",
    description:
      "Dedicated legal representation focused on achieving the best possible outcome.",
  },
];

export default function Chambers() {
  return (
    <section className="py-28 bg-white">
      <Container>

        <SectionHeading
          subtitle="THE CHAMBERS"
          title="Legal Representation Built on Integrity, Preparation & Trust."
        />

        <div className="mt-20 grid gap-20 lg:grid-cols-[1.1fr_0.9fr]">

          {/* LEFT */}

          <div>

            <p className="text-lg leading-10 text-[#555555]">

              Adv. Archisman Modak provides legal representation across
              criminal defence, civil litigation, corporate disputes,
              property matters, banking and consumer litigation,
              arbitration and mediation.

            </p>

            <p className="mt-8 text-lg leading-10 text-[#555555]">

              Every legal matter is approached with careful preparation,
              practical strategy and unwavering commitment to protecting
              the interests of each client.

            </p>

          </div>

          {/* RIGHT */}

          <div className="grid gap-6">

            {values.map((item) => (

              <div
                key={item.title}
                className="rounded-xl border border-[#ECE3D5] bg-[#FCFBF8] p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                <h3 className="font-serif text-3xl text-[#B38B42]">

                  {item.title}

                </h3>

                <p className="mt-4 leading-8 text-[#666666]">

                  {item.description}

                </p>

              </div>

            ))}

          </div>

        </div>

      </Container>
    </section>
  );
}