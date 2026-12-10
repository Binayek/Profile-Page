import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import type { Metadata } from 'next';
import Pagination from '@/components/shared/Pagination';
import { getPageNumber, ITEMS_PER_PAGE } from '@/lib/utils/pagination';

interface Blog {
  id: string;
  title: string;
  content: string;
  thumbnail?: string; // thumbnail is optional
  createdAt: string;
}

async function getBlogs(): Promise<Blog[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/blogs`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error('Failed to fetch blogs:', error);
    return [];
  }
}

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = getPageNumber(page, Number.MAX_SAFE_INTEGER);
  const title = currentPage > 1 ? `Blog — Page ${currentPage}` : 'Blog';
  const description =
    "Read articles and thoughts on technology by Binayek Banstola.";
  const canonical = currentPage > 1 ? `/blogs?page=${currentPage}` : '/blogs';

  return {
    title,
    description,
    alternates: {
      canonical,
    },
    openGraph: {
      title: `${title} | Binayek Banstola`,
      description,
      url: canonical,
      type: 'website',
      images: ['/opengraph-image'],
    },
  };
}

export default async function BlogsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const blogs = await getBlogs();
  const { page: requestedPage } = await searchParams;
  const totalPages = Math.ceil(blogs.length / ITEMS_PER_PAGE);
  const currentPage = getPageNumber(requestedPage, totalPages);
  const pageBlogs = blogs.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <main className="container py-12 md:py-20 mx-auto">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">From the Blog</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Welcome to my blog. Here are some of my thoughts and articles.
        </p>
      </section>

      <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {pageBlogs.length > 0 ? (
          pageBlogs.map((blog) => (
            <Link href={`/blogs/${blog.id}`} key={blog.id}>
              <Card className="h-full transition-transform hover:scale-105 flex flex-col">
                {blog.thumbnail && (
                  <div className="aspect-video relative overflow-hidden rounded-t-lg">
                    <Image
                      src={blog.thumbnail}
                      alt={blog.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <CardHeader>
                  <CardTitle>{blog.title}</CardTitle>
                  <CardDescription>
                    {new Date(blog.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric', month: 'long', day: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div
                    className="text-sm text-muted-foreground line-clamp-3"
                    dangerouslySetInnerHTML={{ __html: blog.content.substring(0, 150) + '...' }}
                  />
                </CardContent>
              </Card>
            </Link>
          ))
        ) : (
          <p className="md:col-span-2 lg:col-span-3 text-center text-muted-foreground">
            No blog posts found.
          </p>
        )}
      </section>
      <Pagination
        basePath="/blogs"
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </main>
  );
}