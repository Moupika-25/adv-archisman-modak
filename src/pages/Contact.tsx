import Container from "../components/common/Container";
import Button from "../components/common/Button";

export default function Contact() {
  return (
    <section className="bg-[#FCFBF8] py-28">
      <Container>

        {/* Heading */}

        <div className="max-w-4xl">

          <p className="font-serif text-[24px] font-semibold tracking-[0.12em] text-[#B38B42]">
            BEGIN THE CONVERSATION
          </p>

          <h1 className="mt-5 font-serif text-[42px] leading-[1.15] font-semibold text-[#232323] md:text-[52px] lg:text-[60px]">
            Let's Discuss Your Legal Matter.
          </h1>

          <div className="mt-8 h-[2px] w-24 bg-[#B38B42]" />

          <p className="mt-10 max-w-3xl text-[19px] leading-9 text-[#555555]">
            Every legal matter begins with understanding your concerns,
            evaluating the legal position and identifying the most effective
            course of action. Whether you require legal advice or courtroom
            representation, the first step is a conversation.
          </p>

        </div>

        {/* Content */}

        <div className="mt-20 grid gap-16 lg:grid-cols-[1.2fr_0.8fr]">

          {/* Contact Form */}

          <div>

            <form className="space-y-6">

              <div>
                <label className="mb-2 block text-sm uppercase tracking-[0.15em] text-[#444]">
                  Full Name
                </label>

                <input
                  type="text"
                  className="w-full rounded-md border border-[#DDD3C2] bg-white px-5 py-4 outline-none transition focus:border-[#B38B42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm uppercase tracking-[0.15em] text-[#444]">
                  Phone Number
                </label>

                <input
                  type="tel"
                  className="w-full rounded-md border border-[#DDD3C2] bg-white px-5 py-4 outline-none transition focus:border-[#B38B42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm uppercase tracking-[0.15em] text-[#444]">
                  Email Address
                </label>

                <input
                  type="email"
                  className="w-full rounded-md border border-[#DDD3C2] bg-white px-5 py-4 outline-none transition focus:border-[#B38B42]"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm uppercase tracking-[0.15em] text-[#444]">
                  Practice Area
                </label>

                <select className="w-full rounded-md border border-[#DDD3C2] bg-white px-5 py-4 outline-none transition focus:border-[#B38B42]">

                  <option>Criminal Defence</option>

                  <option>Civil Litigation</option>

                  <option>Corporate & Commercial Law</option>

                  <option>Property & Real Estate</option>

                  <option>Banking & Consumer Litigation</option>

                  <option>Arbitration & Mediation</option>

                  <option>Other</option>

                </select>

              </div>

              <div>
                <label className="mb-2 block text-sm uppercase tracking-[0.15em] text-[#444]">
                  Message
                </label>

                <textarea
                  rows={6}
                  className="w-full rounded-md border border-[#DDD3C2] bg-white px-5 py-4 outline-none transition focus:border-[#B38B42]"
                />
              </div>

              <Button>
                Schedule Consultation
              </Button>

            </form>

          </div>

          {/* Contact Information */}

          <div className="rounded-[28px] border border-[#E7DCC7] bg-white p-10 shadow-sm">

            <h2 className="font-serif text-[34px] text-[#232323]">
              Contact Information
            </h2>

            <div className="mt-10 space-y-8">

              <div>
                <h3 className="text-sm uppercase tracking-[0.18em] text-[#B38B42]">
                  Office Address
                </h3>

                <p className="mt-3 leading-8 text-[#555]">
                  322, G.T. Road,
                  <br />
                  Chatra, Sitalatala,
                  <br />
                  Serampore,
                  <br />
                  Hooghly,
                  <br />
                  West Bengal – 712204
                </p>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-[0.18em] text-[#B38B42]">
                  Contact Numbers
                </h3>

                <p className="mt-3 space-y-2 leading-8 text-[#555]">

                  <a
                    href="tel:+918240332164"
                    className="block hover:text-[#B38B42]"
                  >
                    +91 82403 32164
                  </a>

                  <a
                    href="tel:+918013017988"
                    className="block hover:text-[#B38B42]"
                  >
                    +91 80130 17988
                  </a>

                </p>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-[0.18em] text-[#B38B42]">
                  Email
                </h3>

                <a
                  href="mailto:archismanmodak@gmail.com"
                  className="mt-3 block leading-8 text-[#555] hover:text-[#B38B42]"
                >
                  archismanmodak@gmail.com
                </a>
              </div>

              <div>
                <h3 className="text-sm uppercase tracking-[0.18em] text-[#B38B42]">
                  Office Hours
                </h3>

                <div className="mt-3 space-y-2 leading-8 text-[#555]">

                  <p>
                    Monday – Thursday
                    <br />
                    6:00 PM – 10:00 PM
                  </p>

                  <p>
                    Saturday
                    <br />
                    1:00 PM – 8:00 PM
                  </p>

                  <p>
                    Sunday
                    <br />
                    By Prior Appointment
                  </p>

                </div>

              </div>

              <div>
                <h3 className="text-sm uppercase tracking-[0.18em] text-[#B38B42]">
                  WhatsApp
                </h3>

                <a
                  href="https://wa.me/918240332164"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 block text-[#555] hover:text-[#B38B42]"
                >
                  Chat on WhatsApp
                </a>
              </div>

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}