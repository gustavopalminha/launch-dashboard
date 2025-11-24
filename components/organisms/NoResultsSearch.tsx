export function NoResultsSearch() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <p className="text-black dark:text-white text-lg font-semibold mb-2">
        Lost in space?
      </p>
      <p className="text-sm text-center w-32" style={{ color: 'var(--app-no-results-text)' }}>
        Try searching with different terms.
      </p>
    </div>
  );
}
