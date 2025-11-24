import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Clearance, ClearanceStatus } from '../../models/clearance.model';
import { ClearanceService } from '../../services/clearance.service';

@Component({
  selector: 'app-clearance',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './clearance.html',
  styleUrls: ['./clearance.scss'],
})
export class ClearanceComponent implements OnInit {
  clearances: Clearance[] = [];
  menuOpen = false;
  user: any = {};

  constructor(private clearanceService: ClearanceService) {} // <-- inject here

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.clearanceService.getStudentClearances(user.studentNumber).subscribe((data) => {
      this.clearances = data;
    });
  }

  getPendingOrNeedsCompliance() {
    return this.clearances.filter(
      (c) => c.status === ClearanceStatus.PENDING || c.status === ClearanceStatus.Needs_Compliance
    );
  }

  allApproved() {
    return this.clearances.every((c) => c.status === ClearanceStatus.APPROVED);
  }

  getStatusClass(status: ClearanceStatus): string {
    switch (status) {
      case ClearanceStatus.APPROVED:
        return 'status-approved';
      case ClearanceStatus.PENDING:
        return 'status-pending';
      case ClearanceStatus.Needs_Compliance:
        return 'status-needs-compliance';
      default:
        return '';
    }
  }

  getStatusIcon(status: ClearanceStatus): string {
    switch (status) {
      case ClearanceStatus.APPROVED:
        return 'bi-check-circle-fill';
      case ClearanceStatus.PENDING:
        return 'bi-hourglass-split';
      case ClearanceStatus.Needs_Compliance:
        return 'bi-x-circle-fill';
      default:
        return '';
    }
  }
}
