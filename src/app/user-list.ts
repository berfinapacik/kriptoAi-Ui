import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // *ngFor için gerekli
import { UserService } from './user.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html', // Klasördeki ismin 'user-list.html' ise böyle kalmalı
  styleUrl: './user-list.css'      // Klasördeki ismin 'user-list.css' ise böyle kalmalı
})
export class UserListComponent implements OnInit {
  users: any[] = [];
  userService = inject(UserService);

  ngOnInit() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        console.log('Kullanıcılar yüklendi:', data);
      },
      error: (err) => console.error('Hata oluştu:', err)
    });
  }
}


