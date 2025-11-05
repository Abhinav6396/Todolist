// Type definition for a single todo item
export type Todo = {
  id: string;
  text: string;
  completed: boolean;
  createdAt: string;
};

// Type for creating a new todo (without id and timestamps)
export type CreateTodoDto = {
  text: string;
  completed?: boolean;
};

// Type for updating an existing todo
export type UpdateTodoDto = {
  text?: string;
  completed?: boolean;
};
