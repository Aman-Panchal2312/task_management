import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="card auth-card">
        <h2 class="card-title">Welcome back</h2>
        <p class="card-subtitle">Sign in to continue to TaskApp</p>
        <form class="form" (ngSubmit)="onSubmit()">
          <div class="field">
            <label for="username">Username</label>
            <input id="username" [(ngModel)]="username" name="username" placeholder="Enter your username" required>
          </div>
          <div class="field">
            <label for="password">Password</label>
            <input id="password" [(ngModel)]="password" name="password" type="password" placeholder="Enter your password" required>
          </div>
          <button class="btn btn-primary" type="submit">Sign in</button>
        </form>
        <p class="alert error" *ngIf="error">{{ error }}</p>
        <p class="form-meta">Don't have an account? <a class="link" routerLink="/register">Create one</a></p>
      </div>
    </div>
  `,
  styles: []
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  username = '';
  password = '';
  error = '';

  onSubmit(): void {
    this.error = '';
    this.auth.login(this.username, this.password).subscribe({
      next: () => this.router.navigate(['/tasks']),
      error: err => this.error = typeof err?.error === 'string' ? err.error : 'Login failed'
    });
  }
}


