import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import { commentAPI } from '../../api/commentAPI';
import { Loading } from '../../components/Loading';
import { Message } from '../../components/Message';

interface Comment {
  _id: string;
  text: string;
  author: string;
  blogId: string;
  createdAt: string;
}

const AdminCommentManager = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchComments();
  }, []);

  const fetchComments = async () => {
    try {
      setLoading(true);
      const response = await commentAPI.getAllComments();
      setComments(response.data || []);
    } catch (err: any) {
      setError('Failed to fetch comments');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await commentAPI.deleteComment(id);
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
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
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
        <h1 className="admin-title">Manage Comments</h1>
      </div>

      {comments.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">💬</div>
          <div className="empty-state-title">No comments</div>
          <div className="empty-state-text">Comments will appear here when users add them</div>
        </div>
      ) : (
        <div className="card">
          <table className="table">
            <thead>
              <tr>
                <th>Author</th>
                <th>Comment</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {comments.map((comment) => (
                <tr key={comment._id}>
                  <td>{comment.author}</td>
                  <td>{comment.text.substring(0, 50)}...</td>
                  <td>{formatDate(comment.createdAt)}</td>
                  <td>
                    <button
                      onClick={() => handleDelete(comment._id)}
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

export default AdminCommentManager;
