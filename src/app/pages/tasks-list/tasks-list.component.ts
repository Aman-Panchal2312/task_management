import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { TasksService } from '../../service/tasks.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-tasks-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="page">
      <div class="header-row">
        <h2>Tasks</h2>
        <a class="btn primary" routerLink="/tasks/new">+ New Task</a>
      </div>
      <div *ngIf="message" class="toast success" role="status" aria-live="polite">{{ message }}</div>
      <div *ngIf="message" class="inline-alert success">{{ message }}</div>
      <div class="card">
        <table class="table">
          <thead>
            <tr>
              <th style="width: 32px;">#</th>
              <th>Title</th>
              <th>Description</th>
              <th style="width: 120px;">Completed</th>
              <th style="width: 160px;">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let t of tasks; let i = index">
              <td>{{ i + 1 }}</td>
              <td>
                <a class="link" [routerLink]="['/tasks', t.id]">{{ t.title }}</a>
              </td>
              <td class="muted">{{ t.description || '—' }}</td>
              <td>
                <span class="chip" [class.success]="t.completed" [class.gray]="!t.completed">
                  {{ t.completed ? 'Yes' : 'No' }}
                </span>
              </td>
              <td>
                <a class="btn ghost" [routerLink]="['/tasks', t.id]">Edit</a>
                <button class="btn danger" (click)="delete(t.id!)">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: `
    .page { padding: 24px; max-width: 1000px; margin: 0 auto; }

    .header-row { display: flex; align-items: center; justify-content: space-between; margin-bottom: 16px; }
    .card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; overflow: hidden; box-shadow: var(--shadow-sm); }
    .table { width: 100%; border-collapse: separate; border-spacing: 0; }
    thead th { text-align: left; background: var(--surface-2); color: var(--text-2); font-weight: 600; padding: 12px 16px; border-bottom: 1px solid var(--border); }
    tbody td { padding: 14px 16px; border-bottom: 1px solid var(--border); }
    tbody tr:hover { background: var(--surface-1); }
    .btn { display: inline-flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border); background: var(--surface); color: var(--text); cursor: pointer; text-decoration: none; }
    .btn.primary { background: var(--primary); border-color: var(--primary); color: #fff; }
    .btn.ghost { background: transparent; }
    .btn.danger { border-color: transparent; background: var(--danger); color: #fff; margin-left: 8px; }
    .btn:hover { filter: brightness(0.98); }
    .link { color: var(--primary); text-decoration: none; }
    .link:hover { text-decoration: underline; }
    .muted { color: var(--text-2); }
    .chip { padding: 4px 8px; border-radius: 999px; font-size: 12px; border: 1px solid var(--border); background: var(--surface-1); }
    .chip.success { background: #e7f8ee; border-color: #bdebd3; color: #137a36; }
    .chip.gray { background: #f2f4f7; border-color: #e4e7ec; color: #475467; }
    .toast { position: fixed; top: 16px; right: 16px; z-index: 1000; padding: 12px 14px; border-radius: 10px; border: 1px solid transparent; box-shadow: var(--shadow-sm); }
    .toast.success { background: #16a34a; border-color: #0f7a38; color: #fff; }
    .inline-alert { padding: 10px 12px; border-radius: 10px; margin-bottom: 12px; border: 1px solid transparent; }
    .inline-alert.success { background: #e7f8ee; border-color: #bdebd3; color: #137a36; }
  `
})
export class TasksListComponent implements OnInit {
  private readonly tasksService = inject(TasksService);
  tasks: Task[] = [];
  message = '';
  ngOnInit(): void { this.load(); }
  load(): void { this.tasksService.getAll().subscribe(tasks => this.tasks = tasks); }
  delete(id: number): void {
    this.tasksService.delete(id).subscribe({
      next: () => {
        this.message = 'Task deleted successfully';
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.load();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
        setTimeout(() => this.message = '', 5000);
      },
      error: (err) => {
        const status = err?.status;
        const serverMsg = typeof err?.error === 'string' ? err.error : '';
        this.message = serverMsg || (status ? `Failed to delete task (HTTP ${status})` : 'Failed to delete task');
        if (status === 401 || status === 403) {
          // token missing/expired or not authorized; send user to login
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
          setTimeout(() => { window.location.href = '/login'; }, 1200);
        }
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch {}
        setTimeout(() => this.message = '', 5000);
      }
    });
  }
}