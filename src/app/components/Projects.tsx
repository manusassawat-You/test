import { ExternalLink, Github } from 'lucide-react';

interface Project {
  name: string;
  description: string;
  techStack: string;
  role: string;
  problemsSolved: string[];
  results: string[];
  githubUrl: string;
}

export function Projects() {
  const projects: Project[] = [
    {
      name: 'Coffee Shop Ordering System',
      description: 'A fullstack web application for ordering coffee online with authentication, cart system, and checkout process.',
      techStack: 'Next.js, NestJS, Prisma, PostgreSQL, Tailwind CSS',
      role: 'Fullstack Developer (Individual Project)',
      problemsSolved: [
        'Designed authentication system using JWT',
        'Managed global state for cart system',
        'Handled API communication between frontend and backend'
      ],
      results: [
        'Successfully built a working end-to-end system',
        'Improved understanding of fullstack architecture and API design'
      ],
      githubUrl: 'https://github.com/your-username/coffee-shop'
    },
    {
      name: 'E-Commerce Cart System',
      description: 'A shopping cart feature with dynamic product management and real-time updates.',
      techStack: 'React, Next.js, TypeScript',
      role: 'Frontend Developer',
      problemsSolved: [
        'Implemented dynamic state updates for cart items',
        'Fixed issues related to undefined data and rendering errors'
      ],
      results: [
        'Smooth and responsive user experience',
        'Reduced UI bugs and improved data handling'
      ],
      githubUrl: 'https://github.com/your-username/cart-system'
    },
    {
      name: 'Authentication System (JWT)',
      description: 'Backend system for user authentication and authorization.',
      techStack: 'NestJS, Prisma, PostgreSQL',
      role: 'Backend Developer',
      problemsSolved: [
        'Implemented secure login/register system',
        'Managed token storage and route protection using guards'
      ],
      results: [
        'Secure and reusable authentication module',
        'Deeper understanding of backend security concepts'
      ],
      githubUrl: 'https://github.com/your-username/auth-system'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">
            Featured Projects
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Real-world applications built with modern tech stacks, demonstrating fullstack development capabilities
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <article 
              key={project.name}
              className="border-2 border-gray-200 rounded-xl p-8 hover:border-gray-300 hover:shadow-lg transition-all"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div className="flex-1">
                  <h3 className="text-2xl mb-2">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 mb-3">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-sm text-gray-500">Tech Stack:</span>
                    <span className="text-sm text-gray-700">{project.techStack}</span>
                  </div>
                </div>
                
                {/* Links */}
                <div className="flex gap-3 flex-shrink-0">
                  <a 
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors text-sm"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                  <a 
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors text-sm"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Demo
                  </a>
                </div>
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Role */}
                <div className="bg-gray-50 rounded-lg p-5">
                  <h4 className="text-sm uppercase tracking-wide text-gray-500 mb-3">
                    Role
                  </h4>
                  <p className="text-gray-800">
                    {project.role}
                  </p>
                </div>

                {/* Problems Solved */}
                <div className="bg-gray-50 rounded-lg p-5">
                  <h4 className="text-sm uppercase tracking-wide text-gray-500 mb-3">
                    Problems Solved
                  </h4>
                  <ul className="space-y-2">
                    {project.problemsSolved.map((problem) => (
                      <li key={problem} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-gray-400 mt-1">•</span>
                        <span>{problem}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Results */}
                <div className="bg-gray-50 rounded-lg p-5">
                  <h4 className="text-sm uppercase tracking-wide text-gray-500 mb-3">
                    Result / Impact
                  </h4>
                  <ul className="space-y-2">
                    {project.results.map((result) => (
                      <li key={result} className="text-sm text-gray-700 flex items-start gap-2">
                        <span className="text-gray-400 mt-1">•</span>
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
