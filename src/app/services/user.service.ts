import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { User } from '../models/user.model';

/**
 * User Service - Handles user management operations for MIS admins
 *
 * Example of how to use ApiService for specific functionality
 */
@Injectable({
  providedIn: 'root',
})
export class UserService {
  private apiService = inject(ApiService);

  /**
   * Get all users with optional filters
   */
  getUsers(filters?: any): Observable<User[]> {
    return this.apiService.get<User[]>('users', filters);
  }

  /**
   * Get specific user by ID
   */
  getUser(id: number): Observable<User> {
    return this.apiService.get<User>(`users/${id}`);
  }

  /**
   * Get user statistics
   */
  getUserStatistics(): Observable<any> {
    return this.apiService.get('users/statistics');
  }
}
