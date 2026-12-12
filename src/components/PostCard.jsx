import { useState } from 'react';

function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export default function PostCard({ post, onDelete }) {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm('Ye post delete karna hai?')) return;
    setDeleting(true);
    await onDelete(post._id);
    setDeleting(false); // fail hone par button wapas active ho jaye
  };

  return (
    <article className="card">
      {post.thumbnail && <img className="thumb" src={post.thumbnail} alt={post.title} loading="lazy" />}
      <div className="card-body">
        <h3>{post.title}</h3>
        <p className="meta">
          {formatDate(post.createdAt)}
          {post.authorId?.name ? ` by ${post.authorId.name}` : ''}
        </p>
        <p className="text">{post.content}</p>
      </div>
      <div className="card-foot">
        <button className="btn btn-danger" onClick={handleDelete} disabled={deleting}>
          {deleting ? 'Deleting…' : 'Delete'}
        </button>
      </div>
    </article>
  );
}
