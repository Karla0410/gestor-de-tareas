import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-view-all-tasks',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './view-all-tasks.component.html',
  styleUrls: ['./view-all-tasks.component.css']
})
export class ViewAllTasksComponent implements OnInit {
  
  tasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks() {
    this.tasks = this.taskService.getTasks();
  }

  onComplete(task: Task) {
    this.taskService.completeTask(task);
    this.loadTasks(); // Recarga la lista para que la tarea completada desaparezca
  }

  onDelete(task: Task) {
    this.taskService.deleteTask(task);
    this.loadTasks(); // Recarga la lista para que la tarea eliminada desaparezca
  }
}
