import request from '../utils/request';

export const getTaskList = (params: {
  page: number;
  size: number;
  taskLevel?: string;
  schoolYear?: string;
  semester?: string;
  name?: string;
}) => {
  return request.get('/api/task/list', { params });
};

export const createTask = (data: any) => {
  return request.post('/api/task/create', data);
};

export const updateTask = (data: any) => {
  return request.put('/api/task/update', data);
};

export const deleteTask = (id: number) => {
  return request.delete(`/api/task/delete/${id}`);
};

export const getTaskById = (id: number) => {
  return request.get(`/api/task/${id}`);
};
