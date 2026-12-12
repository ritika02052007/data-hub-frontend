import { useCallback, useEffect, useState } from 'react';
import { createPost, deletePost, getPosts } from './api.js';
import PostForm from './components/PostForm.jsx';
import PostCard from './components/PostCard.jsx';
import './App.css';

export default function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notice, setNotice] = useState(null);

  // ---------- GET ----------
  const loadPosts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setPosts(await getPosts());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // notice 3 sec baad hat jata hai
  useEffect(() => {
    if (!notice) return;
    const t = setTimeout(() => setNotice(null), 3000);
    return () => clearTimeout(t);
  }, [notice]);

  // ---------- POST ----------
  const handleCreate = async (formData) => {
    const created = await createPost(formData); // error PostForm me dikhta hai
    setPosts((prev) => [created, ...prev]);
    setNotice({ type: 'ok', text: 'Post published' });
  };

  // ---------- DELETE ----------
  const handleDelete = async (id) => {
    try {
      await deletePost(id);
      setPosts((prev) => prev.filter((p) => p._id !== id)); // DOM update
      setNotice({ type: 'ok', text: 'Post deleted' });
    } catch (err) {
      setNotice({ type: 'err', text: err.message });
    }
  };

  return (
    <div className="page">
      <header className="masthead">
        <h1>Data Hub</h1>
        <p>React se Express aur MongoDB tak ka poora pipeline.</p>
      </header>

      <main className="layout">
        <section className="compose" aria-label="New post">
          <h2>New post</h2>
          <PostForm onSubmit={handleCreate} />
        </section>

        <section className="feed" aria-label="Posts">
          <div className="feed-head">
            <h2>Posts</h2>
            {!loading && !error && <span className="count">{posts.length}</span>}
          </div>

          {loading && (
            <div className="state" role="status">
              <span className="spinner" aria-hidden="true" /> Loading…
            </div>
          )}

          {error && (
            <div className="state state-error" role="alert">
              <p>{error}</p>
              <button className="btn" onClick={loadPosts}>
                Try again
              </button>
            </div>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="state">Abhi koi post nahi hai. Form bharke pehla post banao.</div>
          )}

          <div className="grid">
            {posts.map((post) => (
              <PostCard key={post._id} post={post} onDelete={handleDelete} />
            ))}
          </div>
        </section>
      </main>

      {notice && (
        <div className={`toast toast-${notice.type}`} role="status">
          {notice.text}
        </div>
      )}
    </div>
  );
}
