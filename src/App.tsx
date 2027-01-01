import { useEffect, useState } from "react";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./App.css";
import WorkPage from "./WorkPage";
import WorkSpread from "./WorkSpread";
import MessagePage from "./MessagePage";
import Pocket from "./Pocket";

const spread =
  "scale-[0.55] translate-x-[28%] min-[800px]:scale-100 min-[800px]:translate-x-1/2";

// front, spread 1, spread 2, spread 3, spread 4, back
const views = ["", spread, spread, spread, spread, "translate-x-full"];

const arrow =
  "absolute bottom-6 z-10 flex size-12 items-center justify-center rounded-full bg-[#5a2e1f] text-xl text-[#f6f5ea] shadow-lg cursor-pointer disabled:opacity-25 disabled:cursor-default min-[800px]:bottom-auto min-[800px]:top-1/2 min-[800px]:-translate-y-1/2";

const tabs = [
  { label: "About", view: 1, style: "top-[14%] bg-[#f6bfd0]" },
  { label: "Works", view: 2, style: "top-[30%] bg-[#f7eeb0]" },
  { label: "Contact", view: 4, style: "top-[46%] bg-[#b7d7f2]" },
];

const img = "size-full object-cover backface-hidden";
const board = "bg-[#3a2117]";
const stitch =
  "pointer-events-none absolute inset-y-[1.5%] border-y border-dashed border-[#c9a98a]";

const turn =
  "absolute origin-left transform-3d transition-transform duration-[1200ms] ease-in-out";
const coverLeaf = `${turn} inset-0`;
const sheet = `${turn} top-[4%] bottom-[4%] left-0 right-[6%]`;

// the padding keeps content clear of the rings
const foldRight =
  "overflow-hidden rounded-r-2xl bg-[#f2ebdf] after:pointer-events-none after:absolute after:inset-y-0 after:left-0 after:w-5 after:bg-linear-to-r after:from-black/15 after:to-transparent";
const foldLeft =
  "overflow-hidden rounded-l-2xl bg-[#f2ebdf] after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:w-5 after:bg-linear-to-l after:from-black/15 after:to-transparent";

const pageRight = `absolute inset-0 backface-hidden ${foldRight}`;
const pageLeft = `absolute inset-0 backface-hidden transform-[rotateY(180deg)] ${foldLeft}`;

const shadow = "shadow-[0_20px_45px_rgba(90,60,30,0.3)]";

const tabFace =
  "absolute inset-0 flex items-center justify-center [writing-mode:vertical-rl] backface-hidden text-[calc(var(--w)*0.038)] font-semibold tracking-wide text-[#4a2518] shadow-[2px_2px_6px_rgba(0,0,0,0.25)] transition-[filter] duration-300";

