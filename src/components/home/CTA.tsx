import Button from "../common/Button";
import Container from "../common/Container";

export default function CTA() {
  return (
    <section className="bg-[#232323] py-32">
      <Container>

        <div className="grid items-center gap-16 lg:grid-cols-[1.4fr_0.6fr]">

          {/* Left Content */}

          <div>

            <p className="font-serif text-[24px] font-semibold tracking-[0.12em] text-[#B38B42]">
              TAKE THE FIRST STEP
            </p>

            <h2 className="mt-5 max-w-4xl font-serif text-[42px] font-semibold leading-[1.15] text-[#FCFBF8] md:text-[52px] lg:text-[60px]">
              Every Legal Matter
              <br />
              Deserves the Right Start.
            </h2>

            <div className="mt-8 h-[2px] w-24 bg-[#B38B42]" />

            <p className="mt-10 max-w-2xl text-[19px] leading-9 text-[#D7D7D7]">
              Whether you require legal advice,
              courtroom representation before the High Courts or District Courts,
              or strategic legal guidance,
              every successful legal matter begins with a conversation.
            </p>

            <div className="mt-14 flex flex-wrap gap-5">

              <Button to="/contact">
  Schedule a Consultation
</Button>

<Button variant="secondary" to="/contact">
  View Contact Details
</Button>

            </div>

          </div>

          {/* Right Panel */}

          <div className="rounded-[28px] border border-[#B38B42] p-8">

            <h3 className="font-serif text-[30px] text-[#FCFBF8]">
              Consultation
            </h3>

            <div className="mt-8 space-y-6">

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#B38B42]">
                  Availability
                </p>

                <p className="mt-2 text-lg text-[#FCFBF8]">
                  By Appointment
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#B38B42]">
                  Representation
                </p>

                <p className="mt-2 text-lg text-[#FCFBF8]">
                  High Courts & District Courts
                </p>
              </div>

              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-[#B38B42]">
                  Commitment
                </p>

                <p className="mt-2 text-lg text-[#FCFBF8]">
                  Professional, Confidential & Dedicated
                </p>
              </div>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}