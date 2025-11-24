import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Clearance } from '../models/clearance.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ClearanceService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/clearances`;

  getStudentClearances(studentId: number) {
    return this.http.get<Clearance[]>(`${this.apiUrl}?student_id=${studentId}`);
  }
}
