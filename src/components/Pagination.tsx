import Link from 'next/link';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  basePath: string;
}

export function Pagination({ totalPages, currentPage, basePath }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="pagination" className="mt-12 flex items-center justify-center gap-2">
      {currentPage > 1 && (
        <Link href={`${basePath}?page=${currentPage - 1}`} className={cn(buttonVariants({ variant: 'outline', size: 'icon' }))}>
          <ChevronLeft className="h-4 w-4" />
          <span className="sr-only">Previous Page</span>
        </Link>
      )}

      {pageNumbers.map((page) => (
        <Link
          key={page}
          href={`${basePath}?page=${page}`}
          className={cn(
            buttonVariants({ variant: currentPage === page ? 'default' : 'outline' }),
            currentPage === page ? 'pointer-events-none' : ''
          )}
        >
          {page}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link href={`${basePath}?page=${currentPage + 1}`} className={cn(buttonVariants({ variant: 'outline', size: 'icon' }))}>
          <ChevronRight className="h-4 w-4" />
          <span className="sr-only">Next Page</span>
        </Link>
      )}
    </nav>
  );
}
