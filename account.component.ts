import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-account',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './account.component.html',
  styleUrls: ['./account.component.css']
})
export class AccountComponent implements OnInit {
  @ViewChild('fileInput') fileInput!: ElementRef;

  userName: string = 'Karla Pesqueira';
  userEmail: string = 'tu@email.com';
  profilePictureUrl: string = '/assets/images/profile-picture.png';

  constructor(private router: Router) {}

  ngOnInit(): void {}

  // --- AÑADE ESTAS FUNCIONES ---

  changeProfilePicture() {
    this.fileInput.nativeElement.click();
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      const reader = new FileReader();
      reader.onload = e => this.profilePictureUrl = reader.result as string;
      reader.readAsDataURL(file);
    }
  }

  logout() {
    this.router.navigate(['/login']);
  }
}