import { Mail, Phone, Github, Linkedin, Globe } from 'lucide-react';

export function Contact() {
  const contactMethods = [
    {
      icon: Mail,
      label: 'Email',
      value: 'your-email@example.com',
      href: 'mailto:your-email@example.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '0XXXXXXXXX',
      href: 'tel:0XXXXXXXXX'
    },
    {
      icon: Github,
      label: 'GitHub',
      value: 'github.com/your-username',
      href: 'https://github.com/your-username'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'linkedin.com/in/your-profile',
      href: 'https://linkedin.com/in/your-profile'
    },
    {
      icon: Globe,
      label: 'Portfolio',
      value: 'your-portfolio.com',
      href: 'https://your-portfolio.com'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4">
            Get In Touch
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {contactMethods.map((method) => {
            const Icon = method.icon;
            return (
              <a
                key={method.label}
                href={method.href}
                target={method.href.startsWith('http') ? '_blank' : undefined}
                rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="flex items-center gap-4 p-6 border-2 border-gray-200 rounded-lg hover:border-gray-400 hover:shadow-md transition-all group"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-gray-900 transition-colors">
                  <Icon className="w-6 h-6 text-gray-600 group-hover:text-white transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-gray-500 mb-1">
                    {method.label}
                  </div>
                  <div className="text-gray-900 truncate">
                    {method.value}
                  </div>
                </div>
              </a>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-500 text-sm">
          <p>© 2026 Sasawat Sakharet. Built with React & Tailwind CSS.</p>
        </div>
      </div>
    </section>
  );
}
