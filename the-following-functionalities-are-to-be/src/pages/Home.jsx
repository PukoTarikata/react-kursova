import { ArrowRight, ClipboardList, Route, SquareMousePointer } from "lucide-react";
import { Link } from "react-router-dom";

const features = [
  {
    icon: <ClipboardList size={22} />,
    title: "Components",
    text: "Navbar, pages, forms and protected route are separated into reusable components."
  },
  {
    icon: <Route size={22} />,
    title: "Routing",
    text: "React Router controls Home, Login, Register and Dashboard pages."
  },
  {
    icon: <SquareMousePointer size={22} />,
    title: "Forms",
    text: "Login and registration forms include validation and controlled inputs."
  }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">Student food planner</p>
          <h1>Campus Pantry</h1>
          <p>
            A clean React course project starter with navigation, forms and a small
            authenticated dashboard ready for the next REST API stage.
          </p>
          <Link className="button primary hero-button" to="/register">
            Start project demo
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="feature-grid" aria-label="Implemented requirements">
        {features.map((feature) => (
          <article className="feature-card" key={feature.title}>
            <div className="feature-icon">{feature.icon}</div>
            <h2>{feature.title}</h2>
            <p>{feature.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
