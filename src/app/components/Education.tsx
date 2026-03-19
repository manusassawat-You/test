import { GraduationCap, BookOpen } from 'lucide-react';

export function Education() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl mb-10 text-center">
          Education
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* University */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm uppercase tracking-wide text-gray-500 mb-2">
                  University
                </h3>
                <p className="text-lg mb-1">
                  [Your University Name]
                </p>
                <p className="text-gray-600 mb-1">
                  [Your Major]
                </p>
                <p className="text-sm text-gray-500">
                  Graduation Year: [Year]
                </p>
              </div>
            </div>
          </div>

          {/* Additional Courses */}
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-6 h-6 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-sm uppercase tracking-wide text-gray-500 mb-2">
                  Additional Courses
                </h3>
                <ul className="space-y-2">
                  <li className="text-gray-700 flex items-start gap-2">
                    <span className="text-gray-400 mt-1">•</span>
                    <span>Fullstack Web Development (Self-learning / Online courses)</span>
                  </li>
                  <li className="text-gray-700 flex items-start gap-2">
                    <span className="text-gray-400 mt-1">•</span>
                    <span>JavaScript & TypeScript Advanced Concepts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
