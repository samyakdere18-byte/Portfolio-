const API_BASE = (import.meta.env.VITE_API_URL || '')
  .replace(/\/+$/, '')
  .replace(/\/api$/i, '') + '/api';

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_BASE}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.message || `API request failed (${response.status})`);
  }
  return payload;
}

export async function fetchProjects({ category = 'All', featured = false } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'All' && category !== 'Featured') {
    params.set('category', category);
  }
  if (featured || category === 'Featured') {
    params.set('featured', 'true');
  }
  const query = params.toString() ? `?${params.toString()}` : '';
  return request(`/projects${query}`);
}

export async function fetchProjectById(id) {
  return request(`/projects/${id}`);
}

export async function fetchSkills() {
  return request('/skills');
}

export async function fetchExtracurriculars(type) {
  const query = type ? `?type=${encodeURIComponent(type)}` : '';
  return request(`/extracurriculars${query}`);
}

export async function submitContactMessage(formData) {
  return request('/contact', {
    method: 'POST',
    body: JSON.stringify(formData),
  });
}
