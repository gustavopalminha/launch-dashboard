interface PageLayoutProps {
  header: React.ReactNode;
  search?: React.ReactNode;
  children: React.ReactNode;
}

export function PageLayout({ header, search, children }: PageLayoutProps) {
  return (
    <>
      {header}
      {search}
      <div className="bg-neutral-100 dark:bg-neutral-900 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          {children}
        </div>
      </div>
    </>
  );
}
