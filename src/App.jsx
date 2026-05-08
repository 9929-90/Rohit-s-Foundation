import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import toast, { Toaster } from 'react-hot-toast';
import axios from 'axios';
import { Menu, X } from "lucide-react";
import { 
  Home, 
  User, 
  Mail, 
  MessageSquare, 
  Heart, 
  HeartOff, 
  LogIn, 
  LogOut, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Calendar,
  BarChart3,
  Users,
  MessageCircle,
  ThumbsUp,
  ThumbsDown,
  Settings,
  FileText,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  MessageSquare as ChatIcon
} from 'lucide-react';
import ExploreArticles from './ExploreArticels';

// API Service (unchanged)
const api = {
  BASE_URL: 'https://blog-deployment-orxj.onrender.com/api',
  getAuthConfig(token) {
    return {
      headers: { Authorization: `Bearer ${token}` }
    };
  },
  async login(credentials) {
    try {
      const response = await axios.post(`${this.BASE_URL}/auth/login`, credentials);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data || 'Authentication failed');
    }
  },
  async getBlogs(page = 0, size = 10) {
    try {
      const response = await axios.get(`${this.BASE_URL}/blogs`, {
        params: { page, size }
      });
      return {
        content: response.data.content,
        totalPages: response.data.totalPages,
        totalElements: response.data.totalElements
      };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch blogs');
    }
  },
  async getBlogById(id) {
    try {
      const response = await axios.get(`${this.BASE_URL}/blogs/${id}`);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Blog not found');
    }
  },
  async likeBlog(id) {
    try {
      await axios.post(`${this.BASE_URL}/blogs/${id}/like`);
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to like blog');
    }
  },
  async dislikeBlog(id) {
    try {
      await axios.post(`${this.BASE_URL}/blogs/${id}/dislike`);
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to dislike blog');
    }
  },
 async createBlog(blogPost, file, token) {
    try {
      // Validate token
      if (!token || token === 'undefined') {
        throw new Error('Authentication token is missing or invalid');
      }

      console.log('Creating blog with token:', token); // Debug log

      const formData = new FormData();
      
      // Append blog post data as JSON blob
      formData.append(
        "blogPost",
        new Blob([JSON.stringify(blogPost)], { type: "application/json" })
      );

      // Append file if provided
      if (file) {
        formData.append("file", file);
      }

      const response = await axios.post(
        `${this.BASE_URL}/admin/blogs`,
        formData,
        {
          headers: {
            ...this.getAuthConfig(token).headers,
            // Don't set Content-Type - let browser handle it for multipart/form-data
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error('Create blog error:', error);
      throw new Error(error.response?.data?.message || "Failed to create blog");
    }
  }
,

  async updateBlog(id, data, token) {
    try {
      const response = await axios.put(`${this.BASE_URL}/admin/blogs/${id}`, data, this.getAuthConfig(token));
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to update blog');
    }
  },
  async deleteBlog(id, token) {
    try {
      await axios.delete(`${this.BASE_URL}/admin/blogs/${id}`, this.getAuthConfig(token));
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete blog');
    }
  },
  async getAdminBlogs(page = 0, size = 10, token) {
    try {
      const response = await axios.get(`${this.BASE_URL}/admin/blogs`, {
        params: { page, size },
        ...this.getAuthConfig(token)
      });
      return {
        content: response.data.content,
        totalPages: response.data.totalPages,
        totalElements: response.data.totalElements
      };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch admin blogs');
    }
  },
  async getDashboardStats(token) {
    try {
      const response = await axios.get(`${this.BASE_URL}/admin/dashboard/stats`, this.getAuthConfig(token));
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch dashboard stats');
    }
  },
  async submitFeedback(data) {
    try {
      const response = await axios.post(`${this.BASE_URL}/feedback`, data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to submit feedback');
    }
  },
  async getAllFeedback(page = 0, size = 10, token) {
    try {
      const response = await axios.get(`${this.BASE_URL}/admin/feedback`, {
        params: { page, size },
        ...this.getAuthConfig(token)
      });
      return {
        content: response.data.content,
        totalPages: response.data.totalPages,
        totalElements: response.data.totalElements
      };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch feedback');
    }
  },
  async getUnreadFeedback(page = 0, size = 10, token) {
    try {
      const response = await axios.get(`${this.BASE_URL}/admin/feedback/unread`, {
        params: { page, size },
        ...this.getAuthConfig(token)
      });
      return {
        content: response.data.content,
        totalPages: response.data.totalPages,
        totalElements: response.data.totalElements
      };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to fetch unread feedback');
    }
  },
  async markFeedbackAsRead(id, token) {
    try {
      const response = await axios.put(`${this.BASE_URL}/admin/feedback/${id}/read`, {}, this.getAuthConfig(token));
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to mark feedback as read');
    }
  },
  async respondToFeedback(id, data, token) {
    try {
      await axios.post(`${this.BASE_URL}/admin/feedback/${id}/respond`, data, this.getAuthConfig(token));
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to respond to feedback');
    }
  },
  async deleteFeedback(id, token) {
    try {
      await axios.delete(`${this.BASE_URL}/admin/feedback/${id}`, this.getAuthConfig(token));
      return { success: true };
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to delete feedback');
    }
  },
  async subscribe(data) {
    try {
      const response = await axios.post(`${this.BASE_URL}/subscribe`, data);
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to subscribe');
    }
  },
  async verifySubscription(token) {
    try {
      const response = await axios.get(`${this.BASE_URL}/subscribe/verify`, {
        params: { token }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to verify subscription');
    }
  },
  async unsubscribe(email) {
    try {
      const response = await axios.post(`${this.BASE_URL}/subscribe/unsubscribe`, null, {
        params: { email }
      });
      return response.data;
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Failed to unsubscribe');
    }
  }
};

// Auth Context (unchanged)
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const validateToken = async () => {
      if (token) {
        try {
          setUser({ username: localStorage.getItem('username') || 'admin' });
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('username');
          setToken(null);
          setUser(null);
          toast.error('Invalid token. Please log in again.');
        }
      }
      setIsLoading(false);
    };
    validateToken();
  }, [token]);

  const login = async (credentials) => {
    setIsLoading(true);
    try {
      const response = await api.login(credentials);
      setToken(response.token);
      setUser({ username: response.username, role: response.role });
      localStorage.setItem('token', response.token);
      localStorage.setItem('username', response.username);
      return true;
    } catch (error) {
      throw new Error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    toast.success('Logged out successfully');
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = () => useContext(AuthContext);

// Navigation Component
const Navigation = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white border-b-2 border-black z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link
              to="/"
              className="text-2xl font-light text-black uppercase tracking-wider"
            >
              ROHIT'S FOUNDATION
            </Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-black hover:text-[#E07A5F] font-light uppercase text-sm transition-colors duration-200"
            >
              Home
            </Link>

            {user ? (
              <>
                <Link
                  to="/admin/dashboard"
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/blogs"
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Blogs
                </Link>
                <Link
                  to="/admin/feedback"
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Feedback
                </Link>
                <button
                  onClick={logout}
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/admin/login"
                className="bg-black text-white px-4 py-2 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200"
              >
                Admin
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="text-black focus:outline-none"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t-2 border-black">
          <div className="px-4 pt-2 pb-4 space-y-2 flex flex-col">
            <Link
              to="/"
              onClick={() => setIsOpen(false)}
              className="text-black hover:text-[#E07A5F] font-light uppercase text-sm transition-colors duration-200"
            >
              Home
            </Link>

            {user ? (
              <>
                <Link
                  to="/admin/dashboard"
                  onClick={() => setIsOpen(false)}
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Dashboard
                </Link>
                <Link
                  to="/admin/blogs"
                  onClick={() => setIsOpen(false)}
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Blogs
                </Link>
                <Link
                  to="/admin/feedback"
                  onClick={() => setIsOpen(false)}
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200"
                >
                  Feedback
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setIsOpen(false);
                  }}
                  className="text-black hover:text-[#E07A5F] font-medium uppercase text-sm transition-colors duration-200 text-left"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/admin/login"
                onClick={() => setIsOpen(false)}
                className="bg-black text-white px-4 py-2 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 text-center"
              >
                Admin
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
// Blog Card Component
const BlogCard = ({ blog, onLike, onDislike }) => {
  return (
    <article className="bg-white border-2 border-black rounded-lg overflow-hidden hover:shadow-md transition-all duration-300">
      {blog.media && (
        <div className="aspect-video overflow-hidden">
          {blog.mediaType === "VIDEO" ? (
            <video
              src={blog.media}
              controls
              className="w-full h-full object-cover"
              onError={(e) => (e.target.style.display = 'none')}
            />
          ) : (
            <img
              src={blog.media}
              alt={blog.heading}
              className="w-full h-full object-cover"
              onError={(e) => (e.target.style.display = 'none')}
            />
          )}
        </div>
      )}
      <div className="p-6">
        <h3 className="text-xl font-bold text-black mb-3 leading-tight">
          {blog.heading}
        </h3>
        <p className="text-gray-700 mb-4 line-clamp-3 leading-relaxed text-base">
          {blog.content}
        </p>
        <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            {new Date(blog.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric'
            })}
          </div>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onLike(blog.id)}
              className="flex items-center space-x-1 text-black hover:text-[#E07A5F] transition-colors duration-200"
            >
              <ThumbsUp className="w-4 h-4" />
              <span>{blog.likesCount || 0}</span>
            </button>
            <button
              onClick={() => onDislike(blog.id)}
              className="flex items-center space-x-1 text-black hover:text-[#E07A5F] transition-colors duration-200"
            >
              <ThumbsDown className="w-4 h-4" />
              <span>{blog.dislikesCount || 0}</span>
            </button>
          </div>
        </div>
        <Link
          to={`/blog/${blog.id}`}
          className="inline-block bg-black text-white px-4 py-2 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200"
        >
          Read More
        </Link>
      </div>
    </article>
  );
};

// Home Page Component
const HomePage = () => {
  const [blogs, setBlogs] = useState({ content: [], totalPages: 0 });
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBlogs();
  }, [currentPage]);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const data = await api.getBlogs(currentPage);
      setBlogs(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (id) => {
    try {
      await api.likeBlog(id);
      await loadBlogs();
      toast.success('Blog liked!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDislike = async (id) => {
    try {
      await api.dislikeBlog(id);
      await loadBlogs();
      toast.success('Blog disliked!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-black font-light">Loading articles...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] pt-16">
     <section className="bg-[#F5F5F0] py-20 px-6">
  <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12">
    {/* Left Content */}
    <div className="lg:w-1/2 text-center lg:text-left">
      <h1 className="text-5xl font-light text-black mb-6 leading-tight">
        Professional Insights &{" "}
        <span className="">Stories</span>
      </h1>
      <p className="text-lg text-gray-700 mb-6 leading-relaxed max-w-xl mx-auto lg:mx-0">
        Dive into a collection of thought-provoking articles, expert perspectives, 
        and real-world experiences that explore the intersection of{" "}
        <span className="font-semibold text-black">technology, business, and innovation.</span>
      </p>
      <p className="text-base text-gray-600 mb-6 leading-relaxed max-w-xl mx-auto lg:mx-0">
        From industry deep-dives to personal journeys, our stories are crafted to
        <span className="text-black"> inspire action, spark creativity, and empower professionals </span>
        across the globe.
      </p>
      <p className="text-base text-gray-600 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
        Whether you&apos;re seeking practical strategies, bold ideas, or fresh inspiration, 
        our blog is your gateway to growth and discovery.
      </p>
      <Link
        to="/blogss"
        className="inline-block bg-black text-white px-8 py-3 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
      >
        Explore Articles
      </Link>
    </div>

    {/* Right Visual Box */}
    <div className="lg:w-1/2 mt-8 lg:mt-0">
      <div className="w-full h-96 bg-[#E07A5F] rounded-2xl flex flex-col items-center justify-center shadow-lg overflow-hidden">
        <img
          src="/blogss.jpeg"
          alt="Creative storytelling illustration"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</section>



      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {blogs.content.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onLike={handleLike}
              onDislike={handleDislike}
            />
          ))}
        </div>

        {blogs.content.length === 0 && (
          <div className="text-center py-16">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No articles published yet.</p>
          </div>
        )}

        {blogs.totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mb-12">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="p-2 border-2 border-black disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E07A5F] hover:text-white transition-colors duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {Array.from({ length: blogs.totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`px-4 py-2 border-2 border-black font-medium uppercase text-sm transition-colors duration-200 ${
                  currentPage === i
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-[#E07A5F] hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(blogs.totalPages - 1, currentPage + 1))}
              disabled={currentPage === blogs.totalPages - 1}
              className="p-2 border-2 border-black disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E07A5F] hover:text-white transition-colors duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8">
  
  <FeedbackForm />

  
</div>

      </div>
      <About/>
      <Footer/>
    </div>
  );
};
const About = () => {
  return (
    <section className="bg-[#F5F5F0] py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl font-light text-black mb-8 leading-tight">
          About <span className="">Us</span>
        </h1>
        
        <p className="text-lg text-gray-700 mb-6 leading-relaxed">
          We believe in the power of <span className="font-semibold text-black">ideas, stories, and innovation</span> 
          to shape a brighter future. Our mission is to build a platform that fuels curiosity, 
          empowers professionals, and amplifies voices that spark meaningful conversations across the globe.
        </p>
        
        <p className="text-base text-gray-600 mb-6 leading-relaxed">
          From <span className="font-medium text-black">thought-provoking insights</span> to 
          <span className="font-medium text-black"> practical strategies</span>, 
          we bring together expertise and creativity to inspire both individuals and organizations. 
          Every article, story, and perspective shared here is crafted to inform, challenge, and ignite change.
        </p>
        
        <p className="text-base text-gray-600 mb-6 leading-relaxed">
          <span className="text-black font-semibold">Rohit’s Foundation</span> is more than a space to read— 
          it’s a movement to <span className="font-medium text-black">dream bigger, think deeper, and act bolder.</span> 
          Together, we create a hub for knowledge, collaboration, and transformation that makes an impact which lasts generations.
        </p>

        <p className="text-base text-gray-600 mb-10 leading-relaxed">
          Whether you’re an innovator, a leader, or a curious learner, this is your place to 
          <span className="text-black"> explore, share, and grow</span>. We are here to 
          empower people to tell their stories, unlock potential, and build a world driven by ideas that matter.
        </p>

      
      </div>
    </section>
  );
};



const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left - Logo & Info */}
        <div className="space-y-4">
          <h1 className="text-2xl font-bold uppercase tracking-wide">Rohit&apos;s Foundation</h1>
          <p className="text-gray-400 text-sm leading-relaxed">
            Empowering ideas, inspiring change, and creating a better tomorrow together.
          </p>
          <div className="space-y-2 text-sm">
            <p>Email: <a href="mailto:info@rohitsfoundation.org" className="hover:text-[#E07A5F]">rohitsuthar410@gmail.com</a></p>
            <p>Phone: <a href="tel:+919876543210" className="hover:text-[#E07A5F]">+91 7737438464</a></p>
            <p>Address: Udaipur, Rajasthan, India 313001</p>
          </div>
        </div>

        {/* Middle - Quick Links */}
        <div>
          
        </div>

        {/* Right - Newsletter Subscription (reuse your component) */}
        <div>
          <NewsletterSubscription />
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Rohit&apos;s Foundation. All Rights Reserved.
      </div>
    </footer>
  );
};


// Blog Detail Component
const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBlog();
  }, [id]);

  const loadBlog = async () => {
    setLoading(true);
    try {
      const data = await api.getBlogById(id);
      setBlog(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async () => {
    try {
      await api.likeBlog(id);
      await loadBlog();
      toast.success('Article liked!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDislike = async () => {
    try {
      await api.dislikeBlog(id);
      await loadBlog();
      toast.success('Article disliked!');
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-light text-black mb-4">Article Not Found</h2>
          <Link to="/" className="text-black hover:text-[#E07A5F] uppercase text-sm">Return to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] pt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <article className="bg-white border-2 border-black rounded-lg overflow-hidden">
          {blog.mediaUrl && (
            <div className="aspect-video overflow-hidden">
              <img
                src={blog.mediaUrl}
                alt={blog.heading}
                className="w-full h-full object-cover"
                onError={(e) => (e.target.style.display = 'none')}
              />
            </div>
          )}
          <div className="p-8 lg:p-12">
            <header className="mb-8">
              <h1 className="text-4xl font-light text-black mb-4 leading-tight">
                {blog.heading}
              </h1>
              <div className="flex items-center justify-between text-sm text-gray-600 pb-6 border-b-2 border-gray-200">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  {new Date(blog.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={handleLike}
                    className="flex items-center space-x-1 text-black hover:text-[#E07A5F] transition-colors duration-200"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    <span>{blog.likesCount || 0}</span>
                  </button>
                  <button
                    onClick={handleDislike}
                    className="flex items-center space-x-1 text-black hover:text-[#E07A5F] transition-colors duration-200"
                  >
                    <ThumbsDown className="w-4 h-4" />
                    <span>{blog.dislikesCount || 0}</span>
                  </button>
                </div>
              </div>
            </header>
            <div className="prose max-w-none text-gray-800 text-base leading-relaxed">
              <p>{blog.content}</p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
};
const NewsletterSubscription = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubscribe = async (data) => {
    try {
      const response = await api.subscribe(data);
      toast.success(response.message);
      reset();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const onUnsubscribe = async (data) => {
    try {
      const response = await api.unsubscribe(data);
      toast.success(response.message);
      reset();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="bg-white border-2 border-black p-6 rounded-lg">
      <form className="space-y-4">
        <div>
          <input
            type="email"
            placeholder="Enter your email address"
            {...register('email', { 
              required: 'Email is required',
              pattern: {
                value: /^\S+@\S+$/i,
                message: 'Invalid email format'
              }
            })}
            className="w-full px-4 py-3 bg-white text-black border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
          />
          {errors.email && (
            <p className="text-red-600 text-sm mt-2">{errors.email.message}</p>
          )}
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            onClick={handleSubmit(onSubscribe)}
            className="flex-1 bg-black text-white px-6 py-3 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
          >
            Subscribe
          </button>
          <button
            type="button"
            onClick={handleSubmit(onUnsubscribe)}
            className="flex-1 bg-gray-600 text-white px-6 py-3 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
          >
            Unsubscribe
          </button>
        </div>
      </form>
    </div>
  );
};


const FeedbackForm = () => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await api.submitFeedback(data);
      toast.success(response.message);
      reset();
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white border-2 border-black p-8 rounded-lg items-center">
      {/* Left - Importance of Feedback */}
      <div className="space-y-4">
        <h2 className="text-2xl font-light text-black uppercase">Why Feedback Matters?</h2>
        <p className="text-gray-700 text-base leading-relaxed">
          Your feedback helps us grow and deliver better content tailored to your needs. Every suggestion counts toward building something meaningful.
        </p>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>✔ Share your voice and ideas</li>
          <li>✔ Help improve future content</li>
          <li>✔ Report issues to make things smoother</li>
        </ul>
      </div>

      {/* Right - Feedback Form */}
      <div className="bg-white border-2 border-black p-8 rounded-lg">
        <h2 className="text-2xl font-light text-black mb-4 uppercase">Share Your Thoughts</h2>
        <p className="mb-6 text-gray-700 text-base leading-relaxed">
          We value your feedback and suggestions to improve our content.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                {...register('name', { required: 'Name is required' })}
                className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
              />
              {errors.name && <p className="text-red-600 text-sm mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                {...register('email', { 
                  required: 'Email is required',
                  pattern: {
                    value: /^\S+@\S+$/i,
                    message: 'Invalid email format'
                  }
                })}
                className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
              />
              {errors.email && <p className="text-red-600 text-sm mt-1">{errors.email.message}</p>}
            </div>
          </div>
          <div>
            <input
              type="text"
              placeholder="Subject"
              {...register('subject', { required: 'Subject is required' })}
              className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
            />
            {errors.subject && <p className="text-red-600 text-sm mt-1">{errors.subject.message}</p>}
          </div>
          <div>
            <textarea
              rows="4"
              placeholder="Your message..."
              {...register('message', { required: 'Message is required' })}
              className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md resize-vertical"
            ></textarea>
            {errors.message && <p className="text-red-600 text-sm mt-1">{errors.message.message}</p>}
          </div>
          <div>
            <select
              {...register('feedbackType')}
              className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
            >
              <option value="GENERAL">General Feedback</option>
              <option value="SUGGESTION">Suggestion</option>
              <option value="BUG_REPORT">Bug Report</option>
              <option value="COMPLAINT">Complaint</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-black text-white py-3 px-6 font-light uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
          >
            Send Feedback
          </button>
        </form>
      </div>
    </div>
  );
};


// Admin Login Page Component
const AdminLoginPage = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { login, isLoading } = useAuth();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await login(data);
      toast.success('Login successful!');
      navigate('/admin/dashboard');
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center py-12 px-4 pt-16">
      <div className="max-w-md w-full bg-white border-2 border-black rounded-lg p-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-light text-black uppercase">Admin Access</h2>
          <p className="text-gray-600 mt-2 text-base">Sign in to manage your blog</p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-black mb-2 uppercase">Username</label>
            <input
              type="text"
              {...register('username', { required: 'Username is required' })}
              className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
              placeholder="Enter admin username"
            />
            {errors.username && <p className="text-red-600 text-sm mt-1">{errors.username.message}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-light text-black mb-2 uppercase">Password</label>
            <input
              type="password"
              {...register('password', { required: 'Password is required' })}
              className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
              placeholder="Enter admin password"
            />
            {errors.password && <p className="text-red-600 text-sm mt-1">{errors.password.message}</p>}
          </div>
          
          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white py-3 px-4 font-light uppercase text-sm hover:bg-[#E07A5F] disabled:bg-gray-600 transition-colors duration-200 rounded-md"
          >
            {isLoading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
        
      
      </div>
    </div>
  );
};

// Admin Dashboard Component
const AdminDashboard = () => {
  const { token } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    setLoading(true);
    try {
      const data = await api.getDashboardStats(token);
      setStats(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center pt-16">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-light text-black mb-2 uppercase">Dashboard</h1>
          <p className="text-gray-600 text-base">Overview of your blog performance and statistics</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-white border-2 border-black p-6 rounded-lg">
            <div className="flex items-center">
              <MessageSquare className="h-12 w-12 text-black" />
              <div className="ml-4">
                <p className="text-sm font-light text-gray-600 uppercase">Total Articles</p>
                <p className="text-3xl font-light text-black">{stats?.totalBlogs || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-black p-6 rounded-lg">
            <div className="flex items-center">
              <Users className="h-12 w-12 text-black" />
              <div className="ml-4">
                <p className="text-sm font-light text-gray-600 uppercase">Subscribers</p>
                <p className="text-3xl font-light text-black">{stats?.totalSubscribers || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-black p-6 rounded-lg">
            <div className="flex items-center">
              <MessageCircle className="h-12 w-12 text-black" />
              <div className="ml-4">
                <p className="text-sm font-light text-gray-600 uppercase">Feedback</p>
                <p className="text-3xl font-light text-black">{stats?.totalFeedback || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-black p-6 rounded-lg">
            <div className="flex items-center">
              <ThumbsUp className="h-12 w-12 text-black" />
              <div className="ml-4">
                <p className="text-sm font-light text-gray-600 uppercase">Total Likes</p>
                <p className="text-3xl font-light text-black">{stats?.totalLikes || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-black p-6 rounded-lg">
            <div className="flex items-center">
              <ThumbsDown className="h-12 w-12 text-black" />
              <div className="ml-4">
                <p className="text-sm font-light text-gray-600 uppercase">Total Dislikes</p>
                <p className="text-3xl font-light text-black">{stats?.totalDislikes || 0}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border-2 border-black p-6 rounded-lg">
            <div className="flex items-center">
              <Mail className="h-12 w-12 text-black" />
              <div className="ml-4">
                <p className="text-sm font-light text-gray-600 uppercase">Unread Feedback</p>
                <p className="text-3xl font-light text-black">{stats?.unreadFeedback || 0}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Link
            to="/admin/blogs"
            className="bg-white border-2 border-black p-8 rounded-lg hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-light text-black mb-2 uppercase">Manage Articles</h3>
                <p className="text-gray-700 text-base">Create, edit, and publish blog posts</p>
              </div>
              <MessageSquare className="h-12 w-12 text-black" />
            </div>
          </Link>

          <Link
            to="/admin/feedback"
            className="bg-white border-2 border-black p-8 rounded-lg hover:shadow-md transition-all duration-300"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-light text-black mb-2 uppercase">Manage Feedback</h3>
                <p className="text-gray-700 text-base">View and respond to user feedback</p>
              </div>
              <MessageCircle className="h-12 w-12 text-black" />
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

// Admin Blogs Component
const AdminBlogs = () => {
  const { token } = useAuth();
  const [blogs, setBlogs] = useState({ content: [], totalPages: 0 });
  const [currentPage, setCurrentPage] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadBlogs();
  }, [currentPage]);

  const loadBlogs = async () => {
    setLoading(true);
    try {
      const data = await api.getAdminBlogs(currentPage, 10, token);
      setBlogs(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this article?')) {
      try {
        await api.deleteBlog(id, token);
        toast.success('Article deleted successfully');
        await loadBlogs();
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center pt-16">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-light text-black mb-2 uppercase">Manage Articles</h1>
            <p className="text-gray-600 text-base">Create, edit, and manage your blog posts</p>
          </div>
          <Link
            to="/admin/blogs/create"
            className="bg-black text-white px-6 py-3 font-light uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
          >
            <Plus className="w-5 h-5 mr-2 inline" />
            New Article
          </Link>
        </div>

        <div className="bg-white border-2 border-black rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead className="bg-black text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-light uppercase tracking-wide">
                    Article
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-light uppercase tracking-wide">
                    Published
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-light uppercase tracking-wide">
                    Engagement
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-light uppercase tracking-wide">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-gray-200">
                {blogs.content.map((blog) => (
                  <tr key={blog.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-lg font-light text-black">{blog.heading}</div>
                      <div className="text-sm text-gray-600 mt-1">
                        {blog.content.substring(0, 120)}...
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {new Date(blog.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-4 text-sm">
                        <span className="flex items-center text-green-600">
                          <ThumbsUp className="w-4 h-4 mr-1" />
                          {blog.likesCount || 0}
                        </span>
                        <span className="flex items-center text-red-600">
                          <ThumbsDown className="w-4 h-4 mr-1" />
                          {blog.dislikesCount || 0}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex space-x-3">
                        <Link
                          to={`/blog/${blog.id}`}
                          className="text-black hover:text-[#E07A5F] transition-colors duration-200"
                        >
                          <Eye className="w-5 h-5" />
                        </Link>
                        <Link
                          to={`/admin/blogs/edit/${blog.id}`}
                          className="text-black hover:text-[#E07A5F] transition-colors duration-200"
                        >
                          <Edit className="w-5 h-5" />
                        </Link>
                        <button
                          onClick={() => handleDelete(blog.id)}
                          className="text-red-600 hover:text-red-800 transition-colors duration-200"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {blogs.content.length === 0 && (
          <div className="text-center py-16 bg-white border-2 border-black rounded-lg">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-light text-black mb-2 uppercase">No Articles Yet</h3>
            <p className="text-gray-600 text-base">Start creating content for your blog</p>
            <Link
              to="/admin/blogs/create"
              className="bg-black text-white px-6 py-3 font-light uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
            >
              <Plus className="w-5 h-5 mr-2 inline" />
              Create Your First Article
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

const BlogForm = ({ isEdit = false }) => {
  const { token } = useAuth();
  const { id } = useParams();
  const navigate = useNavigate();
  const { register, handleSubmit, setValue, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);

  useEffect(() => {
    if (isEdit && id) {
      loadBlog();
    }
  }, [isEdit, id]);

  const loadBlog = async () => {
    setLoading(true);
    try {
      const blog = await api.getBlogById(id);
      setValue('heading', blog.heading);
      setValue('content', blog.content);
      setValue('mediaType', blog.mediaType || '');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      // Create blog post data object
      const blogPostData = {
        heading: data.heading,
        content: data.content,
        mediaType: data.mediaType
      };

      if (isEdit) {
        await api.updateBlog(id, blogPostData, file, token);
        toast.success('Article updated successfully');
      } else {
        await api.createBlog(blogPostData, file, token);
        toast.success('Article published successfully');
      }
      navigate('/admin/blogs');
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-50 to-gray-100 pt-16 overflow-hidden">
      <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-full grid grid-cols-1 lg:grid-cols-5 gap-6 py-4">
          {/* Form Section - Takes up 3 columns */}
          <div className="lg:col-span-3 bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-lg overflow-y-auto">
            {/* Header */}
            <div className="mb-4">
              <h1 className="text-2xl font-light text-gray-900 mb-1 tracking-wide">
                {isEdit ? 'Edit Article' : 'Create New Article'}
              </h1>
              <p className="text-gray-500 text-xs font-light">
                {isEdit ? 'Update your existing article' : 'Share your thoughts with the world'}
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-light text-gray-700 mb-1 tracking-wide uppercase">
                  Article Title
                </label>
                <input
                  type="text"
                  {...register('heading', { required: 'Title is required' })}
                  className="w-full px-3 py-2 text-sm font-light border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 focus:outline-none rounded-lg transition-all duration-200"
                  placeholder="Enter a compelling title..."
                />
                {errors.heading && (
                  <p className="text-red-500 text-xs font-light mt-1">{errors.heading.message}</p>
                )}
              </div>

              {/* Content */}
              <div>
                <label className="block text-xs font-light text-gray-700 mb-1 tracking-wide uppercase">
                  Content
                </label>
                <textarea
                  rows="8"
                  {...register('content', { required: 'Content is required' })}
                  className="w-full px-3 py-2 text-sm font-light border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 focus:outline-none rounded-lg resize-none leading-relaxed transition-all duration-200"
                  placeholder="Write your article content here..."
                ></textarea>
                {errors.content && (
                  <p className="text-red-500 text-xs font-light mt-1">{errors.content.message}</p>
                )}
              </div>

              {/* File Upload + Media Type */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-light text-gray-700 mb-1 tracking-wide uppercase">
                    Featured Image
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files[0])}
                    className="w-full px-3 py-2 text-xs font-light border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 focus:outline-none rounded-lg file:mr-2 file:py-1 file:px-2 file:rounded-md file:border-0 file:bg-gray-100 file:text-gray-700 file:text-xs file:font-light hover:file:bg-gray-200 transition-all duration-200"
                  />
                </div>

                <div>
                  <label className="block text-xs font-light text-gray-700 mb-1 tracking-wide uppercase">
                    Media Type
                  </label>
                  <select
                    {...register('mediaType')}
                    className="w-full px-3 py-2 text-sm font-light border border-gray-300 focus:border-blue-400 focus:ring-1 focus:ring-blue-400 focus:outline-none rounded-lg transition-all duration-200"
                  >
                    <option value="" className="font-light">Select media type</option>
                    <option value="IMAGE" className="font-light">Image</option>
                    <option value="VIDEO" className="font-light">Video</option>
                  </select>
                </div>
              </div>

              {/* Buttons */}
              <div className="flex space-x-3 pt-3 border-t border-gray-100">
                <button
                  type="submit"
                  disabled={loading}
                  className="bg-gray-900 text-white px-5 py-2 font-light text-xs uppercase tracking-wider hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 rounded-lg shadow-md hover:shadow-lg"
                >
                  {loading ? (
                    <span className="flex items-center">
                      <div className="w-3 h-3 border border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                      {isEdit ? 'Updating...' : 'Publishing...'}
                    </span>
                  ) : (
                    isEdit ? 'Update Article' : 'Publish Article'
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/admin/blogs')}
                  className="border border-gray-300 text-gray-700 px-5 py-2 font-light text-xs uppercase tracking-wider hover:bg-gray-50 hover:border-gray-400 transition-all duration-200 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>

          {/* Blog Importance Content - Takes up 2 columns */}
          <div className="lg:col-span-2 bg-white/60 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-lg overflow-y-auto">
            <h2 className="text-lg font-light text-gray-900 mb-3 tracking-wide uppercase">
              Why Blogs Matter
            </h2>
            <div className="space-y-3 text-xs font-light text-gray-600 leading-relaxed">
              <p>
                Blogs are powerful tools for sharing knowledge, expressing ideas, and building communities. They connect individuals and businesses with global audiences through accessible insights and stories.
              </p>
              
              <div className="space-y-2">
                <div className="flex items-start space-x-2">
                  <div className="w-1 h-1 bg-blue-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <span className="font-normal text-gray-800">Authority:</span> Regular blogging showcases expertise, establishing thought leadership.
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <div className="w-1 h-1 bg-green-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <span className="font-normal text-gray-800">Engagement:</span> Creates meaningful interactions and discussions with readers.
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <div className="w-1 h-1 bg-purple-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <span className="font-normal text-gray-800">Visibility:</span> Well-crafted content improves search rankings and drives traffic.
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <div className="w-1 h-1 bg-orange-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <span className="font-normal text-gray-800">Connection:</span> Provides platforms for sharing stories and fostering relationships.
                  </div>
                </div>
                
                <div className="flex items-start space-x-2">
                  <div className="w-1 h-1 bg-red-400 rounded-full mt-2 flex-shrink-0"></div>
                  <div>
                    <span className="font-normal text-gray-800">Growth:</span> Valuable content attracts and retains customers, supporting expansion.
                  </div>
                </div>
              </div>
              
              <p className="pt-2 border-t border-gray-100">
                Whether sharing personal passions or promoting business goals, blogging creates dynamic impact. Start your journey today and witness the transformation.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
// Admin Feedback Component
const AdminFeedback = () => {
  const { token } = useAuth();
  const [feedbacks, setFeedbacks] = useState({ content: [], totalPages: 0 });
  const [currentPage, setCurrentPage] = useState(0);
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [loading, setLoading] = useState(false);
  const [respondingTo, setRespondingTo] = useState(null);

  useEffect(() => {
    loadFeedbacks();
  }, [currentPage, showUnreadOnly]);

  const loadFeedbacks = async () => {
    setLoading(true);
    try {
      const data = showUnreadOnly 
        ? await api.getUnreadFeedback(currentPage, 10, token)
        : await api.getAllFeedback(currentPage, 10, token);
      setFeedbacks(data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleMarkAsRead = async (id) => {
    try {
      await api.markFeedbackAsRead(id, token);
      toast.success('Feedback marked as read');
      await loadFeedbacks();
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        await api.deleteFeedback(id, token);
        toast.success('Feedback deleted successfully');
        await loadFeedbacks();
      } catch (error) {
        toast.error(error.message);
      }
    }
  };

  const handleRespond = async (id, response) => {
    try {
      await api.respondToFeedback(id, { response }, token);
      toast.success('Response sent successfully');
      setRespondingTo(null);
      await loadFeedbacks();
    } catch (error) {
      toast.error(error.message);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center pt-16">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F0] pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl font-light text-black mb-2 uppercase">Manage Feedback</h1>
            <p className="text-gray-600 text-base">View and respond to user feedback</p>
          </div>
          <div className="flex items-center">
            <label className="flex items-center text-sm font-light text-black uppercase">
              <input
                type="checkbox"
                checked={showUnreadOnly}
                onChange={(e) => setShowUnreadOnly(e.target.checked)}
                className="mr-2"
              />
              Show Unread Only
            </label>
          </div>
        </div>

        <div className="space-y-6">
          {feedbacks.content.map((feedback) => (
            <div key={feedback.id} className="bg-white border-2 border-black rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-light text-black">{feedback.subject}</h3>
                    {!feedback.isRead && (
                      <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                        Unread
                      </span>
                    )}
                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {feedback.feedbackType}
                    </span>
                  </div>
                  <div className="text-sm text-gray-600 mb-2">
                    From: <strong>{feedback.name}</strong> ({feedback.email})
                  </div>
                  <p className="text-gray-700 text-base mb-4">{feedback.message}</p>
                  
                  {feedback.adminResponse && (
                    <div className="bg-blue-50 p-4 border-2 border-blue-200 rounded-md mb-4">
                      <h4 className="font-bold text-blue-900 mb-2 uppercase">Admin Response:</h4>
                      <p className="text-blue-800 text-base">{feedback.adminResponse}</p>
                      <p className="text-xs text-blue-600 mt-2">
                        Responded on: {new Date(feedback.respondedAt).toLocaleString()}
                      </p>
                    </div>
                  )}

                  {respondingTo === feedback.id && (
                    <ResponseForm
                      onSubmit={(response) => handleRespond(feedback.id, response)}
                      onCancel={() => setRespondingTo(null)}
                    />
                  )}
                </div>
                
                <div className="flex flex-col space-y-2 ml-4">
                  {!feedback.isRead && (
                    <button
                      onClick={() => handleMarkAsRead(feedback.id)}
                      className="text-blue-600 hover:text-[#E07A5F] text-sm transition-colors duration-200 uppercase"
                    >
                      Mark as Read
                    </button>
                  )}
                  {!feedback.adminResponse && (
                    <button
                      onClick={() => setRespondingTo(feedback.id)}
                      className="text-green-600 hover:text-[#E07A5F] text-sm transition-colors duration-200 uppercase"
                    >
                      Respond
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(feedback.id)}
                    className="text-red-600 hover:text-red-800 text-sm transition-colors duration-200 uppercase"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="text-xs text-gray-500 mt-4">
                Submitted: {new Date(feedback.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>

        {feedbacks.content.length === 0 && (
          <div className="text-center py-16 bg-white border-2 border-black rounded-lg">
            <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-light text-black mb-2 uppercase">
              {showUnreadOnly ? 'No Unread Feedback' : 'No Feedback Yet'}
            </h3>
            <p className="text-gray-600 text-base">No feedback has been submitted yet.</p>
          </div>
        )}

        {feedbacks.totalPages > 1 && (
          <div className="flex justify-center items-center space-x-2 mt-12">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="p-2 border-2 border-black disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E07A5F] hover:text-white transition-colors duration-200"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            {Array.from({ length: feedbacks.totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i)}
                className={`px-4 py-2 border-2 border-black font-light uppercase text-sm transition-colors duration-200 ${
                  currentPage === i
                    ? 'bg-black text-white'
                    : 'bg-white text-black hover:bg-[#E07A5F] hover:text-white'
                }`}
              >
                {i + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(Math.min(feedbacks.totalPages - 1, currentPage + 1))}
              disabled={currentPage === feedbacks.totalPages - 1}
              className="p-2 border-2 border-black disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#E07A5F] hover:text-white transition-colors duration-200"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// Response Form Component
const ResponseForm = ({ onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <div className="bg-gray-50 p-4 border-2 border-gray-200 rounded-md mt-4">
      <h4 className="font-light text-black mb-2 uppercase">Send Response</h4>
      <form onSubmit={handleSubmit((data) => onSubmit(data.response))} className="space-y-4">
        <textarea
          {...register('response', { required: 'Response is required' })}
          placeholder="Type your response here..."
          rows="3"
          className="w-full px-4 py-3 border-2 border-gray-300 focus:border-[#E07A5F] focus:outline-none rounded-md"
        ></textarea>
        {errors.response && <p className="text-red-600 text-sm">{errors.response.message}</p>}
        <div className="flex space-x-2">
          <button
            type="submit"
            className="bg-black text-white px-4 py-2 font-medium uppercase text-sm hover:bg-[#E07A5F] transition-colors duration-200 rounded-md"
          >
            Send Response
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="border-2 border-black text-black px-4 py-2 font-light uppercase text-sm hover:bg-[#E07A5F] hover:text-white transition-colors duration-200 rounded-md"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

// Protected Route Component (unchanged)
const ProtectedRoute = ({ children }) => {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center pt-16">
        <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return user ? children : <Navigate to="/admin/login" />;
};

// App Component
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-[#F5F5F0]">
          <style>
            {`
              @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700;800&display=swap');
              
              body {
                font-family: 'Inter', sans-serif;
              }
              
              .prose p {
                margin-bottom: 1.5rem;
                line-height: 1.75;
              }
              
              .underline {
                text-decoration: underline;
                text-decoration-color: #E07A5F;
                text-decoration-thickness: 4px;
              }
              
              input, textarea, select {
                transition: border-color 0.2s ease;
              }
              
              @media (max-width: 768px) {
                .text-5xl {
                  font-size: 2.5rem;
                }
                
                .text-4xl {
                  font-size: 2rem;
                }
                
                .text-3xl {
                  font-size: 1.75rem;
                }
                
                .text-2xl {
                  font-size: 1.5rem;
                }
                
                .text-lg {
                  font-size: 1rem;
                }
                
                .text-base {
                  font-size: 0.875rem;
                }
                
                .text-sm {
                  font-size: 0.75rem;
                }
                
                .px-4 {
                  padding-left: 1rem;
                  padding-right: 1rem;
                }
                
                .py-8 {
                  padding-top: 2rem;
                  padding-bottom: 2rem;
                }
                
                .max-w-7xl {
                  max-width: 100%;
                }
                
                .max-w-4xl {
                  max-width: 100%;
                }
                
                .max-w-md {
                  max-width: 100%;
                }
                
                .grid-cols-3 {
                  grid-template-columns: 1fr;
                }
                
                .grid-cols-2 {
                  grid-template-columns: 1fr;
                }
                
                .lg\\:w-1\\/2 {
                  width: 100%;
                }
              }
            `}
          </style>
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/blog/:id" element={<BlogDetail />} />
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/blogs" 
              element={
                <ProtectedRoute>
                  <AdminBlogs />
                </ProtectedRoute>
              } 
            />
              <Route 
              path="/blogss" 
              element={
                <ProtectedRoute>
                  <ExploreArticles />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/blogs/create" 
              element={
                <ProtectedRoute>
                  <BlogForm />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/blogs/edit/:id" 
              element={
                <ProtectedRoute>
                  <BlogForm isEdit={true} />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin/feedback" 
              element={
                <ProtectedRoute>
                  <AdminFeedback />
                </ProtectedRoute>
              } 
            />
          </Routes>
          <Toaster 
            position="top-right"
            toastOptions={{
              style: {
                border: '2px solid #000',
                fontFamily: 'Inter, sans-serif',
                fontWeight: '500'
              }
            }}
          />
        </div>
      </Router>
    </AuthProvider>
  );
};

export default App;