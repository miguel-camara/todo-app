import { Todo } from '../todos/models/todo.model';

export const Filter = {
  All: 'all',
  Completed: 'completed',
  Pending: 'pending'
}


const state: { todos: Todo[], filter: string } = {
  todos: [],
  filter: Filter.All
}



const loadStore = () => {
  if (!localStorage.getItem('state')) return;

  const { todos = [], filter = Filter.All } = JSON.parse(localStorage.getItem('state') || '');

  state.todos = todos;
  state.filter = filter;
}

const initStore = () => {
  loadStore();
};


const saveToLocalStorage = () => {
  localStorage.setItem('state', JSON.stringify(state));
}

const getTodos = (filter = Filter.All): Todo[] => {

  loadStore();

  switch (filter) {
    case Filter.All:
      return [...state.todos];
    case Filter.Completed:
      return state.todos.filter(todo => todo.done);
    case Filter.Pending:
      return state.todos.filter(todo => !todo.done);
    default:
      throw new Error(`Option ${filter} is not valid`);
  }
};


const addTodo = (description: string) => {

  if (description.length === 0) throw new Error('Description is required');

  state.todos.push(new Todo(description));

  saveToLocalStorage();

}

const toggleTodo = (todoId: string) => {

  state.todos = state.todos.map(todo => {
    if (todo.id === todoId) todo.done = !todo.done
    return todo;
  })

  saveToLocalStorage();

}

const deletTodo = (todoId: string) => {
  state.todos = state.todos.filter(todo => todo.id !== todoId);
  saveToLocalStorage();

}
const deletCompleted = () => {
  console.log(state.todos);
  state.todos = state.todos.filter(todo => !todo.done);
  console.log(state.todos);

  saveToLocalStorage();

}

const setFilter = (newFileter = Filter.All) => {
  state.filter = newFileter;
  saveToLocalStorage();

}

const getCurrenFilter = () => {
  return state.filter;

}

export default {
  initStore,
  loadStore,
  addTodo,
  toggleTodo,
  deletCompleted,
  setFilter,
  getCurrenFilter,
  getTodos,
  deletTodo
}
