import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const AlumniSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      name: 'Rahul Verma',
      batch: '2019',
      company: 'Dr. Reddy\'s Laboratories',
      position: 'Senior Process Engineer',
      image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=400',
      testimonial: 'The Pharmaceutical Engineering program at BVRIT provided me with a strong foundation in both chemical engineering and pharmaceutical sciences. The hands-on experience and industry exposure prepared me well for my career in process engineering.'
    },
    {
      name: 'Sneha Patel',
      batch: '2020',
      company: 'Cipla Pharmaceuticals',
      position: 'Quality Assurance Manager',
      image: 'https://images.pexels.com/photos/3756681/pexels-photo-3756681.jpeg?auto=compress&cs=tinysrgb&w=400',
      testimonial: 'The interdisciplinary approach of this program is unique. Faculty members are extremely supportive, and the curriculum is well-aligned with industry requirements. I credit my success to the solid education I received here.'
    },
    {
      name: 'Aditya Kumar',
      batch: '2018',
      company: 'Aurobindo Pharma',
      position: 'R&D Scientist',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      testimonial: 'The research opportunities and lab facilities at BVRIT are excellent. The program encouraged innovation and critical thinking, which has been invaluable in my role in pharmaceutical research and development.'
    },
    {
      name: 'Priyanka Singh',
      batch: '2021',
      company: 'Sun Pharma',
      position: 'Production Engineer',
      image: 'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=400',
      testimonial: 'The placement support and industry connections helped me secure my dream job. The practical knowledge gained through internships and projects made the transition from academics to industry seamless.'
    },
    {
      name: 'Vikram Reddy',
      batch: '2019',
      company: 'Granules India',
      position: 'Regulatory Affairs Associate',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      testimonial: 'The comprehensive curriculum covering regulatory compliance and quality management systems has been instrumental in my career in regulatory affairs. BVRIT provided the perfect launchpad for my professional journey.'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
  };

  const current = testimonials[currentIndex];

  return (
    <section id="alumni" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Alumni Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our graduates who are making an impact in the pharmaceutical industry
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-5 gap-0">
              <div className="md:col-span-2 bg-gradient-to-br from-blue-600 to-cyan-600 p-8 md:p-12 flex flex-col items-center justify-center text-center text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/3825539/pexels-photo-3825539.jpeg?auto=compress&cs=tinysrgb&w=800')] bg-cover bg-center opacity-10"></div>

                <div className="relative z-10">
                  <div className="mb-6">
                    <div className="w-32 h-32 mx-auto mb-4 rounded-full border-4 border-white shadow-2xl overflow-hidden">
                      <img
                        src={current.image}
                        alt={current.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-2">{current.name}</h3>
                  <p className="text-blue-100 mb-1">Batch of {current.batch}</p>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="font-semibold text-lg">{current.position}</p>
                    <p className="text-blue-100">{current.company}</p>
                  </div>
                </div>
              </div>

              <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
                <Quote className="text-blue-600 mb-6" size={48} />
                <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
                  "{current.testimonial}"
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex space-x-2">
                    {testimonials.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => goToSlide(index)}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          index === currentIndex
                            ? 'w-8 bg-blue-600'
                            : 'w-2 bg-gray-300 hover:bg-gray-400'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                      />
                    ))}
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={goToPrev}
                      className="p-2 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                      aria-label="Previous testimonial"
                    >
                      <ChevronLeft size={24} />
                    </button>
                    <button
                      onClick={goToNext}
                      className="p-2 rounded-full bg-gray-100 hover:bg-blue-600 hover:text-white transition-colors duration-300"
                      aria-label="Next testimonial"
                    >
                      <ChevronRight size={24} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-blue-600 mb-2">200+</div>
              <div className="text-gray-600 font-medium">Alumni Network</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600 font-medium">Companies</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600 font-medium">Employed</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-4xl font-bold text-blue-600 mb-2">15+</div>
              <div className="text-gray-600 font-medium">Countries</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AlumniSection;
