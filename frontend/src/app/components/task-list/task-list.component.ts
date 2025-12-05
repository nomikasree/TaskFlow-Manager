import { Component, OnInit } from '@angular/core';
import { TaskService } from '../../services/task.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html'
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  taskTitle = "";

  constructor(private taskService: TaskService) {}

  ngOnInit() { this.loadTasks(); }

  loadTasks() { this.taskService.getTasks().subscribe(res => this.tasks = res); }

  addTask() {
    if (!this.taskTitle.trim()) return;
    this.taskService.addTask({ title: this.taskTitle, completed: false })
      .subscribe(() => { this.taskTitle = ""; this.loadTasks(); });
  }

  toggleTask(task: any) { this.taskService.updateTask(task.id, task).subscribe(); }

  deleteTask(id: number) { this.taskService.deleteTask(id).subscribe(() => this.loadTasks()); }
}