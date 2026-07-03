import Container from "../common/Container";

export default function Practice() {
  return (
    <section className="bg-white py-28">
      <Container>

        <div className="max-w-4xl">

          <p className="uppercase tracking-[0.35em] text-sm text-[#B38B42]">

            THE PRACTICE

          </p>

          <h2 className="mt-5 font-serif text-4xl leading-tight text-[#232323] md:text-5xl lg:text-6xl">

            Legal Representation Built on
            <br />
            Integrity, Preparation & Trust.

          </h2>

          <div className="mt-10 h-[2px] w-24 bg-[#B38B42]" />

          <p className="mt-12 text-lg leading-10 text-[#555555]">

            Every legal matter deserves careful preparation,
            strategic thinking and unwavering commitment.

          </p>

          <p className="mt-8 text-lg leading-10 text-[#555555]">

            Adv. Archisman Modak provides legal representation across
            criminal defence, civil litigation, corporate and commercial disputes,
            property matters, banking & consumer litigation,
            arbitration and mediation with a client-first approach
            founded on professionalism, ethics and practical legal solutions.

          </p>

        </div>

        <div className="mt-24 grid border-t border-[#ECE3D5] pt-12 md:grid-cols-2 lg:grid-cols-4">

          <div className="pb-10">

            <h3 className="font-serif text-3xl text-[#B38B42]">

              Integrity

            </h3>

            <p className="mt-4 leading-8 text-[#666]">

              Ethical legal practice guided by honesty and transparency.

            </p>

          </div>

          <div className="pb-10">

            <h3 className="font-serif text-3xl text-[#B38B42]">

              Preparation

            </h3>

            <p className="mt-4 leading-8 text-[#666]">

              Every matter is approached with research and detailed preparation.

            </p>

          </div>

          <div className="pb-10">

            <h3 className="font-serif text-3xl text-[#B38B42]">

              Commitment

            </h3>

            <p className="mt-4 leading-8 text-[#666]">

              Dedicated representation focused on protecting every client's interests.

            </p>

          </div>

          <div className="pb-10">

            <h3 className="font-serif text-3xl text-[#B38B42]">

              Client First

            </h3>

            <p className="mt-4 leading-8 text-[#666]">

              Practical legal advice tailored to every client's unique circumstances.

            </p>

          </div>

        </div>

      </Container>
    </section>
  );
}