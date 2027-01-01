const pages = {
  left: { heading: "Selected work", numbers: [1, 2, 3] },
  right: { heading: "Side projects", numbers: [4, 5, 6] },
};

const fonts =
  "@import url('https://fonts.googleapis.com/css2?family=Caveat&family=Instrument+Serif&display=swap');";

export default function FeatureSpread({
  side,
  onHoverImage,
}: {
  side: "left" | "right";
  onHoverImage: (src: string | null) => void;
}) {
  const { heading, numbers } = pages[side];

  return (
    <div className="@container size-full">
      <style>{fonts}</style>
      <div className="flex size-full flex-col justify-between p-[6cqw] text-[#4a2d1f] bg-[radial-gradient(#c9bba8_1px,transparent_1px)] bg-size-[5cqw_5cqw]">
        <h2
          className={`font-['Instrument_Serif',serif] text-[13cqw] leading-none ${
            side === "left" ? "order-last" : "text-right"
          }`}
        >
          {heading}
        </h2>
        {numbers.map((n) => {
          const src = `https://picsum.photos/seed/feature-${n}/600/600`;
          const flip = n % 2 === 0;
          return (
            <article
              key={n}
              className={`flex items-center gap-[4cqw] ${flip ? "flex-row-reverse text-right" : ""}`}
            >
              <img
                src={src}
                alt={`Project ${n}`}
                onMouseEnter={() => onHoverImage(src)}
                className="aspect-square w-[40cqw] rounded-full border border-[#4a2d1f]/40 object-cover p-[1.5cqw]"
              />
              <div className="min-w-0 flex-1">
                <h3 className="border-b border-[#4a2d1f]/50 font-['Instrument_Serif',serif] text-[7cqw]">
                  Project {n}
                </h3>
                <p className="mt-[1cqw] font-['Caveat',cursive] text-[4.5cqw] leading-tight">
                  Add a short line about what you made and your role in it.
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
