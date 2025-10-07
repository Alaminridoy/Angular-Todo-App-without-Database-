import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Todo } from './model';
import {FormsModule} from '@angular/forms';
import {NgFor} from '@angular/common';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NgFor],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    todoList : Todo[] = [];
    todo :  Todo= this.initialValue;
  get initialValue(): Todo {
    return { Title: '', Id: null };
  }
  addTodo(): void {

    if(this.todo.Id){

      //update the todo

      const index = this.todoList;
      for (let i = 0; i < index.length; i++) {
        if (index[i].Id === this.todo.Id) {
          index[i] = {...this.todo};
          break;
        }
      }

    }else {

      //create new todo

      this.todo.Id = Date.now();
      this.todoList.push({...this.todo});
    }
    console.log(this.todo);
    console.log(this.todoList);
    this.todo = this.initialValue;

  }

  editTodo(item: Todo): void {
    this.todo = {...item};
  }

  deletetodo(item : Todo): void {
    this.todoList = this.todoList.filter(t => t.Id !== item.Id);
    if(this.todo.Id === item.Id){
      this.todo.Title = '';
      this.todo.Id = null;
    }

    // const index = this.todoList;
    // for (let i = 0; i < index.length; i++) {
    //   if (index[i].Id === item.Id) {
    //     index.splice(i, 1);
    //     break;
    //   }
    // }
    // if(this.todo.Id === item.Id){
    //   this.todo.Title = '';
    //   this.todo.Id = null;
    // }
    // console.log(this.todoList);
  }
}
