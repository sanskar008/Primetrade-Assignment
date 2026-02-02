import Task, { TaskStatus } from "../models/Task";
import { AppError } from "../middlewares/errorHandler";
import { CreateTaskInput, UpdateTaskInput } from "../validators/task.validator";
import { UserRole } from "../models/User";

export class TaskService {
  async createTask(userId: number, data: CreateTaskInput): Promise<Task> {
    const task = await Task.create({
      ...data,
      userId,
      status: data.status as TaskStatus,
    });

    return task;
  }

  async getTasks(
    userId: number,
    userRole: UserRole,
    page: number = 1,
    limit: number = 10,
  ): Promise<{
    tasks: Task[];
    total: number;
    page: number;
    totalPages: number;
  }> {
    const offset = (page - 1) * limit;

    const whereClause = userRole === UserRole.ADMIN ? {} : { userId };

    const { count, rows } = await Task.findAndCountAll({
      where: whereClause,
      limit,
      offset,
      order: [["createdAt", "DESC"]],
    });

    return {
      tasks: rows,
      total: count,
      page,
      totalPages: Math.ceil(count / limit),
    };
  }

  async getTaskById(
    taskId: number,
    userId: number,
    userRole: UserRole,
  ): Promise<Task> {
    const task = await Task.findByPk(taskId);

    if (!task) {
      throw new AppError("Task not found", 404);
    }

    // Users can only view their own tasks, admins can view all
    if (userRole !== UserRole.ADMIN && task.userId !== userId) {
      throw new AppError("Forbidden: You can only access your own tasks", 403);
    }

    return task;
  }

  async updateTask(
    taskId: number,
    userId: number,
    userRole: UserRole,
    data: UpdateTaskInput,
  ): Promise<Task> {
    const task = await this.getTaskById(taskId, userId, userRole);

    await task.update({
      ...data,
      status: data.status as TaskStatus,
    });

    return task;
  }

  async deleteTask(
    taskId: number,
    userId: number,
    userRole: UserRole,
  ): Promise<void> {
    const task = await this.getTaskById(taskId, userId, userRole);

    await task.destroy();
  }
}
