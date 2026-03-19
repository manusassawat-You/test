export function TechnicalSkills() {
  const skillCategories = [
    {
      category: 'Programming Languages',
      skills: ['JavaScript (ES6+)', 'TypeScript']
    },
    {
      category: 'Frontend',
      skills: ['React', 'Next.js', 'Tailwind CSS']
    },
    {
      category: 'Backend',
      skills: ['Node.js', 'NestJS']
    },
    {
      category: 'Database',
      skills: ['PostgreSQL', 'Prisma ORM']
    },
    {
      category: 'Tools',
      skills: ['Git / GitHub', 'Postman', 'VS Code']
    },
    {
      category: 'Framework / Methodology',
      skills: ['REST API', 'MVC Architecture', 'Agile (basic understanding)']
    }
  ];

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl mb-10 text-center">
          Technical Skills
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category) => (
            <div 
              key={category.category}
              className="bg-white rounded-lg p-6 border border-gray-200"
            >
              <h3 className="text-sm uppercase tracking-wide text-gray-500 mb-4">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span 
                    key={skill}
                    className="inline-block px-3 py-1.5 bg-gray-100 text-gray-800 text-sm rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
