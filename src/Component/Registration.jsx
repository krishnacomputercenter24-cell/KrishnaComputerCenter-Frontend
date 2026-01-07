import React, { useState } from 'react';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const backend = import.meta.env.VITE_BACKEND;

const StudentRegistrationForm = ({ backendUrl, handleCloseModal }) => {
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
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Auto calculate age if DOB is selected
        if (name === 'dob') {
            const dobDate = new Date(value);
            const age = new Date().getFullYear() - dobDate.getFullYear();
            setFormData((prev) => ({ ...prev, dob: value, age }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (validateForm()) {
            try {
                const response = await axios.post(`${backend}/enrollments/submit-form`, formData);
                console.log('Form submitted:', response.data);
                toast.success('Form submitted successfully!');

                // Reset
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
                setErrors({});
                handleCloseModal?.(); // Optional modal close
            } catch (err) {
                toast.error(err.response?.data?.message || 'Failed to submit form');
            }
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto p-6 bg-white rounded-lg shadow-md space-y-8">
            <ToastContainer />

            {/* Student Info Section */}
            <fieldset className="border-b-2 border-[#005E4F] pb-6">
                <legend className="text-2xl font-bold text-[#005E4F] mb-4">Student Information</legend>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { label: 'Student First Name *', name: 'studentFirstName' },
                        { label: 'Student Middle Name', name: 'studentMiddleName' },
                        { label: 'Student Last Name *', name: 'studentLastName' },
                        { label: 'Date of Birth *', name: 'dob', type: 'date' },
                        { label: 'Age', name: 'age', type: 'number' },
                        { label: 'Course', name: 'course', },
                        { label: 'Student Mobile *', name: 'studentMobile', type: 'tel' },
                        { label: 'Student Email *', name: 'studentEmail', type: 'email' },
                    ].map(({ label, name, type = 'text', readOnly = false }) => (
                        <div key={name}>
                            <label className="block text-sm font-medium text-[#005E4F] mb-1">{label}</label>
                            <input
                                type={type}
                                name={name}
                                value={formData[name]}
                                readOnly={readOnly}
                                onChange={handleInputChange}
                                className={`w-full p-3 rounded-lg border-2 border-[#005E4F] ${readOnly ? 'bg-gray-100' : 'focus:outline-none focus:ring-2 focus:ring-[#FF4F09]'}`}
                            />
                            {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
                        </div>
                    ))}
                </div>
            </fieldset>

            {/* Father's Info Section */}
            <fieldset>
                <legend className="text-2xl font-bold text-[#005E4F] mb-4">Parents's Details</legend>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                        { label: "First Name *", name: 'fatherFirstName' },
                        { label: "Middle Name", name: 'fatherMiddleName' },
                        { label: "Last Name *", name: 'fatherLastName' },
                        { label: "Mobile Number *", name: 'fatherMobile', type: 'tel' },
                        { label: "Occupation *", name: 'fatherOccupation', fullWidth: true },
                    ].map(({ label, name, type = 'text', fullWidth = false }) => (
                        <div key={name} className={`${fullWidth ? 'md:col-span-2' : ''}`}>
                            <label className="block text-sm font-medium text-[#005E4F] mb-1">{label}</label>
                            <input
                                type={type}
                                name={name}
                                value={formData[name]}
                                onChange={handleInputChange}
                                className="w-full p-3 rounded-lg border-2 border-[#005E4F] focus:outline-none focus:ring-2 focus:ring-[#FF4F09]"
                            />
                            {errors[name] && <p className="text-red-500 text-sm mt-1">{errors[name]}</p>}
                        </div>
                    ))}
                </div>
            </fieldset>

            {/* Submit Button */}
            <div>
                <button
                    type="submit"
                    className="w-full bg-[#FF4F09] text-white py-4 px-8 rounded-xl hover:bg-[#005E4F] transition duration-300 font-bold text-lg"
                >
                    Submit Application
                </button>
            </div>
        </form>

    );
};

export default StudentRegistrationForm;
