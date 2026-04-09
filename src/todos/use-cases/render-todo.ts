import { Todo } from "../models/todo.model";
import { createTodoHtml } from "./index";

let element: Element;

export const renderTodos = (elementId: string, todos: Todo[] = []) => {



  if (!element)
    element = document.getElementsByClassName(elementId)[0];

  if (!element) throw new Error(`Element with id ${elementId} not found`)

  element.innerHTML = '';


  todos.forEach(todo => {

    element.append(createTodoHtml(todo));

  });


}
