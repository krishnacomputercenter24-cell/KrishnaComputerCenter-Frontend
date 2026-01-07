import React, { useState, useEffect } from 'react';
import axios from 'axios';

const backend = import.meta.env.VITE_BACKEND;

const BlogPage = () => {
  const [blogs, setBlogs] = useState([]);
  const [selectedBlog, setSelectedBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchBlogs = async () => {
    try {
      const response = await axios.get(`${backend}/blog/blogs`);
      const allBlogs = response.data;
      setBlogs(allBlogs);
      
      // Set the first blog as selected by default
      if (allBlogs.length > 0 && !selectedBlog) {
        setSelectedBlog(allBlogs[0]);
      }

    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleBlogSelect = (blog) => {
    setSelectedBlog(blog);
  };

  if (loading || !selectedBlog) {
    return <div className="p-6 text-center text-xl">Loading blogs...</div>;
  }

  return (
    <div className="min-h-screen bg-[#fff2f1] p-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">

        {/* Main Blog Content */}
        <div className="lg:w-2/3 bg-white rounded-xl p-6 shadow-md">
          <img
            src={selectedBlog.image || 'https://via.placeholder.com/800x400'}
            alt="Blog"
            className="w-full h-64 object-cover rounded-lg"
          />
          <h1 className="mt-6 text-3xl font-bold text-gray-800 font-serif">
            {selectedBlog.title}
          </h1>
          <div className="mt-4 prose text-gray-600 text-lg whitespace-pre-wrap">
            {selectedBlog.content}
          </div>
        </div>

        {/* Blog List Sidebar */}
        <div className="lg:w-1/3 space-y-6">
          <h2 className="text-2xl font-bold text-[#868686] text-center">All Articles</h2>

          {blogs.map(blog => (
            <div
              key={blog.id}
              onClick={() => handleBlogSelect(blog)}
              className={`bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition cursor-pointer ${
                selectedBlog.id === blog.id ? 'ring-2 ring-blue-500' : ''
              }`}
            >
              {blog?.image && (
                <img
                  src={blog.image}
                  alt="Blog"
                  className="w-full h-48 object-cover rounded-lg"
                />
              )}
              <h3 className="mt-3 text-lg font-semibold text-gray-800">
                {blog.title}
              </h3>
              <p className="mt-2 text-gray-600 text-sm">
                {blog.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
