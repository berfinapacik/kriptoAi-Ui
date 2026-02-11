import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserDTO } from '../User/UserDTO';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  userDTO:UserDTO=new UserDTO("","","","","");
  

  submitted = false;

  onSubmit() {
    this.submitted = true;
    if (this.isFormValid()) {
      console.log('Form submitted:', this.userDTO.bindData());
      alert('Kayıt başarıyla tamamlandı!');
      this.resetForm();
    }
  }

  isFormValid(): boolean {
    return (
      this.userDTO.name.trim() !== '' &&
      this.userDTO.surname.trim() !== '' &&
      this.userDTO.email.trim() !== '' &&
      this.userDTO.password.trim() !== '' &&
      this.userDTO.phone.trim() !== '' &&
      this.isEmailValid(this.userDTO.email)
    );
  }

  isEmailValid(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  resetForm() {
    this.userDTO = new UserDTO("", "", "", "", "");
    this.submitted = false;
  }
}
