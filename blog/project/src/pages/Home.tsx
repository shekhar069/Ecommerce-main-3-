import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { blogAPI } from '../api/blogAPI';
import { Loading } from '../components/Loading';

interface Blog {
  _id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

export const Home = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<Blog[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    filterBlogs();
  }, [searchTerm, blogs]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getBlogs();
      setBlogs(response.data || []);
      setError('');
    } catch (err: any) {
      setError('Failed to fetch blogs');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filterBlogs = () => {
    if (!searchTerm.trim()) {
      setFilteredBlogs(blogs);
      return;
    }

    const term = searchTerm.toLowerCase();
    const filtered = blogs.filter(
      (blog) =>
        blog.title.toLowerCase().includes(term) ||
        blog.content.toLowerCase().includes(term)
    );
    setFilteredBlogs(filtered);
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (loading) return <Loading />;

  return (
    <div className="container">
      <section style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <h1
          style={{
            fontSize: '2.5rem',
            fontWeight: '700',
            marginBottom: '0.5rem',
            color: '#1e293b',
          }}
        >
          Explore Blogs
        </h1>
        <p style={{ color: '#64748b', fontSize: '1.0625rem' }}>
          Discover insightful articles from our community
        </p>
      </section>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search blogs by title or content..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn btn-primary">
          <Search size={20} />
        </button>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {filteredBlogs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <div className="empty-state-title">No blogs found</div>
          <div className="empty-state-text">
            {searchTerm
              ? 'Try adjusting your search terms'
              : 'No blogs available yet'}
          </div>
        </div>
      ) : (
        <>
          <p style={{ marginBottom: '1.5rem', color: '#64748b' }}>
            Found {filteredBlogs.length} blog{filteredBlogs.length !== 1 ? 's' : ''}
          </p>
          <div className="grid grid-2">
            {filteredBlogs.map((blog) => (
              <article key={blog._id} className="blog-card">
                <div className="blog-card-content">
                  <h2 className="blog-title">{blog.title}</h2>
                  <p className="blog-description">{blog.content}</p>
                  <div className="blog-meta">
                    <span className="blog-author">By {blog.author}</span>
                    <span className="blog-date">{formatDate(blog.createdAt)}</span>
                  </div>
                  <div className="blog-actions">
                    <Link to={`/blog/${blog._id}`} className="btn btn-primary">
                      Read More
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
