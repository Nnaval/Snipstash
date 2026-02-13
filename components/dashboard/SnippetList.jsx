import SnippetCard from "./SnippetCard";
import EmptyState from "./EmptyState";

export default function SnippetList({ snippets }) {
  if (snippets.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {snippets.map((snippet) => (
        <SnippetCard key={snippet.id} snippet={snippet} />
      ))}
    </div>
  );
}
