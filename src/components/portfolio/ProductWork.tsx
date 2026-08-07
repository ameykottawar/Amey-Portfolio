import makemytripLogo from "@/assets/makemytrip-logo.png";
import traveleaseLogo from "@/assets/travelease-logo.png";
import parkplusLogo from "@/assets/parkplus-logo.png";
import noiseLogo from "@/assets/noise-logo.png";
import amazonLogo from "@/assets/amazon-logo.png"; // Add amazon logo to assets

interface Card {
  tag: string;
  title: string;
  desc: string;
  link?: string;
  image?: string;
}

const cards: Card[] = [
  {
    tag: "Case Study",
    title: "MakeMyTrip — Booking Experience & Conversion Optimization",
    desc: "Product case study analyzing MakeMyTrip's booking funnel and conversion drivers — covering search, filters, pricing transparency, booking flow, and trust signals to reduce drop-offs and increase transactions.",
    link: "https://drive.google.com/file/d/1H-DDa4v6U_u0ouV7Pyayl0wxkETcs-hp/view?usp=sharing",
    image: makemytripLogo,
  },
  {
    tag: "Case Study",
    title: "Noise — Product Case Study",
    desc: "Product case study analyzing Noise's wearable tech ecosystem — covering market positioning, user experience, and growth strategy for India's leading smartwatch brand.",
    link: "https://drive.google.com/file/d/1LR5ic1rLvUuRqKbHYhEjEjMb8lMj2wie/view?usp=drive_link",
    image: noiseLogo,
  },
  {
    tag: "Case Study",
    title: "TravelEase — Accessibility Travel App",
    desc: "End-to-end product case study for a mobile app reimagining travel for people with mobility challenges — covering personas, competitive analysis, feature prioritization, and go-to-market strategy.",
    link: "https://www.notion.so/TravelEase-Accessibility-Travel-App-Product-Case-Study-3360ecde878081aa8e03ff3477b62b8b",
    image: traveleaseLogo,
  },
  {
    tag: "Case Study",
    title: "Park+ — Customer Support, UX & Payments",
    desc: "Analyzed 500+ user reviews to uncover trust and usability issues in Park+'s car ownership super-app — proposing solutions for customer support, home screen clutter, and payment reliability.",
    link: "https://drive.google.com/file/d/1R-TG1HGudmRiIUUW67vO9ppeX_GHk4tx/view?usp=sharing",
    image: parkplusLogo,
  },
  {
    tag: "Assignment",
    title: "Amazon App — Rating Improvement Strategy",
    desc: "Strategic analysis and solutions to improve Amazon app ratings by identifying key pain points, user friction, and proposing data-driven improvements for better user experience.",
    link: "https://drive.google.com/file/d/1Ke6QB5K-ieEz-eJpFesafD5hnoORAVQ1/view?usp=sharing",
    image: amazonLogo,
  },
];

const ProductWork = () => (
  <section id="work" className="px-6 md:px-16 py-24">
    <div className="max-w-7xl mx-auto">
      <span className="font-body text-xs tracking-[0.3em] uppercase text-warm-muted reveal">003 — Product Work</span>
      <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {cards.map((c, i) => (
          <div
            key={i}
            className="reveal group rounded-lg relative overflow-hidden transition-all duration-300 hover:border-foreground flex flex-col"
            style={{ backgroundColor: "#D0C4BC", border: "1px solid rgba(50,50,50,0.12)", transitionDelay: `${i * 0.05}s` }}
          >
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors duration-300 z-10 pointer-events-none" />
            {c.image && (
              <div className="w-full h-52 flex items-center justify-center bg-[#e8ddd6] rounded-t-lg overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  width={512}
                  height={512}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <div className="p-6 flex flex-col flex-1">
              <span className="relative font-body text-[10px] tracking-[0.2em] uppercase px-2 py-1 rounded-full w-fit" style={{ backgroundColor: "rgba(50,50,50,0.07)" }}>
                {c.tag}
              </span>
              <h3 className="relative font-display font-bold text-lg text-foreground mt-4 group-hover:-translate-y-0.5 transition-transform duration-300">
                {c.title}
              </h3>
              <p className="relative font-body text-xs text-warm-muted mt-2 leading-relaxed flex-1">{c.desc}</p>
              <a href={c.link || "#"} target={c.link ? "_blank" : undefined} rel={c.link ? "noopener noreferrer" : undefined} className="relative inline-block font-body text-xs text-foreground mt-4 hover:underline">
                View →
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ProductWork;
