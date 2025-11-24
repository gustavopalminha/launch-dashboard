type PageHeaderProps = {
  totalLaunches: number;
  title?: string;
  description?: string;
  loading?: boolean;
  showCounter?: boolean;
}

export const PageHeader = ({ totalLaunches, title = "Making life Multiplanetary", description = "To revolutionize space technology, with the ultimate goal of enabling people to live on other planets.", loading = false, showCounter = true }: PageHeaderProps) => {
  return (
    <div className="bg-white dark:bg-black">
      <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between">
        <div className="w-sm">
          <h1 className="text-6xl font-bold mb-2">{title}</h1>
          <p className={`text-sm ${showCounter ? 'w-[380px]' : ''} text-gray-600 dark:text-white`}>
            {description}
          </p>
        </div>
        {showCounter && (
          <div className="flex items-center gap-4">
            <h2 className="text-6xl font-bold border-l-1 pl-4" style={{ color: 'var(--app-counter-primary)', borderColor: 'var(--app-counter-primary)' }}>
              {loading ? '...' : totalLaunches}
            </h2>
            <div className="text-black dark:text-white text-sm">
              TOTAL LAUNCHES
            </div>
          </div>
        )}
      </div>
      </div>
    </div>
  );
}
