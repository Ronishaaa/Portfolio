import { useState } from "react";

const tools = [
  "Figma",
  "Photoshop",
  "Illustrator",
  "Premiere Pro",
  "VS Code",
  "React",
];

const grain =
  "radial-gradient(circle at 25% 30%, rgba(255,255,255,0.055) 0 1px, transparent 1.5px), radial-gradient(circle at 70% 65%, rgba(0,0,0,0.18) 0 1px, transparent 1.5px), repeating-linear-gradient(115deg, rgba(255,255,255,0.025) 0 2px, transparent 2px 6px)";

function Pocket() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <div className="@container relative size-full overflow-hidden bg-[#3a2117] backface-hidden">
      {/* <span className="pointer-events-none absolute inset-[3cqw] rounded-[4cqw] border border-dashed border-[#c9a98a]/70" /> */}

      <h2 className="absolute inset-x-0 top-[4cqw] text-center font-serif text-[7.5cqw] tracking-wide text-[#3a2117]">
        My Toolkit
      </h2>

      {tools.map((tool, i) => (
        <button
          key={tool}
          type="button"
          onMouseEnter={() => setActive(i)}
          onMouseLeave={() => setActive(null)}
          onClick={(e) => {
            e.stopPropagation();
            setActive((prev) => (prev === i ? null : i));
          }}
          className={`absolute inset-x-[12cqw] h-[28cqw] cursor-pointer rounded-[2.5cqw] border border-[#d9cdb8] bg-[#fbf7ef] pt-[2cqw] text-center text-[4.6cqw] font-semibold text-[#3a2117] shadow-[0_-2px_6px_rgba(58,33,23,0.12)] transition-[translate,box-shadow] duration-300 ease-out ${
            active === i
              ? "translate-y-[-5cqw] shadow-[0_6px_14px_rgba(58,33,23,0.22)]"
              : "hover:translate-y-[-5cqw]"
          } ${i % 2 ? "rotate-[0.8deg]" : "rotate-[-0.8deg]"}`}
          style={{ top: `${18 + i * 9}cqw`, zIndex: i + 1 }}
        >
          {tool}
        </button>
      ))}

      <div
        className="absolute inset-x-[6cqw] top-[50%] bottom-[4cqw] z-20 rounded-t-[10cqw] rounded-b-[3cqw] bg-[#3a2117] shadow-[0_-10px_22px_rgba(58,33,23,0.38),0_6px_14px_rgba(0,0,0,0.2)]"
        style={{
          backgroundImage: grain,
          backgroundSize: "9px 9px, 13px 13px, 100% 100%",
        }}
      >
        <span className="pointer-events-none absolute inset-[2.5cqw] rounded-t-[8cqw] rounded-b-[2cqw] border border-dashed border-[#c9a98a]" />
        <span className="pointer-events-none absolute inset-x-[2.5cqw] top-[2.5cqw] h-[2cqw] rounded-full bg-linear-to-b from-white/10 to-transparent" />
      </div>
    </div>
  );
}

export default Pocket;
