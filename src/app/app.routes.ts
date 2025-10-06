import { Routes } from '@angular/router';
import { TasksListComponent } from './pages/tasks-list/tasks-list.component';
import { TaskEditComponent } from './pages/task-edit/task-edit.component';
import { authGuard } from './service/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { RegisterComponent } from './pages/register/register.component';

export const routes: Routes = [
	{ path: '', pathMatch: 'full', redirectTo: 'login' },
	{ path: 'login', component: LoginComponent },
	{ path: 'register', component: RegisterComponent },
	{ path: 'tasks', component: TasksListComponent, canActivate: [authGuard] },
	{ path: 'tasks/new', component: TaskEditComponent, canActivate: [authGuard] },
	{ path: 'tasks/:id', component: TaskEditComponent, canActivate: [authGuard] },
	{ path: '**', redirectTo: 'tasks' }
];