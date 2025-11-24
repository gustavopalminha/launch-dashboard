export function NoResultsFavorites() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <p className="text-black dark:text-white text-lg font-semibold mb-2">
        This space looks empty.
      </p>
      <p className="text-sm text-center w-32" style={{ color: 'var(--app-no-results-text)' }}>
        Time to explore some launches!
      </p>
    </div>
  );
}
