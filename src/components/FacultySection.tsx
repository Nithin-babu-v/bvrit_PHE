import { Mail, Award, BookOpen } from 'lucide-react';

const FacultySection = () => {
  const hod = {
    name: 'Dr. Department Head',
    designation: 'Professor & Head of Department',
    image: 'https://images.pexels.com/photos/5212345/pexels-photo-5212345.jpeg?auto=compress&cs=tinysrgb&w=400',
    message: 'Welcome to the Department of Pharmaceutical Engineering. We are committed to providing world-class education that combines theoretical knowledge with practical industry experience. Our department focuses on innovation, research, and developing future leaders in pharmaceutical engineering.'
  };

  const faculty = [
    {
      name: 'Dr. Sarah Johnson',
      designation: 'Associate Professor',
      expertise: 'Drug Delivery Systems',
      image: 'https://images.pexels.com/photos/5212324/pexels-photo-5212324.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Michael Chen',
      designation: 'Assistant Professor',
      expertise: 'Process Engineering',
      image: 'https://images.pexels.com/photos/8867482/pexels-photo-8867482.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Priya Sharma',
      designation: 'Assistant Professor',
      expertise: 'Quality Assurance',
      image: 'https://images.pexels.com/photos/5212317/pexels-photo-5212317.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Robert Williams',
      designation: 'Associate Professor',
      expertise: 'Biopharmaceuticals',
      image: 'https://images.pexels.com/photos/8867433/pexels-photo-8867433.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. Anjali Reddy',
      designation: 'Assistant Professor',
      expertise: 'Pharmaceutical Chemistry',
      image: 'https://images.pexels.com/photos/5212320/pexels-photo-5212320.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      name: 'Dr. James Anderson',
      designation: 'Assistant Professor',
      expertise: 'Regulatory Affairs',
      image: 'https://images.pexels.com/photos/8867463/pexels-photo-8867463.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  return (
    <section id="faculty" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Faculty
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Led by experienced academics and industry experts committed to excellence in education and research
          </p>
        </div>

        <div className="mb-20">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="grid md:grid-cols-5 gap-8 p-8 md:p-12">
              <div className="md:col-span-2 flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full blur-xl opacity-30"></div>
                  <img
                    src={hod.image}
                    alt={hod.name}
                    className="relative w-48 h-48 rounded-full object-cover border-4 border-white shadow-xl"
                  />
                  <div className="absolute -bottom-2 -right-2 bg-blue-600 text-white p-3 rounded-full shadow-lg">
                    <Award size={24} />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{hod.name}</h3>
                <p className="text-blue-600 font-semibold mb-4">{hod.designation}</p>
                <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 transition-colors">
                  <Mail size={18} />
                  <span className="text-sm">Contact HOD</span>
                </button>
              </div>

              <div className="md:col-span-3 flex flex-col justify-center">
                <div className="flex items-start space-x-3 mb-4">
                  <BookOpen className="text-blue-600 mt-1 flex-shrink-0" size={24} />
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 mb-3">Message from HOD</h4>
                    <p className="text-gray-700 leading-relaxed">{hod.message}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h3 className="text-3xl font-bold text-gray-900 mb-10 text-center">Faculty Members</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {faculty.map((member, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h4 className="text-xl font-bold mb-1">{member.name}</h4>
                    <p className="text-blue-200 text-sm">{member.designation}</p>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 text-blue-600">
                    <Award size={18} />
                    <span className="font-semibold">Specialization</span>
                  </div>
                  <p className="text-gray-700 mt-2">{member.expertise}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacultySection;
