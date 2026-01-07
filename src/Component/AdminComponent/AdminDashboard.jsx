import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from "react-toastify";

const backend = import.meta.env.VITE_BACKEND;

const AdminDashboard = () => {
    const [blogs, setBlogs] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [content, setContent] = useState('');
    const [image, setImage] = useState(null);
    const [imageUrl, setImageUrl] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [selectedBlog, setSelectedBlog] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        if(!localStorage.getItem('token')){
            toast.error("Unauthorized Access");
            navigate('/admin-login');
        }
    }, [navigate]);

    useEffect(() => {
        fetchBlogs();
    }, []);

    const fetchBlogs = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem('token');
            const res = await axios.get(`${backend}/blog/blogs`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setBlogs(Array.isArray(res.data) ? res.data : []);
            setError('');
        } catch (err) {
            setError('Failed to fetch blogs');
            setBlogs([]);
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/admin-login');
            }
        } finally {
            setLoading(false);
        }
    };

    const uploadImage = async (file) => {
        try {
            setIsUploading(true);
            const token = localStorage.getItem('token');
            const formData = new FormData();
            formData.append('image', file);
            
            const res = await axios.post(`${backend}/blog/upload`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            });
            
            setImageUrl(res.data.imageUrl);
            toast.success("Image uploaded successfully");
            return res.data.imageUrl;
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to upload image');
            throw err;
        } finally {
            setIsUploading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            const token = localStorage.getItem('token');
            
            // If there's a new image selected, upload it first
            let finalImageUrl = imageUrl;
            if (image && !imageUrl) {
                finalImageUrl = await uploadImage(image);
            }

            const blogData = {
                title,
                description,
                content,
                image: finalImageUrl
            };

            if (editingId) {
                await axios.put(`${backend}/blog/${editingId}`, blogData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                toast.success("Blog Updated Successfully.");
            } else {
                await axios.post(`${backend}/blog/add-blog`, blogData, {
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                });
                toast.success("Blog Added Successfully.");
            }

            resetForm();
            await fetchBlogs();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save blog');
            toast.error(err.response?.data?.message || 'Failed to save blog');
        }
    };

    const editBlog = (blog) => {
        setTitle(blog.title);
        setDescription(blog.description);
        setContent(blog.content);
        setImageUrl(blog.image || '');
        setImage(null);
        setEditingId(blog._id);
        setShowModal(false);
    };

    const deleteBlog = async (id) => {
        try {
            setError('');
            const token = localStorage.getItem('token');
            await axios.delete(`${backend}/blog/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            await fetchBlogs();
            toast.success("Blog Deleted Successfully.");
            setShowModal(false);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete blog');
            toast.error(err.response?.data?.message || 'Failed to delete blog');
            if (err.response?.status === 401) {
                localStorage.removeItem('token');
                navigate('/admin-login');
            }
        }
    };

    const resetForm = () => {
        setTitle('');
        setDescription('');
        setContent('');
        setImage(null);
        setImageUrl('');
        setEditingId(null);
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/admin-login');
    };

    const openBlogModal = (blog) => {
        setSelectedBlog(blog);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedBlog(null);
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        if (file.size > 2 * 1024 * 1024) {
            toast.error("Image size must be less than 2MB");
            e.target.value = '';
            return;
        }

        if (!file.type.match('image.*')) {
            toast.error("Only image files are allowed");
            e.target.value = ''; 
            return;
        }

        setImage(file);
        setImageUrl(''); 
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#fff2f1] p-6 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#005e4f] mx-auto"></div>
                    <p className="mt-4 text-[#373737]">Loading blogs...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#fff2f1] p-6">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-3xl font-bold text-[#373737]">Admin Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="bg-[#ff4b03] text-white px-4 py-2 rounded-lg hover:bg-[#e54300] transition-colors"
                    >
                        Logout
                    </button>
                </div>

                {error && (
                    <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded mb-4">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Blog Form */}
                    <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-md border border-[#005e4f]/20">
                        <h2 className="text-xl font-semibold mb-4 text-[#005e4f]">
                            {editingId ? 'Edit Blog' : 'Add New Blog'}
                        </h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-4">
                                <label className="block text-[#373737] mb-2 font-medium">Title</label>
                                <input
                                    type="text"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="w-full px-3 py-2 border border-[#005e4f]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4b03] focus:border-[#ff4b03]"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-[#373737] mb-2 font-medium">Description</label>
                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    className="w-full px-3 py-2 border border-[#005e4f]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4b03] focus:border-[#ff4b03]"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-[#373737] mb-2 font-medium">Content</label>
                                <textarea
                                    value={content}
                                    onChange={(e) => setContent(e.target.value)}
                                    className="w-full px-3 py-2 border border-[#005e4f]/30 rounded-lg h-32 focus:outline-none focus:ring-2 focus:ring-[#ff4b03] focus:border-[#ff4b03]"
                                    required
                                />
                            </div>
                            <div className="mb-4">
                                <label className="block text-[#373737] mb-2 font-medium">Image</label>
                                <input
                                    type="file"
                                    onChange={handleImageChange}
                                    className="w-full px-3 py-2 border border-[#005e4f]/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff4b03] focus:border-[#ff4b03]"
                                    accept="image/*"
                                    disabled={isUploading}
                                />
                                {isUploading && (
                                    <p className="text-sm text-[#005e4f] mt-1">Uploading image...</p>
                                )}
                                {imageUrl && !image && (
                                    <div className="mt-2">
                                        <img 
                                            src={imageUrl} 
                                            alt="Current" 
                                            className="h-20 object-cover rounded"
                                        />
                                        <p className="text-sm text-gray-500 mt-1">Current image</p>
                                    </div>
                                )}
                                {image && (
                                    <div className="mt-2">
                                        <p className="text-sm text-[#005e4f]">New image selected: {image.name}</p>
                                    </div>
                                )}
                            </div>
                            <div className="flex space-x-2">
                                <button
                                    type="submit"
                                    className="bg-[#005e4f] text-white px-4 py-2 rounded-lg hover:bg-[#004a3f] transition-colors disabled:opacity-50"
                                    disabled={isUploading}
                                >
                                    {editingId ? 'Update' : 'Save'}
                                </button>
                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="bg-[#676767] text-white px-4 py-2 rounded-lg hover:bg-[#565656] transition-colors"
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Blog List */}
                    <div className="lg:col-span-2">
                        <h2 className="text-xl font-semibold mb-4 text-[#005e4f]">Blog Posts</h2>
                        {blogs.length === 0 ? (
                            <div className="bg-white p-8 rounded-xl shadow-md border border-[#005e4f]/20 text-center">
                                <p className="text-[#676767]">No blogs found. Create your first blog!</p>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                {blogs.map((blog) => (
                                    <div 
                                        key={blog._id} 
                                        className="bg-white p-4 rounded-xl shadow-md border border-[#005e4f]/20 cursor-pointer hover:shadow-lg transition-shadow"
                                        onClick={() => openBlogModal(blog)}
                                    >
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-lg font-semibold text-[#373737]">{blog.title}</h3>
                                                <p className="text-[#676767] text-sm mt-1">{blog.description}</p>
                                            </div>
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        editBlog(blog);
                                                    }}
                                                    className="bg-[#ff4b03] text-white px-3 py-1 rounded-lg text-sm hover:bg-[#e54300] transition-colors"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        deleteBlog(blog._id);
                                                    }}
                                                    className="bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition-colors"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                        {blog.image && (
                                            <img
                                                src={blog.image}
                                                alt={blog.title}
                                                className="mt-2 w-full h-32 object-cover rounded-lg"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Blog Details Modal */}
            {showModal && selectedBlog && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border-2 border-[#005e4f]">
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <h2 className="text-2xl font-bold text-[#005e4f]">{selectedBlog.title}</h2>
                                <button
                                    onClick={closeModal}
                                    className="text-[#676767] hover:text-[#ff4b03]"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                            
                            {selectedBlog.image && (
                                <img
                                    src={selectedBlog.image}
                                    alt={selectedBlog.title}
                                    className="w-full h-64 object-cover rounded-lg mb-4"
                                />
                            )}
                            
                            <div className="mb-4">
                                <h3 className="text-lg font-semibold mb-2 text-[#005e4f]">Description</h3>
                                <p className="text-[#373737]">{selectedBlog.description}</p>
                            </div>
                            
                            <div>
                                <h3 className="text-lg font-semibold mb-2 text-[#005e4f]">Content</h3>
                                <div className="prose max-w-none text-[#373737] whitespace-pre-wrap">
                                    {selectedBlog.content}
                                </div>
                            </div>
                            
                            <div className="mt-6 flex justify-end space-x-2">
                                <button
                                    onClick={() => {
                                        editBlog(selectedBlog);
                                        closeModal();
                                    }}
                                    className="bg-[#005e4f] text-white px-4 py-2 rounded-lg hover:bg-[#004a3f] transition-colors"
                                >
                                    Edit Blog
                                </button>
                                <button
                                    onClick={() => {
                                        deleteBlog(selectedBlog._id);
                                        closeModal();
                                    }}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors"
                                >
                                    Delete Blog
                                </button>
                                <button
                                    onClick={closeModal}
                                    className="bg-[#676767] text-white px-4 py-2 rounded-lg hover:bg-[#565656] transition-colors"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;