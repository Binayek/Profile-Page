import Image from 'next/image';
import type { Metadata } from 'next';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Binayek Banstola, a computer engineering student from Nepal interested in software development and technology.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Binayek Banstola',
    description:
      'Learn about Binayek Banstola, a computer engineering student from Nepal interested in software development and technology.',
    url: '/about',
    type: 'profile',
    images: ['/opengraph-image'],
  },
};

const skills = [
  'Computer Engineering', 'Full-Stack Development', 'Backend Development', 'Frontend Development',
  'REST API Development','SQL','JavaScript','TypeScript',
  'Node.js', 'React', 'Git & GitHub', 'Data Structures & Algorithms', 'Object-Oriented Programming','DevOps Fundamentals',
  'System Design Fundamentals','AI Fundamentals', 'Workflow Automation',
];

const experience = [
  {
    role: 'No experience yet',
    company: 'WRC',
    duration: 'Aug 2024 - Present',
    description:
      'Learning and exploring various technologies, frameworks, and tools to enhance my skills and knowledge in the field of computer engineering.',
  },
  
];


export default function AboutPage() {
  return (
    <main className="container max-w-4xl py-12 md:py-20 mx-auto">
      <section className="flex flex-col items-center text-center">
        <Image
          src="/profile.webp"
          alt="Binayek"
          width={128}
          height={128}
          className="h-32 w-32 rounded-full object-cover"
          priority
        />
        <h1 className="mt-6 text-4xl font-bold">Binayek Banstola</h1>
        <p className="mt-2 text-lg text-muted-foreground">Computer Engineering Student</p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-center">About Me</h2>
        <div className="mt-4 text-muted-foreground max-w-3xl mx-auto text-left">
          <p>
            Hey, I am Binayek, a computer engineering student from Nepal, with a strong passion for technology and innovation.
          </p>
          <p className="mt-4">
            I'm always passionate about core computer science domains — including databases, networking, operating systems, and data structures & algorithms. Across different projects, I am contiuously learning and applying these concepts to build scalable, efficient, and robust systems. I enjoy exploring how different technologies work together to create seamless user experiences and solve real-world problems.
          </p>
          <p className="mt-4">
            I love to explore the latest tech trends, including AI and quantum computing, and I am exploring these technologies to understand their potential and implications for the future.
          </p>
          <p className="mt-4">
            I combine curiosity, 'learn, unlearn, and unlearn' concept, and creativity to build innovative solutions that make a difference. I am always looking for new challenges and opportunities to grow as a developer and contribute to the tech community.
          </p>
          <p className="mt-4">
            Thank you for considering my profile. 
          </p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-center">My Skills</h2>
        <div className="mt-4 flex flex-wrap gap-2 justify-center max-w-3xl mx-auto">
          {skills.map((skill) => (
            <Badge key={skill} variant="secondary">{skill}</Badge>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold tracking-tight text-center">Work Experience</h2>
        <div className="mt-4 space-y-8 max-w-3xl mx-auto">
          {experience.map((job) => (
            <Card key={job.company}>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{job.role}</CardTitle>
                  <p className="text-sm text-muted-foreground">{job.duration}</p>
                </div>
                <p className="text-md font-medium text-muted-foreground">{job.company}</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{job.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}