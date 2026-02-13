export function Footer() {
  return (
    <footer className="bg-[#0a0f1e] px-4 py-8 sm:px-6 lg:px-8">
      <p className="text-center text-sm text-slate-400/60">
        &copy; {new Date().getFullYear()} SnipStash. All rights reserved.
      </p>
    </footer>
  );
}
