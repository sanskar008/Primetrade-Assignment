import api from "./api";

export interface Task {
  id: number;
  title: string;
  description: string;
  status: "pending" | "completed";
  userId: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskData {
  title: string;
  description: string;
  status?: "pending" | "completed";
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  status?: "pending" | "completed";
}

export interface TasksResponse {
  success: boolean;
  message: string;
  data: {
    tasks: Task[];
    total: number;
    page: number;
    totalPages: number;
  };
}

export interface TaskResponse {
  success: boolean;
  message: string;
  data: Task;
}

export const taskService = {
  async getTasks(page: number = 1, limit: number = 10): Promise<TasksResponse> {
    const response = await api.get<TasksResponse>(
      `/tasks?page=${page}&limit=${limit}`,
    );
    return response.data;
  },

  async getTask(id: number): Promise<TaskResponse> {
    const response = await api.get<TaskResponse>(`/tasks/${id}`);
    return response.data;
  },

  async createTask(data: CreateTaskData): Promise<TaskResponse> {
    const response = await api.post<TaskResponse>("/tasks", data);
    return response.data;
  },

  async updateTask(id: number, data: UpdateTaskData): Promise<TaskResponse> {
    const response = await api.put<TaskResponse>(`/tasks/${id}`, data);
    return response.data;
  },

  async deleteTask(id: number): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },
};
