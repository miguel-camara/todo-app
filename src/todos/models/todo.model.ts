import { v4 as uuid } from 'uuid'

export class Todo {
  id: string;
  description: string;
  done: boolean;
  creatAT: Date;

  constructor(description: string) {
    this.id = uuid();
    this.description = description;
    this.done = false;
    this.creatAT = new Date();
  }
}
