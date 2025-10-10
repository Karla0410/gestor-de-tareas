import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  constructor(private router: Router) {}

  register() {
    // Aquí iría la lógica de registro
    // Por ahora, solo navegamos al menú
    this.router.navigate(['/menu']);
  }
}
