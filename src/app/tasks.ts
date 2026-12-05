import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Task } from './task';

@Injectable({
  providedIn: 'root',
})
export class Tasks {
  readonly baseUrl = 'http://localhost:54613/todos';

  constructor(
    private http: HttpClient,
  ) {
  }

  public index(archived = false): Observable<Task[]> {
    return this.http.get<Task[]>(this.baseUrl, {
      params: {
        archived: archived,
        _sort: '-id',
      }
    });
  }

  public post(task: Task): Observable<Task> {
    return this.http.post<Task>(this.baseUrl, task);
  }

  public put(task: Task): Observable<Task> {
    const url = `${this.baseUrl}/${task.id}`;
    return this.http.put<Task>(url, task);
  }

  public delete(task: Task): Observable<any> {
    const url = `${this.baseUrl}/${task.id}`;
    return this.http.delete(url);
  }
}
