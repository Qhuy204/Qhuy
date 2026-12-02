const items = [
  {
    title: "1. Personal information collected",
    text: "When you submit an inquiry or survey, Atlas collects your name, organization, contact details (phone · email) and message.",
  },
  {
    title: "2. Purpose of collection and use",
    text: "Used to respond to inquiries, prepare proposals, and analyze surveys to improve our services.",
  },
  {
    title: "3. Retention period",
    text: "Destroyed without delay once the purpose is achieved. Where retention is required by law, it is kept for the required period.",
  },
  {
    title: "4. Outsourcing of processing",
    text: "Form submissions may be processed by a hosting or email provider acting on our behalf; any such processors are listed in this policy.",
  },
  {
    title: "5. Rights of data subjects",
    text: "Data subjects may request access, correction, deletion or suspension of processing of their personal information at any time.",
  },
  { title: "6. Privacy officer", text: "Atlas Urban Systems · privacy@atlas-urban.example · +1 (555) 014-2200" },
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
