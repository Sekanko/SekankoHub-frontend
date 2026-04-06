import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { Observable } from 'rxjs';
import { Project } from '../models/project';

@Injectable({
  providedIn: 'root',
})
export class ProjectService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:8080/api/projects'; // TODO: Move to environment variable

  getAll(): Observable<Project[]> {
    return this.http.get<Project[]>(this.apiUrl);
  }
}
