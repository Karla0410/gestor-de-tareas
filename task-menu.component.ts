import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar.component'; // Importa el sidebar

@Component({
  selector: 'app-task-menu',
  standalone: true,
  imports: [CommonModule, RouterLink, SidebarComponent], // Añade SidebarComponent
  templateUrl: './task-menu.component.html',
  styleUrl: './task-menu.component.css'
})
export class TaskMenuComponent {
  isSidebarVisible = false; // Controla la visibilidad

  toggleSidebar() {
    this.isSidebarVisible = !this.isSidebarVisible;
  }
}
