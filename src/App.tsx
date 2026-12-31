import { useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./App.css";
import WorkPage from "./WorkPage";

const spread =
  "scale-[0.62] translate-x-[31%] min-[800px]:scale-100 min-[800px]:translate-x-1/2";

// front, spread 1, spread 2, back
const views = ["", spread, spread, "[rotate:y_180deg]"];

const arrow =
  "absolute bottom-6 z-10 flex size-12 items-center justify-center rounded-full bg-white/85 text-xl text-[#222] cursor-pointer disabled:opacity-25 disabled:cursor-default min-[800px]:bottom-auto min-[800px]:top-1/2 min-[800px]:-translate-y-1/2";

const tabs = [
  { label: "About", view: 1, style: "top-3 bg-[#f6bfd0]" },
  { label: "Works", view: 2, style: "top-25 bg-[#f7eeb0]" },
];

const img = "size-full object-cover backface-hidden";

const leaf =
  "absolute inset-0 origin-left transform-3d transition-transform duration-[1200ms] ease-in-out";

const leafBack =
  "absolute inset-0 bg-[#f7f3e9] backface-hidden transform-[rotateY(180deg)]";

function App() {
  const [view, setView] = useState(0);
  const coverTurned = view === 1 || view === 2;
  const pageTurned = view === 2;

  return (
    <main className="relative flex h-screen items-center justify-center overflow-hidden perspective-[1500px]">
      <button
        className={`${arrow} left-4`}
        onClick={() => setView(view - 1)}
        disabled={view === 0}
        aria-label="Previous"
      >
        <FaChevronLeft />
      </button>

      <div
        className={`relative aspect-258/380 w-(--w) cursor-pointer transform-3d animate-book transition-[translate,rotate,scale] duration-1200 ease-[ease] [--w:min(360px,70vw,55vh)] [--d:calc(var(--w)*0.16)] ${views[view]}`}
        onClick={() => setView(view < 2 ? view + 1 : 0)}
      >
        {/* Bookmark tabs */}
        {view !== 3 &&
          tabs.map((tab) => (
            <button
              key={tab.label}
              className={`absolute left-[calc(100%-4px)] flex h-20 w-9 items-center justify-center [writing-mode:vertical-rl] cursor-pointer rounded-r-md text-sm font-semibold text-[#5a2e1f] shadow-md transition-[translate] hover:translate-x-1.5 ${tab.style} ${
                view === tab.view ? "translate-x-1.5" : ""
              }`}
              onClick={(e) => {
                e.stopPropagation(); // stops the book from also turning
                setView(tab.view);
              }}
            >
              <span className="absolute inset-x-1 inset-y-0 border-x border-dashed border-white/80" />
              {tab.label}
            </button>
          ))}
        {/* Back cover */}
        <div className="absolute inset-0 backface-hidden transform-[rotateY(180deg)_translateZ(calc(var(--d)/2))]">
          <img className={img} src="/back-cover.png" alt="Back cover" />
        </div>

        {/* Spine */}
        <div className="absolute top-0 left-[calc(50%-var(--d)/2)] h-full w-(--d) transform-[rotateY(-90deg)_translateZ(calc(var(--w)/2))]">
          <img className={img} src="/book-spine.png" alt="Book spine" />
        </div>

        {/* Page edges */}
        <div className="absolute top-1.25 left-[calc(50%-var(--d)/2)] h-[calc(100%-10px)] w-(--d) bg-[repeating-linear-gradient(to_right,#f7f3e9_0_2px,#cfc7b8_3px)] transform-[rotateY(90deg)_translateZ(calc(var(--w)/2-5px))]" />
        <div className="absolute top-[calc(5px-var(--d)/2)] left-0 h-(--d) w-[calc(100%-5px)] bg-[repeating-linear-gradient(to_bottom,#f7f3e9_0_2px,#cfc7b8_3px)] transform-[rotateX(90deg)]" />

        {/* Last right page */}
        <div className="absolute inset-0 bg-[#f1e6c4] shadow-[0_0_45px_rgba(255,220,160,0.3)] transform-[translateZ(calc(var(--d)/2-2px))]">
          <WorkPage side="right" />
        </div>

        {/* Turning page */}
        <div
          className={`${leaf} ${
            pageTurned
              ? "transform-[translateZ(calc(var(--d)/2+1px))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2-1px))_rotateY(0deg)]"
          }`}
        >
          <img className={img} src="/first-page.png" alt="Page 2" />
          <div className={leafBack}>
            <WorkPage side="left" />
          </div>
        </div>

        {/* Front cover */}
        <div
          className={`${leaf} ${
            coverTurned
              ? "transform-[translateZ(calc(var(--d)/2))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2))_rotateY(0deg)]"
          }`}
        >
          <img className={img} src="/book-cover.png" alt="Portfolio cover" />
          <div className={leafBack}>
            <img className={img} src="/first-pagec.png" alt="Page 1" />
          </div>
        </div>
      </div>

      <button
        className={`${arrow} right-4`}
        onClick={() => setView(view + 1)}
        disabled={view === views.length - 1}
        aria-label="Next"
      >
        <FaChevronRight />
      </button>
    </main>
  );
}

export default App;
