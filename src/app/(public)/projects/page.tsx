import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink, Github } from 'lucide-react';
import type { Metadata } from 'next';
import Pagination from '@/components/shared/Pagination';
import { getPageNumber, ITEMS_PER_PAGE } from '@/lib/utils/pagination';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const { page } = await searchParams;
  const currentPage = getPageNumber(page, Number.MAX_SAFE_INTEGER);
  const title = currentPage > 1 ? `Projects — Page ${currentPage}` : 'Projects';
  const description =
    "Explore Binayek Banstola's software development projects and the technologies behind them.";
  const canonical =
    currentPage > 1 ? `/projects?page=${currentPage}` : '/projects';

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

interface Project {
  id: string;
  title: string;
  description: string;
  features: string;
  technologies: string;
  liveLink?: string;
  githubLink?: string;
  thumbnail?: string;
}

async function getProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/v1/projects`, {
      cache: 'no-store' // Disable caching to see fresh data
    });
    if (!res.ok) {
      return [];
    }
    const data = await res.json();
    return data.data;
  } catch (error) {
    console.error('Failed to fetch projects:', error);
    return [];
  }
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const projects = await getProjects();
  const { page: requestedPage } = await searchParams;
  const totalPages = Math.ceil(projects.length / ITEMS_PER_PAGE);
  const currentPage = getPageNumber(requestedPage, totalPages);
  const pageProjects = projects.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE,
  );

  return (
    <main className="container py-12 md:py-20 mx-auto">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">My Projects</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Here are some of the projects I've worked on. Feel free to explore them.
        </p>
      </section>

      <section className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 justify-center max-w-6xl mx-auto">
        {pageProjects.length > 0 ? (
          pageProjects.map((project, index) => {
            // Parse features and technologies safely
            let techList: string[] = [];
            
            try {
              if (typeof project.technologies === 'string') {
                techList = project.technologies
                  .split(/[,;]/)
                  .map(t => t.trim())
                  .filter(Boolean);
              } else if (Array.isArray(project.technologies)) {
                techList = project.technologies
                  .map(tech => String(tech).trim())
                  .filter(Boolean);
              }
            } catch (error) {
              techList = [];
            }

            return (
              <Card key={project.id} className="flex min-w-0 flex-col group overflow-hidden">
                <Link href={`/projects/${project.id}`}>
                  <CardHeader className="cursor-pointer">
                    {project.thumbnail && (
                      <div className="aspect-video relative overflow-hidden rounded-t-lg">
                        <Image
                          src={project.thumbnail}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform group-hover:scale-105"
                        />
                      </div>
                    )}
                  </CardHeader>
                </Link>

                <Link href={`/projects/${project.id}`} className="min-w-0 flex-grow">
                  <CardContent className="min-w-0 cursor-pointer">
                    <CardTitle className="mb-2 text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                      {project.description}
                    </p>
                    <div className="flex min-w-0 flex-wrap gap-2 overflow-hidden">
                      {techList.slice(0, 3).map((tech, index) => (
                        <Badge
                          key={`${tech}-${index}`}
                          variant="secondary"
                          className="min-w-0 max-w-full truncate"
                          title={tech}
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Link>

                <CardFooter className="flex gap-2">
                  {project.githubLink && (
                    <Button variant="outline" size="sm" asChild className="flex-1">
                      <Link href={project.githubLink} target="_blank" rel="noopener noreferrer">
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Link>
                    </Button>
                  )}
                  {project.liveLink && (
                    <Button size="sm" asChild className="flex-1">
                      <Link href={project.liveLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live
                      </Link>
                    </Button>
                  )}
                  <Button variant="secondary" size="sm" asChild className="flex-1">
                    <Link href={`/projects/${project.id}`}>Details</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })
        ) : (
          <p className="md:col-span-2 lg:col-span-3 text-center text-muted-foreground">
            No projects found.
          </p>
        )}
      </section>
      <Pagination
        basePath="/projects"
        currentPage={currentPage}
        totalPages={totalPages}
      />
    </main>
  );
}