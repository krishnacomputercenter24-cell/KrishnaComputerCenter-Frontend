import React, { useEffect } from 'react';
import { FaUserShield, FaInfoCircle, FaShareAlt, FaLock, FaUserEdit, FaChild, FaBell, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

const PrivacyPolicy = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-[#fff2f1] py-12 px-4 sm:px-6 lg:px-4">
            <div className="max-w-4xl mx-auto bg-[#fff2f1] overflow-hidden">
                {/* Header */}
                <div className="bg p-6 sm:p-8 text-white">
                    <div className="flex items-center justify-center mb-4">
                        <FaUserShield className="text-3xl mr-3 text-[#ff7c01]" />
                        <h1 className="text-2xl sm:text-3xl font-bold text-[#ff4b03]">Krishna Computer CLASSES Privacy Policy</h1>
                    </div>
                    <p className="text-[#00463c] text-center">Effective Date: May 29, 2025</p>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8">
                    <div className="mb-8 bg-[#fff2f1] p-4 rounded-lg  border-blue-600">
                        <p className="text-gray-700">
                            Krishna Computer Classes is committed to protecting your privacy. This policy explains how we collect, use, 
                            share, and secure your information when you use our website, mobile application, and educational services.
                        </p>
                    </div>

                    {/* Section 1 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaInfoCircle className=" text-lg text-white" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">1. Information Collection</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700 mb-4">We collect the following types of information:</p>
                            
                            <h3 className="font-medium text-gray-800 mb-2">a. Personal Information:</h3>
                            <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-700">
                                <li>Name</li>
                                <li>Email address</li>
                                <li>Phone number</li>
                                <li>Date of birth</li>
                                <li>Address</li>
                                <li>Parent/guardian contact information (for minors)</li>
                                <li>Payment details (for paid services)</li>
                            </ul>
                            
                            <h3 className="font-medium text-gray-800 mb-2">b. Academic and Usage Information:</h3>
                            <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-700">
                                <li>Course enrollments</li>
                                <li>Attendance and progress records</li>
                                <li>Exam results and feedback</li>
                                <li>Login activity and device details</li>
                            </ul>
                            
                            <h3 className="font-medium text-gray-800 mb-2">c. Cookies and Tracking Technologies:</h3>
                            <p className="text-gray-700">
                                We use cookies and similar technologies to improve your experience and analyze how our Services are used.
                            </p>
                        </div>
                    </section>

                    {/* Section 2 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaBell className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">2. Use of Information</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700 mb-2">We use your information to:</p>
                            <ul className="list-disc pl-6 space-y-1 text-gray-700">
                                <li>Deliver and manage our educational services</li>
                                <li>Communicate with you about courses, schedules, and updates</li>
                                <li>Process payments</li>
                                <li>Enhance our website, app, and course offerings</li>
                                <li>Ensure security and prevent fraud</li>
                                <li>Meet legal obligations</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 3 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaShareAlt className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">3. Information Sharing</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700 mb-2">
                                We do not sell your personal information. We may share it with:
                            </p>
                            <ul className="list-disc pl-6 space-y-1 text-gray-700">
                                <li>Trusted service providers (e.g., payment processors, cloud hosting)</li>
                                <li>Teachers and staff involved in providing the Services</li>
                                <li>Legal authorities when required by law</li>
                            </ul>
                        </div>
                    </section>

                    {/* Section 4 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaLock className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">4. Data Security</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700">
                                We employ industry-standard security measures to protect your information. However, no online transmission can be guaranteed as completely secure.
                            </p>
                        </div>
                    </section>

                    {/* Section 5 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaUserEdit className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">5. Your Privacy Rights</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700 mb-2">You have the right to:</p>
                            <ul className="list-disc pl-6 mb-4 space-y-1 text-gray-700">
                                <li>Access and correct your personal information</li>
                                <li>Withdraw your consent at any time</li>
                                <li>Request the deletion of your data (subject to legal and academic retention requirements)</li>
                            </ul>
                            <p className="text-gray-700">
                                To exercise these rights, please contact us at <a href="mailto:krishnacomputercenter24@gmail.com" className="text-blue-600 hover:underline">krishnacomputercenter24@gmail.com</a> or <a href="tel:+919911594004" className="text-blue-600 hover:underline">+91-9266540915</a>.
                            </p>
                        </div>
                    </section>

                    {/* Section 6 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaChild className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">6. Children's Privacy</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700">
                                We do not knowingly collect information from children under 13 without parental consent. If you believe we have inadvertently collected such data, please contact us for its removal.
                            </p>
                        </div>
                    </section>

                    {/* Section 7 */}
                    <section className="mb-8">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaBell className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">7. Policy Updates</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700">
                                We may update this Privacy Policy periodically. Changes will be posted on this page with an updated effective date. Please review this policy regularly.
                            </p>
                        </div>
                    </section>

                    {/* Section 8 */}
                    <section className="mb-4">
                        <div className="flex items-start mb-4">
                            <div className="bg-[#005e4f] p-2 rounded-full mr-4 mt-1">
                                <FaEnvelope className="text-white text-lg" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold text-[#005e4f]">8. Contact Information</h2>
                        </div>
                        <div className="ml-12">
                            <p className="text-gray-700 mb-4">
                                For any questions or concerns regarding this Privacy Policy or our data practices, please contact us at:
                            </p>
                            <div className="bg-[#fff2f1] p-4 rounded-lg">
                                <div className="flex items-start mb-3">
                                    <FaMapMarkerAlt className="text-[#005e4f] mt-1 mr-3" />
                                    <p className="text-gray-700">Krishna Computer Classes<br />1101 Maia Marvel Rajnagar Extension<br />Ghaziabad UP-201017</p>
                                </div>
                                <div className="flex items-center mb-3">
                                    <FaEnvelope className="text-[#005e4f] mr-3" />
                                    <a href="mailto:krishnacomputercenter24@gmail.com" className="text-gray-700 hover:underline">krishnacomputercenter24@gmail.com</a>
                                </div>
                                <div className="flex items-center">
                                    <FaPhone className="text-[#005e4f] mr-3" />
                                    <a href="tel:+919266540915" className="text-gray-700 hover:underline">+91-9911594004</a>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;