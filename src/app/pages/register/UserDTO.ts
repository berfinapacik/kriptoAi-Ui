

export class UserDTO {
  name: string = '';
  surname: string = '';
  email: string = '';
  phone: string = '';
  password: string = '';

  constructor(name: string, surname: string, email: string, password: string, phone: string) {
    this.name = name;
    this.surname = surname;
    this.email = email;
    this.password = password;
    this.phone = phone;
  }

  bindData(): any {
    return {
      name: this.name,
      surname: this.surname,
      email: this.email,
      password: this.password,
      phone: this.phone
    };
  }
}