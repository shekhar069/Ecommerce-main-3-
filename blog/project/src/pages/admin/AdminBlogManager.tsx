import { useState, useEffect } from 'react';
import { Edit, Trash2, Plus } from 'lucide-react';
import { blogAPI } from '../../api/blogAPI';
import { Loading } from '../../components/Loading';
import { Message } from '../../components/Message';

interface Blog {
  _id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
}

interface FormData {
  title: string;
  content: string;
  author: string;
}

const AdminBlogManager = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    title: '',
    content: '',
    author: '',
  });

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getBlogs();
      setBlogs(response.data || []);
    } catch (err: any) {
      setError('Failed to fetch blogs');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.title || !formData.content || !formData.author) {
      setError('Please fill in all fields');
      return;
    }

    try {
      if (editingId) {
        await blogAPI.updateBlog(editingId, formData);
        setMessage('Blog updated successfully');
      } else {
        await blogAPI.createBlog(formData);
        setMessage('Blog created successfully');
      }

      setFormData({ title: '', content: '', author: '' });
      setEditingId(null);
      setShowForm(false);
      fetchBlogs();
    } catch (err: any) {
      setError('Failed to save blog');
      console.error(err);
    }
  };

  const handleEdit = (blog: Blog) => {
    setFormData({
      title: blog.title,
      content: blog.content,
      author: blog.author,
    });
    setEditingId(blog._id);
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await blogAPI.deleteBlog(id);
        setMessage('Blog deleted successfully');
        fetchBlogs();
      } catch (err: any) {
        setError('Failed to delete blog');
        console.error(err);
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ title: '', content: '', author: '' });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  if (loading) return <Loading />;

  return (
    <div>
      {error && <Message type="error" message={error} onClose={() => setError('')} />}
      {message && (
        <Message type="success" message={message} onClose={() => setMessage('')} />
      )}

      <div className="admin-header">
        <h1 className="admin-title">Manage Blogs</h1>
        <div className="admin-actions">
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(true)}
          >
            <Plus size={20} style={{ marginRight: '0.5rem' }} />
            Add New Blog
          </button>
        </div>
      </div>

      {showForm && (
        <div className="edit-modal">
          <div className="edit-modal-content">
            <h2 style={{ marginBottom: '1.5rem' }}>
              {editingId ? 'Edit Blog' : 'Create New Blog'}
            </h2>

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="title" className="form-label">
                  Title
                </label>
                <input
                  id="title"
                  type="text"
                  name="title"
                  className="form-input"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="author" className="form-label">
                  Author
                </label>
                <input
                  id="author"
                  type="text"
                  name="author"
                  className="form-input"
                  value={formData.author}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="content" className="form-label">
                  Content
                </label>
                <textarea
                  id="content"
                  name="content"
                  className="form-textarea"
                  value={formData.content}
                  onChange={handleChange}
                  style={{ minHeight: '250px' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingId ? 'Update' : 'Create'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {blogs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">📝</div>
          <div className="empty-state-title">No blogs yet</div>
          <div className="empty-state-text">Create your first blog to get started</div>
        </div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Author</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {blogs.map((blog) => (
                <tr key={blog._id}>
                  <td>{blog.title}</td>
                  <td>{blog.author}</td>
                  <td>{formatDate(blog.createdAt)}</td>
                  <td>
                    <button
                      onClick={() => handleEdit(blog)}
                      className="btn btn-secondary btn-sm"
                      style={{ marginRight: '0.5rem' }}
                    >
                      <Edit size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(blog._id)}
                      className="btn btn-danger btn-sm"
                    >
                      <Trash2 size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminBlogManager;
