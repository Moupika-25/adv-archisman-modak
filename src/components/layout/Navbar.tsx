import Container from "../common/Container";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#E8E2D8] bg-[#FCFBF8]/95 backdrop-blur">

      <Container className="flex h-20 items-center justify-between">

        <div>

          <h2 className="font-serif text-5xl font-semibold tracking-tight text-[#B08A43]">
            AM
          </h2>

        </div>

        <nav className="hidden lg:flex items-center gap-12 font-medium text-[15px] uppercase tracking-[0.18em] text-[#232323]">

          <Link to="/">Home</Link>

<Link to="/about">The Practice</Link>

<Link to="/practice-areas">Areas of Practice</Link>

<Link to="/contact">Contact</Link>

        </nav>

      </Container>

    </header>
  );
}