import { useState } from "react";

const EMAIL = "ronisha.shrestha03@gmaiml.com";

function MessagePage() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const send = () => {
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      `Portfolio message from ${name}`,
    )}&body=${encodeURIComponent(message)}`;
  };

  return (
    <div className="@container relative size-full overflow-hidden bg-[#3a2117] backface-hidden">
      {/* Sheet peeking out behind the notepad */}
      <div className="absolute top-[11cqw] right-[12cqw] bottom-[12cqw] left-[6cqw] -rotate-2 rounded-[2cqw] bg-[#c9c5bd]" />

      {/* Notepad */}
      <div
        className="absolute inset-x-[9cqw] top-[8cqw] bottom-[8cqw] flex cursor-auto flex-col gap-[3cqw] rounded-[4cqw] bg-[#fbfaf7] px-[6cqw] pt-[5cqw] pb-[33cqw] text-[#222] shadow-lg"
        onClick={(e) => e.stopPropagation()} // stops the page from turning
      >
        <h2 className="text-center font-serif text-[12cqw] leading-none font-bold">
          message
        </h2>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="border-b border-[#999] text-[4.5cqw] outline-none"
        />

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write me something..."
          className="min-h-0 flex-1 resize-none bg-[repeating-linear-gradient(transparent_0_7cqw,#ccc_7cqw_calc(7cqw+1px))] bg-local text-[4.5cqw] leading-[calc(7cqw+1px)] outline-none"
        />

        <button
          onClick={send}
          disabled={!message.trim()}
          className="cursor-pointer self-end rounded-full bg-[#3a2117] px-[6cqw] py-[1.5cqw] text-[4.5cqw] text-[#f2ebdf] disabled:cursor-default disabled:opacity-30"
        >
          Send
        </button>
      </div>

      {/* Pocket */}
      <div className="pointer-events-none absolute inset-x-[4cqw] bottom-[4cqw] h-[34cqw] rounded-tl-[12cqw] rounded-b-[3cqw] bg-[#4a2c1e] shadow-[0_-5px_14px_rgba(0,0,0,0.45)]">
        <span className="absolute inset-[2.5cqw] rounded-tl-[10cqw] rounded-b-[2cqw] border border-dashed border-[#c9a98a]" />
      </div>
    </div>
  );
}

export default MessagePage;
