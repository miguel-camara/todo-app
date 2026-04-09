import "./style.css";
import { App } from "./todos/app";

import Store from "./store/todo.store";

App("#app");
Store.initStore();
