import axios from 'axios';

const API_URL = '/api/notes';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getAllNotes = async () => {
  const response = await api.get('/');
  return response.data;
};

export const getNoteById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

export const createNote = async (noteData) => {
  const response = await api.post('/', noteData);
  return response.data;
};

export const updateNote = async (id, noteData) => {
  const response = await api.put(`/${id}`, noteData);
  return response.data;
};

export const deleteNote = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

export const permanentlyDeleteNote = async (id) => {
  const response = await api.delete(`/${id}/permanent`);
  return response.data;
};

export const restoreNote = async (id) => {
  const response = await api.post(`/${id}/restore`);
  return response.data;
};

