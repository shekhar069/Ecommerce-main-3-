import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { blogAPI } from '../api/blogAPI';
import { commentAPI } from '../api/commentAPI';
import { Loading } from '../components/Loading';
import { Message } from '../components/Message';

interface Blog {
  _id: string;
  title: string;
  content: string;
  author: string;
  createdAt: string;
  updatedAt: string;
}

interface Comment {
  _id: string;
  text: string;
  author: string;
  blogId: string;
  createdAt: string;
}

export const SingleBlog = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const [commentForm, setCommentForm] = useState({
    text: '',
    author: '',
  });

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  useEffect(() => {
    fetchBlog();
    fetchComments();
  }, [id]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      const response = await blogAPI.getSingleBlog(id!);
      setBlog(response.data);
      setError('');
    } catch (err: any) {
      setError('Failed to fetch blog');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const fetchComments = async () => {
    try {
      const response = await commentAPI.getAllComments();
      const blogComments = response.data.filter(
        (comment: Comment) => comment.blogId === id
      );
      setComments(blogComments);
    } catch (err: any) {
      console.error('Failed to fetch comments', err);
    }
  };

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!commentForm.text.trim() || !commentForm.author.trim()) {
      setError('Please fill in all fields');
      return;
    }

    try {
      setCommentLoading(true);
      await commentAPI.createComment({
        text: commentForm.text,
        author: commentForm.author,
        blogId: id,
      });

      setCommentForm({ text: '', author: '' });
      setMessage('Comment added successfully');
      fetchComments();
    } catch (err: any) {
      setError('Failed to add comment');
      console.error(err);
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await commentAPI.deleteComment(commentId);
        setMessage('Comment deleted successfully');
        fetchComments();
      } catch (err: any) {
        setError('Failed to delete comment');
        console.error(err);
      }
    }
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) return <Loading />;
  if (!blog) return <div className="container">Blog not found</div>;

  return (
    <div className="container container-sm" style={{ marginTop: '2rem' }}>
      {error && <Message type="error" message={error} onClose={() => setError('')} />}
      {message && (
        <Message type="success" message={message} onClose={() => setMessage('')} />
      )}

      <button
        onClick={() => navigate('/')}
        className="btn btn-outline btn-sm"
        style={{ marginBottom: '1.5rem' }}
      >
        <ArrowLeft style={{ display: 'inline', marginRight: '0.5rem' }} size={18} />
        Back to Blogs
      </button>

      <article className="blog-detail">
        <div className="blog-detail-header">
          <h1 className="blog-detail-title">{blog.title}</h1>
          <div className="blog-detail-meta">
            <span>
              <strong>Author:</strong> {blog.author}
            </span>
            <span>
              <strong>Published:</strong> {formatDate(blog.createdAt)}
            </span>
            {blog.updatedAt !== blog.createdAt && (
              <span>
                <strong>Updated:</strong> {formatDate(blog.updatedAt)}
              </span>
            )}
          </div>
        </div>
        <div className="blog-detail-content">
          {blog.content.split('\n').map((paragraph, idx) => (
            paragraph.trim() && (
              <p key={idx} style={{ marginBottom: '1rem' }}>
                {paragraph}
              </p>
            )
          ))}
        </div>
      </article>

      <section className="comments-section" style={{ marginTop: '2rem' }}>
        <h2 className="comments-header">Comments</h2>

        <form onSubmit={handleCommentSubmit} className="comment-form">
          <div className="form-group">
            <label htmlFor="author" className="form-label">
              Your Name
            </label>
            <input
              id="author"
              type="text"
              className="form-input"
              placeholder="Enter your name"
              value={commentForm.author}
              onChange={(e) =>
                setCommentForm({ ...commentForm, author: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="comment" className="form-label">
              Your Comment
            </label>
            <textarea
              id="comment"
              className="form-textarea"
              placeholder="Write your comment here..."
              value={commentForm.text}
              onChange={(e) =>
                setCommentForm({ ...commentForm, text: e.target.value })
              }
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={commentLoading}
          >
            {commentLoading ? 'Posting...' : 'Post Comment'}
          </button>
        </form>

        {comments.length === 0 ? (
          <div className="empty-state" style={{ padding: '2rem 0' }}>
            <div className="empty-state-title">No comments yet</div>
            <div className="empty-state-text">
              Be the first to comment on this blog
            </div>
          </div>
        ) : (
          <div className="comment-list">
            {comments.map((comment) => (
              <div key={comment._id} className="comment-item">
                <div className="comment-author">{comment.author}</div>
                <div className="comment-date">{formatDate(comment.createdAt)}</div>
                <div className="comment-text">{comment.text}</div>
                {(user?.role === 'admin' || user?.email === comment.author) && (
                  <button
                    onClick={() => handleDeleteComment(comment._id)}
                    className="btn btn-danger btn-sm"
                    style={{ marginTop: '0.75rem' }}
                  >
                    Delete
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
