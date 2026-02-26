
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { AuthServices } from '../services/auth-services';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loading = false;
  error = '';
  form: FormGroup;

  constructor(private fb: FormBuilder, private authServices: AuthServices) {
    // ✅ ici on crée le FormGroup correctement
    this.form = this.fb.group({
      username: [''],
      password: ['']
    });
  }

  login() {
    const { username, password } = this.form.value;
    this.loading = true;
    this.error = '';

    this.authServices.login(username!, password!).subscribe({
      next: res => {
        localStorage.setItem('token', res.token);
        console.log('Login OK', res);
        this.loading = false;
      },
      error: () => {
        this.error = 'Identifiants incorrects';
        this.loading = false;
      }
    });
  }
}