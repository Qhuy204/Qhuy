const items = [
  {
    title: "Article 1 (Purpose)",
    text: "These terms set out the conditions for using the website operated by Atlas Urban Systems, Inc. (“Atlas”).",
  },
  {
    title: "Article 2 (Copyright)",
    text: "Rights to the website’s content (text, images, videos, 3D models) belong to Atlas or their respective owners and may not be copied or distributed without permission.",
  },
  {
    title: "Article 3 (Limitation of Liability)",
    text: "Information on the website is for general guidance only; specific contractual terms are governed by separate agreements.",
  },
];

export default function Content() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="wrap max-w-4xl space-y-10">
        <p className="rounded-xl bg-surface p-4 text-[14px] text-muted">
          Sample text for a fictional portfolio site — not a real legal document.
        </p>
        {items.map((item, i) => (
          <div key={i}>
            <h2 className="text-[20px] font-bold">{item.title}</h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink-2">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
