export interface Task {
  id: string;
  title: string;
  description: string | null;
  done: boolean;
  userId: string;
  createdAt: string;
}

export interface CreateTaskPayload {
  title: string;
  description: string | null;
}
