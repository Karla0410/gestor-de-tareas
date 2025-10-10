import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // <-- Importa RouterLink

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink], // <-- Añádelo aquí
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent {}
