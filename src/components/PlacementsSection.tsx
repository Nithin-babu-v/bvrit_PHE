import { Building2, Briefcase, TrendingUp, Award, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const PlacementsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const companies = [
    { name: "Dr. Reddy's", logo: 'DR' },
    { name: 'Aurobindo Pharma', logo: 'AP' },
    { name: 'Cipla', logo: 'CI' },
    { name: 'Granules India', logo: 'GI' },
    { name: 'Sun Pharma', logo: 'SP' },
    { name: 'Lupin', logo: 'LU' }
  ];

  const stats = [
    { value: 95, label: 'Placement Rate', suffix: '%', color: 'bg-green-500' },
    { value: 85, label: 'Internship Success', suffix: '%', color: 'bg-blue-500' },
    { value: 90, label: 'Industry Projects', suffix: '%', color: 'bg-purple-500' },
    { value: 88, label: 'Alumni Satisfaction', suffix: '%', color: 'bg-orange-500' }
  ];

  const features = [
    {
      icon: Briefcase,
      title: 'Placement Assistance',
      description: 'Dedicated placement cell with strong industry connections and comprehensive training programs.'
    },
    {
      icon: TrendingUp,
      title: 'Internship Opportunities',
      description: 'Hands-on experience at leading pharmaceutical companies through our industry partnerships.'
    },
    {
      icon: Building2,
      title: 'Industry Collaborations',
      description: 'Strategic partnerships with major pharmaceutical companies for projects and recruitment.'
    },
    {
      icon: Award,
      title: 'Career Development',
      description: 'Soft skills training, mock interviews, and resume building workshops for career readiness.'
    }
  ];

  const handleDownloadPDF = async () => {
    try {
      setIsDownloading(true);
      const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
      const apiUrl = `${supabaseUrl}/functions/v1/generate-placement-pdf`;

      const response = await fetch(apiUrl);

      if (!response.ok) {
        throw new Error('Failed to generate placement statistics');
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `BVRIT_Placement_Statistics_${new Date().getFullYear()}.html`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading placement statistics:', error);
      alert('Failed to download placement statistics. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section id="placements" ref={sectionRef} className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Placements & Career Support
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Empowering students with opportunities in leading pharmaceutical and biotech companies
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border-2 border-gray-100 hover:border-blue-200 transition-all duration-300 hover:shadow-xl"
            >
              <div className="relative h-2 bg-gray-200 rounded-full mb-4 overflow-hidden">
                <div
                  className={`absolute top-0 left-0 h-full ${stat.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: isVisible ? `${stat.value}%` : '0%' }}
                ></div>
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {isVisible ? stat.value : 0}{stat.suffix}
              </div>
              <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Our Recruiting Partners
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {companies.map((company, index) => (
              <div
                key={index}
                className="bg-white rounded-xl border-2 border-gray-100 p-6 flex flex-col items-center justify-center hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-lg flex items-center justify-center mb-3 shadow-lg">
                  <span className="text-white font-bold text-lg">{company.logo}</span>
                </div>
                <p className="text-center text-sm font-semibold text-gray-700">{company.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-blue-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <Icon className="text-white" size={28} />
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h4>
                <p className="text-gray-700 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-8 md:p-12 text-white shadow-2xl">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-3xl font-bold mb-4">Ready to Launch Your Career?</h3>
            <p className="text-xl text-blue-100 mb-8">
              Join our program and gain access to exclusive placement opportunities with top pharmaceutical companies
            </p>
            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all duration-300 hover:scale-105 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center space-x-2"
            >
              {isDownloading ? (
                <>
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Download size={20} />
                  <span>View Placement Statistics</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PlacementsSection;
