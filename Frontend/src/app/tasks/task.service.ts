import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Task {
  id: number;
  title: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private API = 'http://localhost:8081/api/tasks';

  constructor(private http: HttpClient) {}

  //  Get all tasks of logged-in user
  getTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.API);
  }

  //  Create new task
  addTask(title: string, description: string): Observable<Task> {
    return this.http.post<Task>(this.API, {
      title,
      description
    });
  }

  //  Update task
  updateTask(id: number, title: string, description: string): Observable<Task> {
    return this.http.put<Task>(`${this.API}/${id}`, {
      title,
      description
    });
  }

  //  Delete task
  deleteTask(id: number): Observable<any> {
    return this.http.delete(`${this.API}/${id}`);
  }
}
