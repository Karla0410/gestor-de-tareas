import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent {
  notificationsEnabled = true;
  isDarkMode = false;
  shareData = false;

  toggleDarkMode() {
    document.body.classList.toggle('dark-mode', this.isDarkMode);
  }

  saveSettings() {
    alert('Cambios guardados correctamente 🎉');
    console.log({
      notificaciones: this.notificationsEnabled,
      modoOscuro: this.isDarkMode,
      compartirDatos: this.shareData
    });
  }
}


