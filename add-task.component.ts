import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Task, TaskService } from '../../services/task.service';

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './add-task.component.html',
  styleUrls: ['./add-task.component.css'] // ✅ plural
})
export class AddTaskComponent implements OnInit {
  showAddTaskForm = false;
  taskTitle: string = '';
  recentTasks: Task[] = [];

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRecentTasks();
  }

  loadRecentTasks() {
    this.recentTasks = this.taskService.getTasks().slice().reverse();
  }

  addNewTask() {
    if (!this.taskTitle.trim()) return;

    this.taskService.addTask(this.taskTitle);
    this.taskTitle = '';
    this.showAddTaskForm = false;
    this.loadRecentTasks();
  }
}



