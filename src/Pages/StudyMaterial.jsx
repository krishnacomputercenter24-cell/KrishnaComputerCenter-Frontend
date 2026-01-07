import { useState,useEffect} from 'react';

const StudyMaterialPage = () => {
  const [activeTab, setActiveTab] = useState('9-10');

  const subjects = {
    '9-10': [
      { 
        name: 'Mathematics',
        color: 'bg-blue-100',
        topics: [
          'Number Systems',
          'Algebra',
          'Coordinate Geometry',
          'Geometry',
          'Mensuration',
          'Statistics & Probability'
        ]
      },
      {
        name: 'Science',
        color: 'bg-green-100',
        topics: [
          'Physics - Motion & Forces',
          'Chemistry - Matter & Atoms',
          'Biology - Cell Structure',
          'Environmental Science',
          'Electricity & Circuits',
          'Periodic Classification'
        ]
      }
    ],
    '11-12': [
      {
        name: 'Mathematics',
        color: 'bg-purple-100',
        topics: [
          'Calculus',
          'Algebra',
          'Coordinate Geometry',
          'Trigonometry',
          'Linear Programming',
          'Probability'
        ]
      },
      {
        name: 'Physics',
        color: 'bg-red-100',
        topics: [
          'Mechanics',
          'Optics',
          'Thermodynamics',
          'Electromagnetism',
          'Modern Physics',
          'Semiconductors'
        ]
      },
      {
        name: 'Chemistry',
        color: 'bg-yellow-100',
        topics: [
          'Organic Chemistry',
          'Inorganic Chemistry',
          'Physical Chemistry',
          'Biomolecules',
          'Polymers',
          'Environmental Chemistry'
        ]
      },
      {
        name: 'Biology',
        color: 'bg-teal-100',
        topics: [
          'Genetics',
          'Ecology',
          'Biotechnology',
          'Human Physiology',
          'Plant Physiology',
          'Evolution'
        ]
      }
    ]
  };
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  
  return (
    <div className="min-h-screen p-8" style={{ backgroundColor: '#fff2f1' }}>
      <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
        Study Material 
      </h1>

      {/* Class Tabs */}
      <div className="flex justify-center mb-8">
        <div className="bg-white rounded-lg p-1 shadow-sm">
          {['9-10', '11-12'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-md text-lg font-semibold ${
                activeTab === tab
                  ? 'bg-[#ff4b03] text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              Class {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Subjects Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {subjects[activeTab].map((subject) => (
            <div
              key={subject.name}
              className={`${subject.color} rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow`}
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                {subject.name}
              </h2>
              <div className="space-y-3">
                {subject.topics.map((topic, index) => (
                  <div
                    key={index}
                    className="group flex items-center justify-between bg-white p-3 rounded-lg hover:bg-pink-50 transition-colors"
                  >
                    <span className="text-gray-700 group-hover:text-pink-600">
                      {topic}
                    </span>
                    <button className="text-pink-500 hover:text-pink-600">
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Additional Features */}
     
    </div>
  );
};

export default StudyMaterialPage;