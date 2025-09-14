import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterLink],
  templateUrl: './login.html',
styleUrls: ['./login.css']
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  handleSubmit() {
  if (this.loginForm.valid) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find((u: any) =>
      u.email === this.loginForm.value.email &&
      u.password === this.loginForm.value.password
    );

    if (user) {
      alert('Login Susseccfully');
      localStorage.setItem('loggedInUser', JSON.stringify(user));
      this.router.navigate(['/todolist']);
    } else {
      alert('Mail or Password is not correct');
    }
  } else {
    this.loginForm.markAllAsTouched();
  }
}

}
