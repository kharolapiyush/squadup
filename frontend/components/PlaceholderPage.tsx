// One shared "coming soon" layout so every placeholder page stays tiny.
export default function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-extrabold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted">{description}</p>
      <div className="mt-8 rounded-2xl border border-dashed border-line bg-card p-10 text-center text-muted">
        This page is a placeholder. The real feature will be built in a later week.
      </div>
    </div>
  );
}
