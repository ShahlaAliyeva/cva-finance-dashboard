function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto max-w-6xl space-y-4">
      <h1 className="text-2xl font-bold text-foreground md:text-3xl">{title}</h1>
      <p className="text-sm text-foreground/60">This section will be built next.</p>
    </div>
  );
}

export default function RecurringBillsPage() {
  return <PlaceholderPage title="Recurring Bills" />;
}
