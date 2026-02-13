export default function DashboardStat({ icon: Icon, value, label }) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 text-sm">
      <Icon className="h-4 w-4 text-accent" />
      <span className="font-semibold text-foreground">{value}</span>
      <span className="text-muted-foreground">{label}</span>
    </div>
  );
}
