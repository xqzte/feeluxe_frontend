import { api } from './client';

export async function uploadImage(file) {
  const formData = new FormData();
  formData.append('file', file);
  const result = await api.postForm('/api/media/upload', formData);
  return result.url;
}
