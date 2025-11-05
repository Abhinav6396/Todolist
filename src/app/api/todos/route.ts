import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, CreateTodoDto, UpdateTodoDto } from '@/types/todo';

// CORS headers
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization',
};

// In-memory storage for todos
let todos: Todo[] = [
  {
    id: '1',
    text: 'Learn Next.js',
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    text: 'Build a todo app',
    completed: false,
    createdAt: new Date().toISOString(),
  },
];

// Helper to simulate network delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function GET(request: NextRequest) {
  await delay(300);
  return NextResponse.json(todos, { 
    headers: corsHeaders 
  });
}

export async function POST(request: NextRequest) {
  await delay(300);
  const data: CreateTodoDto = await request.json();
  
  const newTodo: Todo = {
    ...data,
    id: uuidv4(),
    completed: data.completed ?? false,
    createdAt: new Date().toISOString(),
  };
  
  todos.push(newTodo);
  return NextResponse.json(newTodo, { 
    status: 201,
    headers: corsHeaders
  });
}

export async function PUT(request: NextRequest) {
  await delay(300);
  const { id, ...updates } = await request.json();
  
  const todoIndex = todos.findIndex((t) => t.id === id);
  
  if (todoIndex === -1) {
    return NextResponse.json(
      { error: 'Todo not found' }, 
      { 
        status: 404,
        headers: corsHeaders
      }
    );
  }
  
  const updatedTodo = {
    ...todos[todoIndex],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  todos[todoIndex] = updatedTodo;
  return NextResponse.json(updatedTodo, { headers: corsHeaders });
}

export async function DELETE(request: NextRequest) {
  await delay(300);
  const { id } = await request.json();
  
  const todoIndex = todos.findIndex((t) => t.id === id);
  
  if (todoIndex === -1) {
    return NextResponse.json(
      { error: 'Todo not found' }, 
      { 
        status: 404,
        headers: corsHeaders
      }
    );
  }
  
  todos = todos.filter((t) => t.id !== id);
  return NextResponse.json(
    { success: true },
    { headers: corsHeaders }
  );
}

// Handle OPTIONS method for CORS preflight
// This is needed for CORS preflight requests
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      ...corsHeaders,
      'Access-Control-Max-Age': '86400', // 24 hours
    },
  });
}
