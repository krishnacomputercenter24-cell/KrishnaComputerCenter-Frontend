import { useState, useEffect } from 'react';

const AnnouncementPopup = () => {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/30 transition-opacity"></div>

      {/* Popup Container */}
      <div className="flex min-h-screen items-center justify-center p-4 text-center">
        <div 
          className="relative transform overflow-hidden rounded-lg shadow-xl transition-all w-full max-w-4xl min-h-[500px]"
          style={{ backgroundColor: '#fff2f1' }}
        >
          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute right-2 top-2 p-1 text-gray-600 hover:text-red-600 transition-colors"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Content */}
          <div className="flex flex-col md:flex-row items-center h-full p-8">
            {/* Image Section */}
            <div className="md:w-2/5 mb-6 md:mb-0 h-full">
              <div className="relative h-72 w-full rounded-lg overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1581726707445-75cbe4efc586?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80"
                  alt="IIT JEE NEET Preparation"
                  className="object-cover w-full h-full"
                />
              </div>
            </div>

            {/* Text Section */}
            <div className="md:w-3/5 md:pl-8 h-full flex flex-col justify-center">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">
                🚀 Announcement for JEE & NEET Aspirants!
              </h2>
              <p className="text-gray-700 mb-4 text-lg">
                Join India's Most Comprehensive Preparation Program!
              </p>
              <div className="text-left space-y-3 mb-6">
                <p className="text-gray-600">
                  ✅ New Batch Starting from 15th June 2025<br/>
                  ✅ 1000+ Hours of Intensive Training<br/>
                  ✅ Daily Practice Problems & Weekly Tests<br/>
                  ✅ Expert Faculty from IITs & AIIMS<br/>
                  ✅ Complete Study Material & Mock Tests<br/>
                  ✅ Doubt Solving Sessions 24/7
                </p>
              </div>
             
              <p className="text-sm text-gray-500 mt-4">
                Limited Seats Available | Last Date: 15th June 2025
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnnouncementPopup;
