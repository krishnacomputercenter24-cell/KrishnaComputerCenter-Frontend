import React, { useState, useEffect, useRef } from 'react';
import { FaBook, FaFlask, FaGraduationCap, FaMedal, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import { FiArrowUpRight } from "react-icons/fi";
import arrow from '../assets/arrow.png';
import line from '../assets/line.png';
import { toast } from "react-toastify";
import imageone from '../assets/image1.png'
const backend = import.meta.env.VITE_BACKEND;

const courses = [
    {
        title: "Basic Computer Course",
        description: "Build a strong Base in Computer Fundamentals!",
        buttonText: "Start Free Trial",
        icon: <FaBook size={40} className='text-white' />,
        image: imageone
    },
    {
        title: "Advance Excel",
        description: "Master Excel for Data Analysis and Visualization!",
        buttonText: "Start Free Trial",
        icon: <FaBook size={40} className='text-white' />,
        image: imageone
    },
    {
        title: "MS Paint",
        description: "Unleash Your Creativity with MS Paint!",
        buttonText: "Start Free Trial",
        icon: <FaBook size={40} className='text-white' />,
        image: imageone
    },
    {
        title: "MS PowerPoint",
        description: "Create Stunning Presentations with MS PowerPoint!",
        buttonText: "Start Free Trial",
        icon: <FaBook size={40} className='text-white' />,
        image: imageone
    },
    {
        title: "MS Word",
        description: "Enhance Your Document Skills with MS Word!",
        buttonText: "Start Free Trial",
        icon: <FaBook size={40} className='text-white' />,
        image: imageone
    },
    {
        title: "English Typing",
        description: "Improve Your English Typing Speed and Accuracy!",
        buttonText: "Start Free Trial",
        icon: <FaBook size={40} className='text-white' />,
        image: imageone
    }
];

const Popular = () => {
    const [selectedCourseIndex, setSelectedCourseIndex] = useState(null);
    const [stop,setStop] = useState(true);
    const [formData, setFormData] = useState({
        studentFirstName: '',
        studentMiddleName: '',
        studentLastName: '',
        dob: '',
        age: '',
        course: '',
        studentMobile: '',
        studentEmail: '',
        fatherFirstName: '',
        fatherMiddleName: '',
        fatherLastName: '',
        fatherMobile: '',
        fatherOccupation: ''
    });
    const [errors, setErrors] = useState({});
    const scrollRef = useRef(null);
    const [hoverIndex, setHoverIndex] = useState(null);

    useEffect(() => {
        const interval = setInterval(() => {
            if (scrollRef.current && stop) {
                const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;

                if (scrollLeft + clientWidth >= scrollWidth - 10) {
                    scrollRef.current.scrollTo({ left: 0, behavior: 'smooth' });
                } else {
                    scrollRef.current.scrollBy({ left: 300, behavior: 'smooth' });
                }
            }
        }, 3000);

        return () => clearInterval(interval);
    }, [stop]);

    const validateForm = () => {
        const newErrors = {};
        if (!formData.studentFirstName.trim()) newErrors.studentFirstName = 'First name is required';
        if (!formData.studentLastName.trim()) newErrors.studentLastName = 'Last name is required';
        if (!formData.dob) newErrors.dob = 'Date of birth is required';
        if (!formData.studentMobile.trim()) newErrors.studentMobile = 'Mobile number is required';
        if (!formData.studentEmail.trim()) newErrors.studentEmail = 'Email is required';
        if (!formData.fatherFirstName.trim()) newErrors.fatherFirstName = "Father's first name is required";
        if (!formData.fatherLastName.trim()) newErrors.fatherLastName = "Father's last name is required";
        if (!formData.fatherMobile.trim()) newErrors.fatherMobile = "Father's mobile number is required";
        if (!formData.fatherOccupation.trim()) newErrors.fatherOccupation = "Father's occupation is required";

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleCardClick = (index) => {
        setSelectedCourseIndex(index);
        setFormData(prev => ({
            ...prev,
            course: courses[index % courses.length].title
        }));
    };

    const handleCloseModal = () => {
        setSelectedCourseIndex(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                const response = await axios.post(`${backend}/enrollments/submit-form`, formData)
                console.log('Form submitted:', formData);
                toast.success("From Submitted Successfully.")
                handleCloseModal();
                setFormData({
                    studentFirstName: '',
                    studentMiddleName: '',
                    studentLastName: '',
                    dob: '',
                    age: '',
                    course: '',
                    studentMobile: '',
                    studentEmail: '',
                    fatherFirstName: '',
                    fatherMiddleName: '',
                    fatherLastName: '',
                    fatherMobile: '',
                    fatherOccupation: ''
                });
            } catch (err) {
                console.log("error: ", err)
                toast.error(err.response?.data?.message || 'Failed to submit data');
            }
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div id="popular" className='relative w-full bg-[#005E4F] flex flex-col items-center justify-center overflow-x-hidden mt-10 '>
            <img src={arrow} className='w-auto h-[350px] absolute right-40 top-20' alt='arrow' />
            <div className='flex flex-col gap-4 items-center justify-center py-10'>
                <div>
                    <h1 className='text-[#F8EAE9] text-lg md:text-2xl lg:text-3xl'>Popular Courses</h1>
                    <img src={line} className='w-40 h-full top-4 mx-auto' alt='line' />
                </div>
                <h1 className='text-lg md:text-5xl lg:text-6xl font-bold'>
                    <span className='text-[#FF4F09]'>Explore</span>
                    <span className='text-[#FFFFFF]'> Our Courses</span>
                </h1>
                <p className='text-[#F8EAE9] text-lg md:text-2xl lg:text-2xl text-center'>
                    We're here to help you achieve your dreams. Reach out to us for any queries or assistance.
                </p>
            </div>

            <div
                ref={scrollRef}
                className='flex space-x-6 overflow-x-auto w-full px-10 relative h-[440px]'
                style={{
                    scrollbarWidth: 'none',
                    scrollBehavior: 'smooth'
                }}
            >
                {courses.concat(courses).map((course, index) => (
                    <div
                        key={index}
                        className={`w-72 min-w-[300px] p-6 transition-all duration-300 relative overflow-hidden bg-[#F8EAE9] rounded-3xl shadow-lg cursor-pointer flex flex-col h-[350px] ${hoverIndex === index ? 'transform scale-105' : ''
                            }`}
                        onClick={() => handleCardClick(index)}
                        onMouseEnter={() => {setHoverIndex(index);setStop(false)}}
                        onMouseLeave={() => {setHoverIndex(null);setStop(true)}}
                    >
                        <div className='flex items-center justify-center w-14 h-14 bg-[#005E4F] rounded-2xl'>
                            {course.icon}
                        </div>
                        <h2 className='text-lg font-bold mt-2'>{course.title}</h2>
                        <p className='text-[#676767] text-wrap'>{course.description}</p>
                        <div className='mt-6'>
                            <img src={course.image} className='w-30 h-30 object-contain mx-auto' />
                        </div>

                    </div>
                ))}
            </div>

            {selectedCourseIndex !== null && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
                    onClick={handleCloseModal}
                >
                    <div
                        className="bg-[#F8EAE9] rounded-3xl p-8 max-w-2xl w-full max-h-[90dvh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-3xl font-bold text-[#005E4F]">
                                Enroll in {courses[selectedCourseIndex % courses.length].title}
                            </h2>
                            <button
                                onClick={handleCloseModal}
                                className="text-[#005E4F] hover:text-[#FF4F09] text-2xl"
                            >
                                <FaTimes />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Student First Name *</label>
                                <input
                                    type="text"
                                    name="studentFirstName"
                                    value={formData.studentFirstName}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                />
                                {errors.studentFirstName && <p className="text-red-500 text-sm mt-1">{errors.studentFirstName}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Student Middle Name</label>
                                <input
                                    type="text"
                                    name="studentMiddleName"
                                    value={formData.studentMiddleName}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Student Last Name *</label>
                                <input
                                    type="text"
                                    name="studentLastName"
                                    value={formData.studentLastName}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                />
                                {errors.studentLastName && <p className="text-red-500 text-sm mt-1">{errors.studentLastName}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Date of Birth *</label>
                                <input
                                    type="date"
                                    name="dob"
                                    value={formData.dob}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                />
                                {errors.dob && <p className="text-red-500 text-sm mt-1">{errors.dob}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Age</label>
                                <input
                                    type="number"
                                    name="age"
                                    value={formData.age}
                                    readOnly
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] bg-gray-100"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Course *</label>
                                <input
                                    type="text"
                                    name="course"
                                    value={formData.course}
                                    readOnly
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] bg-gray-100"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Student Mobile *</label>
                                <input
                                    type="tel"
                                    name="studentMobile"
                                    value={formData.studentMobile}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                />
                                {errors.studentMobile && <p className="text-red-500 text-sm mt-1">{errors.studentMobile}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="block text-sm font-medium text-[#005E4F]">Student Email *</label>
                                <input
                                    type="email"
                                    name="studentEmail"
                                    value={formData.studentEmail}
                                    onChange={handleInputChange}
                                    className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                />
                                {errors.studentEmail && <p className="text-red-500 text-sm mt-1">{errors.studentEmail}</p>}
                            </div>

                            <div className="md:col-span-2 border-t-2 border-[#005E4F] pt-6 mt-4">
                                <h3 className="text-xl font-bold text-[#005E4F] mb-4">Father's Information</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-[#005E4F]">First Name *</label>
                                        <input
                                            type="text"
                                            name="fatherFirstName"
                                            value={formData.fatherFirstName}
                                            onChange={handleInputChange}
                                            className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                        />
                                        {errors.fatherFirstName && <p className="text-red-500 text-sm mt-1">{errors.fatherFirstName}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-[#005E4F]">Middle Name</label>
                                        <input
                                            type="text"
                                            name="fatherMiddleName"
                                            value={formData.fatherMiddleName}
                                            onChange={handleInputChange}
                                            className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-[#005E4F]">Last Name *</label>
                                        <input
                                            type="text"
                                            name="fatherLastName"
                                            value={formData.fatherLastName}
                                            onChange={handleInputChange}
                                            className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                        />
                                        {errors.fatherLastName && <p className="text-red-500 text-sm mt-1">{errors.fatherLastName}</p>}
                                    </div>

                                    <div className="space-y-2">
                                        <label className="block text-sm font-medium text-[#005E4F]">Mobile Number *</label>
                                        <input
                                            type="tel"
                                            name="fatherMobile"
                                            value={formData.fatherMobile}
                                            onChange={handleInputChange}
                                            className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                        />
                                        {errors.fatherMobile && <p className="text-red-500 text-sm mt-1">{errors.fatherMobile}</p>}
                                    </div>

                                    <div className="space-y-2 md:col-span-2">
                                        <label className="block text-sm font-medium text-[#005E4F]">Occupation *</label>
                                        <input
                                            type="text"
                                            name="fatherOccupation"
                                            value={formData.fatherOccupation}
                                            onChange={handleInputChange}
                                            className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                                        />
                                        {errors.fatherOccupation && <p className="text-red-500 text-sm mt-1">{errors.fatherOccupation}</p>}
                                    </div>
                                </div>
                            </div>

                            <div className="md:col-span-2 mt-6">
                                <button
                                    type="submit"
                                    className="w-full bg-[#FF4F09] text-white py-4 px-8 rounded-xl hover:bg-[#005E4F] transition-colors duration-300 font-bold text-lg"
                                >
                                    Submit Application <FiArrowUpRight className="inline-block ml-2" />
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Popular;