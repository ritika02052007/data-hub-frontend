// Saari backend calls yahin hain. URL .env se aata hai (VITE_API_URL).
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

async function request(path, options) {
  let res;
  try {
    res = await fetch(`${BASE}${path}`, options);
  } catch {
    throw new Error('Server se connect nahi ho paya. Backend chal raha hai?');
  }

  let data = null;
  try {
    data = await res.json();
  } catch {
    /* response me JSON nahi tha */
  }

  if (!res.ok) {
    throw new Error((data && data.error) || `Request fail hui (status ${res.status})`);
  }
  return data;
}

export const getPosts = () => request('/api/posts');

// formData: title, content, image (optional). Content-Type khud mat set karo.
export const createPost = (formData) =>
  request('/api/posts', { method: 'POST', body: formData });

export const deletePost = (id) => request(`/api/posts/${id}`, { method: 'DELETE' });
