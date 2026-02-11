import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { UserService } from '../../user.service';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent implements OnInit {
  // Değişkenler
  users: any[] = [];
  cryptoList: any[] = [];
  selectedUser: any = null;

  // Enjeksiyonlar
  userService = inject(UserService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.loadUsers();      
   
  }

  

  // --- KULLANICI İŞLEMLERİ ---
  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = [...data];
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Yükleme hatası:', err)
    });
  }

  deleteUser(id: number) {
    if (confirm('Bu kullanıcıyı silmek istediğinize emin misiniz?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.users = this.users.filter(user => user.id !== id);
          this.cdr.detectChanges();
        },
        error: (err) => alert('Silme başarısız.')
      });
    }
  }

  editUser(user: any) {
    this.selectedUser = { ...user };
  }

  updateUser() {
    if (this.selectedUser) {
      this.userService.updateUser(this.selectedUser.id, this.selectedUser).subscribe({
        next: (updated) => {
          const index = this.users.findIndex(u => u.id === updated.id);
          this.users[index] = updated;
          this.selectedUser = null;
          this.cdr.detectChanges();
          alert('Güncellendi!');
        },
        error: (err) => alert('Hata oluştu!')
      });
    }
  }
}