function Bookmark({
  label,
  view,
  active,
  disabled,
  style,
  onSelect,
}: {
  label: string;
  view: number;
  active: boolean;
  disabled: boolean;
  style: string;
  onSelect: (view: number) => void;
}) {
  // filter goes on the faces, since on the button it would flatten transform-3d
  const light = active
    ? "brightness-100"
    : "brightness-[0.96] group-hover:brightness-100";

  return (
    <button
      type="button"
      disabled={disabled}
      aria-label={label}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(view);
      }}
      className={`group absolute left-[calc(100%-6px)] flex h-[16%] transform-3d cursor-pointer transition-[width] duration-300 disabled:cursor-default ${style} ${
        active ? "w-[19%]" : "w-[17%] hover:w-[19%]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`${tabFace} ${light} rounded-r-xl pl-[44%] transform-[translateZ(0.5px)]`}
      >
        <span className="absolute inset-x-[18%] inset-y-[6%] rounded-sm border-x border-dashed border-[#8a5a4a]/35" />
        {label}
      </span>
      <span
        aria-hidden="true"
        className={`${tabFace} ${light} rounded-l-xl pr-[44%] transform-[rotateY(180deg)_translateZ(0.5px)]`}
      >
        <span className="absolute inset-x-[18%] inset-y-[6%] rounded-sm border-x border-dashed border-[#8a5a4a]/35" />
        {label}
      </span>
    </button>
  );
}

function App() {
  const [view, setView] = useState(0);
  const [hoverBg, setHoverBg] = useState<string | null>(null);
  const [anim, setAnim] = useState("animate-book");
  const spinning = anim === "animate-spin-front";
  const coverTurned = view >= 1;
  const pageTurned = view >= 2;
  const worksTurned = view >= 3;
  const contactTurned = view >= 4;
  const backTurned = view === 5;

  useEffect(() => {
    document.body.style.background = hoverBg
      ? `url("${hoverBg}") center / cover no-repeat fixed`
      : "";
    return () => {
      document.body.style.background = "";
    };
  }, [hoverBg]);

  return (
    <main
      onClickCapture={() => setHoverBg(null)}
      className="relative flex h-screen items-center justify-center overflow-visible perspective-[1000px]"
    >
      {[
        { src: "coffee", style: "top-8 left-24 w-40" },
        { src: "pencil", style: "bottom-10 left-40 w-48 -rotate-12" },
        { src: "polaroid", style: "top-10 right-24 w-44 rotate-6" },
        { src: "glasses", style: "bottom-10 right-32 w-40 rotate-6" },
        { src: "earphone", style: "bottom-10 -left-3 w-60 rotate-6" },
      ].map((item) => (
        <img
          key={item.src}
          src={`/desk/${item.src}.png`}
          alt=""
          className={`pointer-events-none absolute hidden drop-shadow-lg min-[1200px]:block ${item.style}`}
        />
      ))}
      <button
        className={`${arrow} left-16`}
        onClick={() => setView(view - 1)}
        disabled={view === 0 || spinning}
        aria-label="Previous"
      >
        <FaChevronLeft />
      </button>

      <div
        className={`relative aspect-258/380 w-(--w) cursor-pointer transform-3d transition-[translate,rotate,scale] duration-1200 ease-[ease] [--w:min(320px,70vw,calc(80vh*258/380))] min-[800px]:[--w:min(calc(80vh*258/380),44vw)] [--d:calc(var(--w)*0.16)] ${anim} ${views[view]} ${
          spinning ? "transition-none! **:transition-none!" : ""
        }`}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setAnim("");
        }}
        onClick={(e) => {
          if (spinning) return;
          if (view === 5) {
            setAnim("animate-spin-front");
            setView(0);
            return;
          }
          const rect = e.currentTarget.getBoundingClientRect();
          const left = e.clientX - rect.left < rect.width / 2;
          setView((v) => (left ? Math.max(0, v - 1) : Math.min(5, v + 1)));
        }}
      >
        {/* Back of the closed book, seen during spins */}
        <div className="absolute inset-0 overflow-hidden rounded-l-3xl backface-hidden transform-[rotateY(180deg)_translateZ(calc(var(--d)/2))]">
          <div className={`size-full ${board}`} />
        </div>

        {/* Spine */}
        <div className="absolute top-0 left-[calc(50%-var(--d)/2)] h-full w-(--d) transform-[rotateY(-90deg)_translateZ(calc(var(--w)/2))]">
          <img className={img} src="/book-spine.png" alt="Book spine" />
        </div>

        {/* Page edges */}
        <div
          className={`absolute top-6 left-[calc(50%-var(--d)/2+2.5px)] h-[calc(100%-48px)] w-[calc(var(--d)-5px)] bg-[repeating-linear-gradient(to_right,#f2ebdf_0_2px,#cfc7b8_3px)] transform-[rotateY(90deg)_translateZ(calc(var(--w)/2-5px))_translateX(2.5px)] ${
            backTurned ? "opacity-0" : ""
          }`}
        />
        <div
          className={`absolute top-[calc(7.5px-var(--d)/2)] left-0 h-[calc(var(--d)-5px)] w-[calc(100%-24px)] bg-[repeating-linear-gradient(to_bottom,#f2ebdf_0_2px,#cfc7b8_3px)] transform-[rotateX(90deg)_translateY(-2.5px)] ${
            backTurned ? "opacity-0" : ""
          }`}
        />

        {/* Back cover: flips like the front cover */}
        <div
          className={`${coverLeaf} ${
            backTurned
              ? "transform-[translateZ(calc(var(--d)/2+8px))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2-5px))_rotateY(0deg)]"
          }`}
        >
          {/* Inside: leather and the last page */}
          <div className={`absolute inset-0 rounded-r-3xl ${board} ${shadow}`}>
            <span
              className={`${stitch} left-0 right-[2%] border-r rounded-r-[18px]`}
            />
          </div>

          {/* Outside: back cover image */}
          <div
            className={`@container absolute inset-0 flex items-center justify-center overflow-hidden rounded-l-3xl backface-hidden transform-[rotateY(180deg)_translateZ(0.5px)] ${board}`}
          >
            <span
              className={`${stitch} right-0 left-[2%] border-l rounded-l-[18px]`}
            />

            <img
              src="/back.png"
              alt=""
              className="w-[40cqw] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
            />
          </div>

          <div className="absolute top-[4%] bottom-[4%] left-0 right-[6%] transform-3d transform-[translateZ(1px)]">
            <div className={`absolute inset-0 backface-hidden ${foldRight}`}>
              <MessagePage />
            </div>
            <Bookmark
              {...tabs[2]}
              active={view === 4}
              disabled={spinning}
              onSelect={setView}
            />
          </div>
        </div>

        {/* Contact turning page */}
        <div
          className={`${sheet} ${
            contactTurned
              ? "transform-[translateZ(calc(var(--d)/2+3px))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2-3px))_rotateY(0deg)]"
          }`}
        >
          <div className={pageRight}>
            <WorkSpread side="right" onHoverImage={setHoverBg} />
          </div>
          <div className={pageLeft}>
            <img
              className={img}
              src="https://picsum.photos/seed/contact-left/800/1200"
              alt="Contact page"
            />
          </div>
          <Bookmark
            {...tabs[1]}
            active={view === 2 || view === 3}
            disabled={spinning}
            onSelect={setView}
          />
        </div>

        {/* More works turning page */}
        <div
          className={`${sheet} ${
            worksTurned
              ? "transform-[translateZ(calc(var(--d)/2+2px))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2-2px))_rotateY(0deg)]"
          }`}
        >
          <div className={pageRight}>
            <WorkPage side="right" onHoverImage={setHoverBg} />
          </div>
          <div className={pageLeft}>
            <WorkSpread side="left" onHoverImage={setHoverBg} />
          </div>
        </div>

        {/* Turning page */}
        <div
          className={`${sheet} ${
            pageTurned
              ? "transform-[translateZ(calc(var(--d)/2+1px))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2-1px))_rotateY(0deg)]"
          }`}
        >
          <div className={pageRight}>
            <img className={img} src="/first-page.png" alt="Page 2" />
          </div>
          <div className={pageLeft}>
            <WorkPage side="left" onHoverImage={setHoverBg} />
          </div>
          <Bookmark
            {...tabs[0]}
            active={view === 1}
            disabled={spinning}
            onSelect={setView}
          />
        </div>

        {/* Front cover */}
        <div
          className={`${coverLeaf} ${
            coverTurned
              ? "transform-[translateZ(calc(var(--d)/2))_rotateY(-180deg)]"
              : "transform-[translateZ(calc(var(--d)/2))_rotateY(0deg)]"
          }`}
        >
          <div
            className={`@container absolute inset-0 flex flex-col items-center justify-center gap-[3cqw] rounded-r-3xl backface-hidden ${board}`}
          >
            <span
              className={`${stitch} left-0 right-[2%] border-r rounded-r-[18px]`}
            />

            <img
              src="/name.png"
              alt=""
              className="w-[82cqw] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
            />
            <img
              src="/name2.png"
              alt=""
              className="w-[82cqw] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
            />

            <img
              src="/face.png"
              alt=""
              className="w-[46cqw] object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
            />
          </div>
          <div
            className={`absolute inset-0 rounded-l-3xl backface-hidden transform-[rotateY(180deg)] ${board} ${shadow}`}
          >
            <span
              className={`${stitch} left-[2%] right-0 border-l rounded-l-[18px]`}
            />
            <div
              className={`absolute top-[4%] bottom-[4%] left-[6%] right-0 ${foldLeft}`}
            >
              <Pocket />
            </div>
          </div>
        </div>
      </div>

      <button
        className={`${arrow} right-16`}
        onClick={() => setView(view + 1)}
        disabled={view === views.length - 1 || spinning}
        aria-label="Next"
      >
        <FaChevronRight />
      </button>
    </main>
  );
}

export default App;
