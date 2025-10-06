import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="card auth-card">
        <h2 class="card-title">Create your account</h2>
        <p class="card-subtitle">Join TaskApp to track your tasks</p>
        <form class="form" (ngSubmit)="onSubmit()">
          <div class="field">
            <label for="username">Username</label>
            <input id="username" [(ngModel)]="username" name="username" placeholder="Choose a username" required>
          </div>
          <div class="field">
            <label for="email">Email</label>
            <input id="email" [(ngModel)]="email" name="email" type="email" placeholder="you@example.com">
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" [(ngModel)]="password" name="password" type="password" placeholder="Create a password" required>
          </div>
          <button class="btn btn-primary" type="submit">Create account</button>
        </form>
        <p class="alert success" *ngIf="message">{{ message }}</p>
        <p class="alert error" *ngIf="error">{{ error }}</p>
        <p class="form-meta">Already have an account? <a class="link" routerLink="/login">Sign in</a></p>
      </div>
    </div>
  `,
  styles: []
})
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  email = '';
  password = '';
  error = '';
  message = '';

  onSubmit(): void {
    this.error = '';
    this.message = '';
    this.auth.register(this.username, this.password, this.email).subscribe({
      next: (res) => {
        this.message = typeof res === 'string' ? res : 'Registered successfully';
        setTimeout(() => this.router.navigate(['/login']), 800);
      },
      error: err => this.error = typeof err?.error === 'string' ? err.error : 'Registration failed'
    });
  }
}


