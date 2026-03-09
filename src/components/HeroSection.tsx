import { useState, useEffect } from 'react';
import { ChevronDown, FlaskConical, Users, BookOpen, TrendingUp } from 'lucide-react';

const HeroSection = () => {
  const [counters, setCounters] = useState({
    faculty: 0,
    students: 0,
    publications: 0,
    placements: 0
  });

  useEffect(() => {
    const targets = {
      faculty: 10,
      students: 200,
      publications: 200,
      placements: 95
    };

    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;

    const timer = setInterval(() => {
      setCounters((prev) => {
        const newCounters = { ...prev };
        let allComplete = true;

        Object.keys(targets).forEach((key) => {
          const target = targets[key as keyof typeof targets];
          const current = prev[key as keyof typeof prev];
          if (current < target) {
            allComplete = false;
            const increment = Math.ceil((target - current) / 10);
            newCounters[key as keyof typeof newCounters] = Math.min(current + increment, target);
          }
        });

        if (allComplete) {
          clearInterval(timer);
        }

        return newCounters;
      });
    }, interval);

    return () => clearInterval(timer);
  }, []);

  const scrollToNext = () => {
    const element = document.getElementById('faculty');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const stats = [
    { icon: Users, label: 'Faculty Members', value: counters.faculty, suffix: '+' },
    { icon: BookOpen, label: 'Alumni', value: counters.students, suffix: '+' },
    { icon: FlaskConical, label: 'Research Papers', value: counters.publications, suffix: '+' },
    { icon: TrendingUp, label: 'Placement Rate', value: counters.placements, suffix: '%' }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900 overflow-hidden pt-20"
    >
      <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=1920')] bg-cover bg-center opacity-10"></div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-900/50 to-blue-900"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center animate-fade-in">
          <div className="inline-block mb-6">
            <div className="flex items-center justify-center space-x-3 bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full border border-white/20">
              <FlaskConical className="text-blue-300" size={24} />
              <span className="text-white font-medium">Est. 2015 - First in Private Colleges</span>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Pharmaceutical
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-cyan-300">
              Engineering
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto font-light">
            Bridging Chemical Engineering & Pharmaceutical Science
          </p>

          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-lg text-blue-50 leading-relaxed mb-6">
              An interdisciplinary B.Tech program combining core Chemical Engineering with Pharmaceutical Science and Technology.
              We prepare engineers for pharmaceutical, bulk drug, chemical, food, dairy, cosmetic, and healthcare industries.
            </p>
            <p className="text-base text-blue-200 leading-relaxed">
              Our curriculum focuses on product conception, design, manufacturing scaling, regulatory compliance,
              and quality assurance—ensuring patient safety and environmental protection.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="text-blue-300 mx-auto mb-3" size={32} />
                  <div className="text-4xl font-bold text-white mb-2">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-sm text-blue-200">{stat.label}</div>
                </div>
              );
            })}
          </div>

          <button
            onClick={scrollToNext}
            className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
          >
            Learn More
          </button>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce"
      >
        <ChevronDown size={40} />
      </button>
    </section>
  );
};

export default HeroSection;
