// Replace these with your own projects and Behance links
const projects = [1, 2, 3, 4, 5, 6].map((n) => ({
  title: `Project ${n}`,
  text: "A short line about this project.",
  image: `/works/work${n}.jpg`,
  link: "https://www.behance.net/your-project-link",
}));

const tape = "absolute h-[8%] w-[8%] bg-[#1f7fd1]";

function WorkPage({ side }: { side: "left" | "right" }) {
  const left = side === "left";
  const list = left ? projects.slice(0, 3) : projects.slice(3);
  const edge = left ? "right-0" : "left-0";

  return (
    <div className="@container relative size-full overflow-hidden bg-[#f4f3ef] bg-[radial-gradient(#bbb_1px,transparent_1px)] bg-size-[12px_12px] text-[#222] backface-hidden">
      <span className={`${tape} ${edge} top-0`} />
      <span className={`${tape} ${edge} top-[34%]`} />
      <span className={`${tape} ${edge} bottom-0`} />

      <div
        className={`absolute flex flex-col justify-between ${
          left
            ? "inset-x-[9%] top-[5%] bottom-[23%]"
            : "top-[5%] bottom-[5%] left-[23%] right-[6%]"
        }`}
      >
        {list.map((p, i) => (
          <a
            key={p.image}
            href={p.link}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()} // stops the page from turning
            className={`group flex items-center gap-[4cqw] ${
              i % 2 ? "flex-row-reverse text-right" : ""
            }`}
          >
            <img
              src={p.image}
              alt={p.title}
              className="aspect-square w-[36%] rounded-full border border-[#555] object-cover p-[1cqw] transition-transform group-hover:scale-110"
            />
            <span className="flex-1">
              <span className="block border-b border-[#555] text-[5cqw] font-semibold uppercase group-hover:text-[#1f7fd1]">
                {p.title}
              </span>
              <span className="block font-mono text-[3.5cqw]">{p.text}</span>
            </span>
          </a>
        ))}
      </div>

      {left ? (
        <h2 className="absolute bottom-[4%] left-[9%] text-[14cqw] leading-[0.85] font-bold">
          Feat-
          <br />
          ured
        </h2>
      ) : (
        <h2 className="absolute top-1/2 left-[12%] -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[14cqw] font-bold whitespace-nowrap">
          Works
        </h2>
      )}
    </div>
  );
}

export default WorkPage;
