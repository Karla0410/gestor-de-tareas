import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-completed-tasks',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './completed-tasks.component.html',
  styleUrls: ['./completed-tasks.component.css']
})
export class CompletedTasksComponent implements OnInit { // <-- La palabra "export" es clave

  completedTasks: Task[] = [];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.completedTasks = this.taskService.getCompletedTasks();
  }
}