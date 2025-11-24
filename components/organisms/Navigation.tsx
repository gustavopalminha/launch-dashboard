import Link from 'next/link';
import { ThemeToggle } from '../molecules/ThemeToggle';

export const Navigation = () => {
  return (
    <nav className="border-b bg-white dark:bg-black">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-3xl font-bold flex items-center gap-1">SpaceX<sup className="text-xs">®</sup></h1>
          <div className="flex items-center h-full">
            <Link href="/" className="h-full flex items-center px-4 border-t-1 border-transparent hover:border-black dark:hover:border-white transition-colors duration-200">
              Launches
            </Link>
            <Link href="/favorites" className="h-full flex items-center px-4 border-t-1 border-transparent hover:border-black dark:hover:border-white transition-colors duration-200">
              Favorites
            </Link>
            <div className="pl-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
