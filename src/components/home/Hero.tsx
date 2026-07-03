import portrait from "../../assets/images/archisman-modak.jpeg";

import Button from "../common/Button";
import Container from "../common/Container";

export default function Hero() {
  return (
    <section className="bg-[#FCFBF8]">
      <Container>
        <div className="grid items-center gap-20 py-20 lg:min-h-[calc(100vh-80px)] lg:grid-cols-[1.25fr_0.75fr]">

          {/* LEFT */}

          <div>

            {/* Headline */}

            <h1 className="font-serif text-[#232323] text-4xl leading-[1.08] sm:text-5xl md:text-[52px] lg:text-[60px]">
              Counsel You Can Trust.
              <br />
              Representation You Can Rely On.
            </h1>

            {/* Divider */}

            <div className="my-12 flex items-center gap-5">
              <div className="h-px w-28 bg-[#B38B42]" />
              <div className="h-3 w-3 rotate-45 border border-[#B38B42]" />
              <div className="h-px w-28 bg-[#B38B42]" />
            </div>

            {/* Name */}

            <h2 className="font-serif whitespace-nowrap text-[48px] font-semibold leading-none text-[#B38B42] md:text-[58px] lg:text-[64px]">
              ADV. ARCHISMAN MODAK
            </h2>

            {/* Designation */}

            <div className="mt-8 flex flex-wrap items-center gap-2 text-[19px] font-medium">

              <span className="text-[#B38B42]">
                Advocate
              </span>

              <span className="text-[#B38B42]">
                |
              </span>

              <span className="text-[#232323]">
                High Courts & District Courts
              </span>

            </div>

            {/* Qualification */}

            <p className="mt-5 text-[23px] font-semibold tracking-[0.03em] text-[#232323]">
              B.A. LL.B.
              &nbsp;&nbsp;|&nbsp;&nbsp;
              LL.M. (Criminal)
            </p>

            {/* Gold Divider */}

            <div className="mt-10 h-[2px] w-20 bg-[#B38B42]" />

            {/* Signature Statement */}

            <div className="mt-12 space-y-1">

              <p className="font-serif text-[31px] leading-tight text-[#232323]">
                Protecting Rights.
              </p>

              <p className="font-serif text-[31px] leading-tight text-[#232323]">
                Resolving Disputes.
              </p>

              <p className="font-serif text-[35px] font-medium leading-tight text-[#B38B42]">
                Delivering Justice.
              </p>

            </div>

            {/* Buttons */}

            <div className="mt-12 flex flex-wrap gap-5">

              <Button to="/contact">
  Book a Consultation
</Button>

<Button variant="secondary" to="/practice-areas">
  Practice Areas
</Button>

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex justify-center lg:justify-end lg:pt-12">

            <div className="rounded-[28px] border border-[#B38B42] bg-white p-2 shadow-xl">

              <img
                src={portrait}
                alt="Adv. Archisman Modak"
                className="w-[330px] rounded-[24px] object-cover"
              />

            </div>

          </div>

        </div>
      </Container>
    </section>
  );
}