import { Todo } from "../models/todo.model";

export const createTodoHtml = (todo: Todo): HTMLElement => {
  if (!todo) throw new Error('Todo is requerid');


  const { done, id, description } = todo;

  const html = `
                <div class="view">
                    <input class="toggle" type="checkbox" ${done ? 'checked' : ''} title="input" >
                    <label>${description}</label>
                    <button class="destroy"></button>
                </div>
                <input class="edit" value="Create a TodoMVC template" title="input">
           `;

  const liElement = document.createElement('li');
  liElement.setAttribute('data-id', id);

  if (done) liElement.classList.add('completed');
  liElement.innerHTML = html;

  return liElement;
}
