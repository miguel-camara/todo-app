import html from './app.html?raw';
import todos from '../store/todo.store'
import { renderTodos } from './use-cases';
import { Filter } from '../store/todo.store';


const ElementsIds = {
  TodoList: 'todo-list',
  NewTodoInput: '#new-todo-input',
  CleanCompleted: 'clear-completed',
  TodoFilters: 'filtro',
}


export const App = (elementId: string) => {

  const displayTodos = () => {
    const todoList = todos.getTodos(todos.getCurrenFilter())
    renderTodos(ElementsIds.TodoList, todoList);
  }

  (() => {
    const app = document.createElement('div');
    app.innerHTML = html;
    document.querySelector(elementId)?.append(app);
    displayTodos();
  })();

  const newDescriptionInput = document.querySelector(ElementsIds.NewTodoInput);
  const todoListUl = document.getElementsByClassName(ElementsIds.TodoList)[0];
  const cleanCompletedButtom = document.getElementsByClassName(ElementsIds.CleanCompleted)[0];
  const filterTodoLi = document.getElementsByClassName(ElementsIds.TodoFilters);

  //  const todosPendientes

  const pendingCount = document.getElementById('pending-count');

  const todosPendientes = () => {
    pendingCount!.textContent = todos.getTodos(Filter.Pending).length.toString();
  }

  todosPendientes();

  newDescriptionInput?.addEventListener('keyup', (e: Event) => {
    const event = e as KeyboardEvent;
    const target = event.target as HTMLInputElement;

    if (event.code !== 'Enter') return;
    if (event.key.trim().length === 0) return;

    todos.addTodo(target.value || '');
    displayTodos();
    target.value = '';
    todosPendientes();

  })


  todoListUl.addEventListener('click', (event: Event) => {
    const element = (event.target as HTMLElement).closest('[data-id]');
    todos.toggleTodo(element?.getAttribute('data-id') || '');
    displayTodos();
    todosPendientes();
  })

  todoListUl.addEventListener('click', (e: Event) => {

    const event = (e.target as HTMLElement)

    if (event.className !== 'destroy') return;

    const element = event.closest('[data-id]');
    todos.deletTodo(element?.getAttribute('data-id') || '');
    displayTodos();
    todosPendientes();

  });

  cleanCompletedButtom.addEventListener('click', () => {
    todos.deletCompleted();
    displayTodos();
    todosPendientes();
  })


  for (const element of filterTodoLi) {
    // console.log(element);
    element.addEventListener('click', (e: Event) => {

      document.querySelectorAll('.filtro').forEach(ev => ev.classList.remove('selected'));

      const event = (e.target as HTMLElement)
      event.classList.add('selected')

      console.log(event.textContent);

      switch (event.textContent) {
        case 'Todos':
          todos.setFilter(Filter.All);
          break;
        case 'Completados':
          todos.setFilter(Filter.Completed);
          break;
        case 'Pendientes':
          todos.setFilter(Filter.Pending);
          break;
        default:
          todos.setFilter(Filter.All);
      }

      displayTodos();

    })

  }

};
