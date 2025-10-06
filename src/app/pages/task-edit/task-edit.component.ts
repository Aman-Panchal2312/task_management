import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { TasksService } from '../../service/tasks.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="card" style="max-width: 700px; width: 100%">
        <h2 class="card-title">{{ isNew ? 'Create task' : 'Edit task' }}</h2>
        <p class="card-subtitle">Provide details below and save your changes</p>
        <form class="form" (ngSubmit)="save()">
          <div class="field">
            <label for="title">Title</label>
            <input id="title" name="title" [(ngModel)]="task.title" placeholder="e.g., Prepare project report" required />
          </div>
          <div class="field">
            <label for="description">Description</label>
            <textarea id="description" name="description" [(ngModel)]="task.description" placeholder="Describe the task"></textarea>
          </div>
          <div class="field" style="align-items: center; grid-auto-flow: column; justify-content: start;">
            <input id="completed" type="checkbox" name="completed" [(ngModel)]="task.completed" />
            <label for="completed">Mark as completed</label>
          </div>
          <div style="display: flex; gap: 10px;">
            <button class="btn btn-primary" type="submit">Save</button>
            <a class="btn btn-ghost" routerLink="/tasks">Cancel</a>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: []
})
export class TaskEditComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly tasksService = inject(TasksService);

  task: Task = { title: '', description: '', completed: false };
  isNew = true;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam && idParam !== 'new') {
      this.isNew = false;
      const id = Number(idParam);
      this.tasksService.getAll().subscribe(list => {
        const found = list.find(t => t.id === id);
        if (found) {
          this.task = found;
        } else {
          this.router.navigate(['/tasks']);
        }
      });
    }
  }

  save(): void {
    if (this.isNew) {
      this.tasksService.create(this.task).subscribe(() => this.router.navigate(['/tasks']));
    } else if (this.task.id != null) {
      this.tasksService.update(this.task.id, this.task).subscribe(() => this.router.navigate(['/tasks']));
    }
  }
}