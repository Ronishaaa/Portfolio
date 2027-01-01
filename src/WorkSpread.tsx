type Item = {
  id: string;
  title: string;
  subtitle?: string;
  text: string;
  imageFirst: boolean;
};

const pages: Record<"left" | "right", Item[]> = {
  left: [
    {
      id: "fashion",
      title: "Fashion Portfolio",
      subtitle: "Pareidolia & Cubism",
      text: "This is a project I did while taking a short course at UAL",
      imageFirst: true,
    },
    {
      id: "highlight",
      title: '"Highlight Yourself"',
      text: "While doing an MA in Content Creation at Nottingham Trent University, I came to the realisation that I needed to push myself and try something new.\nThat’s why I created this CGI project.",
      imageFirst: false,
    },
    {
      id: "podcast",
      title: "The Podcast Show 2025",
      text: "I had the amazing opportunity to take part in a world-renowned international podcasting event held in London.",
      imageFirst: true,
    },
  ],
  right: [
    {
      id: "koc",
      title: "KOC Viet Nam",
      text: "At the end of the contest, I placed in the top 10, which I am really proud of.\nIt was a worthwhile experience for me since I gained a lot of knowledge that will help me become an outstanding content creator.",
      imageFirst: true,
    },
    {
      id: "showcase",
      title: "Schannel Showcase 2024",
      text: "It was such an amazing experience to step out of my comfort zone and perform in a huge stage.",
      imageFirst: false,
    },
    {
      id: "costume",
      title: "Vietnamese Traditional Costume",
      text: "The purpose of this series on my TikTok channel is to educate people about traditional Vietnamese attire.",
      imageFirst: true,
    },
  ],
};

const fonts =
  "@import url('https://fonts.googleapis.com/css2?family=Caveat&family=Instrument+Serif&display=swap');";

export default function WorkSpread({
  side,
  onHoverImage,
}: {
  side: "left" | "right";
  onHoverImage: (src: string | null) => void;
}) {
  return (
    <div className="@container size-full">
      <style>{fonts}</style>
      <div className="grid size-full grid-rows-3 gap-[3cqw] p-[5cqw] text-[#4a2d1f]">
        {pages[side].map((item) => {
          const src = `https://picsum.photos/seed/${item.id}/600/700`;
          return (
            <article
              key={item.id}
              className="flex min-h-0 items-center gap-[3cqw]"
            >
              <img
                src={src}
                alt={item.title}
                onMouseEnter={() => onHoverImage(src)}
                className={`max-h-full min-h-0 w-[52%] object-contain drop-shadow-md ${
                  item.imageFirst ? "" : "order-last"
                }`}
              />
              <div className="min-w-0 flex-1 text-center">
                <h3 className="bg-[#e9e4c6] font-['Instrument_Serif',serif] text-[6cqw] leading-none">
                  {item.title}
                </h3>
                <p className="mt-[1.5cqw] whitespace-pre-line font-['Caveat',cursive] text-[4.3cqw] leading-[1.1]">
                  {item.subtitle && (
                    <span className="block">{item.subtitle}</span>
                  )}
                  {item.text}
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
