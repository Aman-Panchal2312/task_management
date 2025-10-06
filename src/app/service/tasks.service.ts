import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from '../models/task.model';

@Injectable({ providedIn: 'root' })
export class TasksService {
	private readonly http = inject(HttpClient);
	private readonly baseUrl = '/api/tasks';

	getAll(): Observable<Task[]> { return this.http.get<Task[]>(this.baseUrl); }
	getById(id: number): Observable<Task> { return this.http.get<Task>(`${this.baseUrl}/${id}`); }
	create(task: Partial<Task>): Observable<Task> { return this.http.post<Task>(this.baseUrl, task); }
	update(id: number, task: Partial<Task>): Observable<Task> { return this.http.put<Task>(`${this.baseUrl}/${id}`, task); }
    delete(id: number): Observable<string> { return this.http.delete(`${this.baseUrl}/${id}`, { responseType: 'text' }); }
}