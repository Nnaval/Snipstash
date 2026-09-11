export default function DashboardStat({ icon: Icon, value, label }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-2 text-base">
      <Icon className="h-5 w-5 text-accent" />
      <span className="font-semibold text-foreground">{value}</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
