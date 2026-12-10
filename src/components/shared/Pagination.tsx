import Link from "next/link";
import { Button } from "@/components/ui/button";

interface PaginationProps {
  basePath: string;
  currentPage: number;
  totalPages: number;
}

function getPageHref(basePath: string, page: number) {
  return page === 1 ? basePath : `${basePath}?page=${page}`;
}

export default function Pagination({
  basePath,
  currentPage,
  totalPages,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex items-center justify-center gap-4"
    >
      <Button
        asChild
        variant="outline"
        size="sm"
        aria-disabled={currentPage === 1}
        className={currentPage === 1 ? "pointer-events-none opacity-50" : ""}
      >
        <Link
          href={getPageHref(basePath, Math.max(1, currentPage - 1))}
          aria-label="Go to previous page"
          tabIndex={currentPage === 1 ? -1 : undefined}
        >
          Previous
        </Link>
      </Button>
      <span className="text-sm text-muted-foreground" aria-live="polite">
        Page {currentPage} of {totalPages}
      </span>
      <Button
        asChild
        variant="outline"
        size="sm"
        aria-disabled={currentPage === totalPages}
        className={
          currentPage === totalPages ? "pointer-events-none opacity-50" : ""
        }
      >
        <Link
          href={getPageHref(basePath, Math.min(totalPages, currentPage + 1))}
          aria-label="Go to next page"
          tabIndex={currentPage === totalPages ? -1 : undefined}
        >
          Next
        </Link>
      </Button>
    </nav>
  );
}
