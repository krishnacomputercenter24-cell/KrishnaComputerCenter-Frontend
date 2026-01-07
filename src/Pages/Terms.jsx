import React, { useEffect } from 'react';
import { FaGraduationCap, FaMoneyBillWave, FaUserClock, FaUsers, FaBook, FaLaptop, FaFileAlt, FaShieldAlt, FaLock, FaBan, FaEdit } from 'react-icons/fa';

const TermsAndConditions = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#fff2f1] py-12 px-4 sm:px-6 lg:px-8">
            <div className="w-full bg-[#fff2f1] p-6 sm:p-8 lg:p-10">
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-4">
                        <div className="bg-gradient-to-r from-[#ff4b03] to-[#ff8c00] p-2 rounded-full">
                            <FaGraduationCap className="text-4xl text-white" />
                        </div>
                    </div>
                    <h1 className="text-3xl font-bold text-[#ff4b03] mb-2">Krishna Computer Classes</h1>
                    <h2 className="text-xl text-[#F7941D] font-medium">Terms and Conditions</h2>
                    <div className="w-24 h-1 bg-[#ff4b03] mx-auto mt-4 rounded-full"></div>
                </div>

                <div className="mb-8 bg-[#fff2f1] p-6 ">
                    <p className="text-gray-700">
                        Welcome to Krishna Computer Classes! These terms and conditions outline the rules and regulations for the use of our educational services. By enrolling in our courses, you accept these terms in full. Please read them carefully before proceeding.
                    </p>
                </div>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaGraduationCap className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">1. Enrollment</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Admission to any course is subject to availability and is granted on a first-come, first-served basis.</li>
                        <li>All students must complete the registration process, including the submission of required documents and payment of applicable fees.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaMoneyBillWave className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">2. Fees and Payment</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>All fees must be paid in full or as per the installment plan agreed upon at the time of registration.</li>
                        <li>Fees once paid are non-refundable, except under special circumstances at the discretion of management.</li>
                        <li>Late payment of installments may attract penalties or result in suspension from classes.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaUserClock className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">3. Class Schedule and Attendance</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Students must adhere to the class schedule and attend sessions regularly.</li>
                        <li>The coaching center reserves the right to reschedule classes or change faculty with prior notice.</li>
                        <li>A minimum of 75% attendance is required to be eligible for internal assessments or certifications.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaUsers className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">4. Code of Conduct</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Students are expected to maintain discipline and behave respectfully toward faculty, staff, and fellow students.</li>
                        <li>Any form of misconduct, cheating, harassment, or damage to property may lead to termination of enrollment without refund.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaBook className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">5. Use of Study Material</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Study material provided by the coaching center is for personal use only and must not be copied, distributed, or sold.</li>
                        <li>All intellectual property (study notes, videos, practice tests, etc.) remains the property of Krishna Computer Classes.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaLaptop className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">6. Online Classes</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Students are responsible for having the necessary technical setup (internet, device, software) for attending online classes.</li>
                        <li>Sharing login credentials or unauthorized recording/distribution of content is strictly prohibited.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaFileAlt className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">7. Examinations and Performance Monitoring</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>The coaching center may conduct regular tests and assessments to track student progress.</li>
                        <li>Students and parents will be notified of performance periodically through reports or meetings.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaShieldAlt className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">8. Liability</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>The coaching center is not liable for personal belongings lost or damaged within the premises.</li>
                        <li>While all reasonable safety measures are taken, the center is not responsible for injuries caused by personal negligence.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaLock className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">9. Privacy</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Personal information collected during registration will be kept confidential and used only for administrative and academic purposes.</li>
                        <li>With consent, photos/videos of classes or events may be used for promotional purposes.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaBan className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">10. Termination</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>The coaching center reserves the right to terminate a student's enrollment due to violation of these terms, non-payment of fees, or disruptive behavior.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaEdit className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">11. Modifications</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>Krishna Computer Classes may revise these Terms and Conditions from time to time.</li>
                        <li>Updates will be notified via email or posted on the official notice board/website.</li>
                    </ul>
                </section>

                <section className="mb-8">
                    <div className="flex items-center mb-4">
                        <div className="bg-[#005e4f] p-2 rounded-full mr-4">
                            <FaFileAlt className="text-white text-xl" />
                        </div>
                        <h2 className="text-2xl font-semibold text-[#005e4f]">12. Governing Law</h2>
                    </div>
                    <ul className="space-y-3 text-gray-700 pl-16">
                        <li>These Terms and Conditions are governed by the laws of [Your State/Country].</li>
                    </ul>
                </section>

                <section className="mt-12 pt-6 border-t border-gray-200">
                    <h2 className="text-2xl font-semibold text-[#005e4f] mb-4">Contact Us</h2>
                    <p className="text-gray-700">
                        If you have any questions about our Terms and Conditions, please contact us at{' '}
                        <a href="mailto:support@krishnacomputerclasses.com" className="text-[#F7941D] hover:underline">
                            krishnacomputercenter24@gmail.com
                        </a>
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsAndConditions;