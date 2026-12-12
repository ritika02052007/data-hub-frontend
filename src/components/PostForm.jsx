import { useEffect, useRef, useState } from 'react';

const MAX_MB = 5;

export default function PostForm({ onSubmit }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const fileRef = useRef(null);

  // preview ka temporary URL saaf karo
  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleFile = (e) => {
    const file = e.target.files[0];
    setError(null);
    if (!file) {
      setImage(null);
      setPreview(null);
      return;
    }
    if (!file.type.startsWith('image/')) {
      setError('Sirf image file choose karo');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_MB * 1024 * 1024) {
      setError(`Image ${MAX_MB} MB se chhoti honi chahiye`);
      e.target.value = '';
      return;
    }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    setImage(null);
    setPreview(null);
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('content', content.trim());
      if (image) formData.append('image', image);

      await onSubmit(formData);

      setTitle('');
      setContent('');
      clearImage();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>
        Title
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          maxLength={120}
          required
        />
      </label>

      <label>
        Content
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={5}
          required
        />
      </label>

      <label>
        Thumbnail (optional)
        <input type="file" accept="image/*" onChange={handleFile} ref={fileRef} />
      </label>

      {preview && (
        <div className="preview">
          <img src={preview} alt="Selected thumbnail preview" />
          <button type="button" className="btn btn-ghost" onClick={clearImage}>
            Remove image
          </button>
        </div>
      )}

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? 'Publishing…' : 'Publish post'}
      </button>
    </form>
  );
}
