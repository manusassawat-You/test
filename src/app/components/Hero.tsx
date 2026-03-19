import { Github, Linkedin, Mail, FileDown } from 'lucide-react';
import profileImage from 'figma:asset/87967ca62284a238dc83fa415973f6676fb18ab8.png';

export function Hero() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-16 md:py-24">
      <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Profile Image */}
        <div className="flex-shrink-0">
          <div className="w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-gray-100">
            <img 
              src={profileImage} 
              alt="Sasawat Sakharet"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl mb-3">
            Sasawat Sakharet
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-6">
            Junior Developer (Frontend / Backend / Fullstack)
          </p>
          
          <p className="text-base md:text-lg text-gray-700 leading-relaxed mb-8 max-w-2xl">
            Motivated Junior Developer with hands-on experience in building fullstack web applications using modern technologies. 
            Skilled in both frontend and backend development, with a strong focus on writing clean, scalable, and maintainable code. 
            Passionate about continuous learning and improving real-world problem-solving skills.
          </p>

          {/* CTA Links */}
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a 
              href="https://github.com/your-username" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
            >
              <Github className="w-5 h-5" />
              GitHub
            </a>
            <a 
              href="https://linkedin.com/in/your-profile" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
            <a 
              href="mailto:your-email@example.com"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Mail className="w-5 h-5" />
              Contact
            </a>
            <a 
              href="#"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-colors"
            >
              <FileDown className="w-5 h-5" />
              Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
