/** Section heading: a tilted sticker label over a big serif title. */
export default function SectionHeading({
  label,
  title,
  note,
  color = "bg-sun",
}: {
  label: string;
  title: React.ReactNode;
  note?: string;
  color?: string;
}) {
  return (
    <header className="mb-10 flex flex-col items-start gap-5 md:mb-12">
      <span className={`sticker -rotate-3 ${color}`}>{label}</span>
      <h2 className="font-serif text-[clamp(3rem,7.5vw,6rem)] leading-[0.92] tracking-tight text-ink">
        {title}
      </h2>
      {note && <p className="text-[15px] text-muted">{note}</p>}
    </header>
  );
}
