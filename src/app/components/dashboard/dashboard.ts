import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [UserService],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
})
export class DashboardComponent implements OnInit {
  user: any = {};
  menuOpen: boolean = false;

  constructor(private userService: UserService) {}

  ngOnInit() {
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    this.userService.getUser(storedUser.id).subscribe((user) => {
      this.user = user;
    });
  }
}
