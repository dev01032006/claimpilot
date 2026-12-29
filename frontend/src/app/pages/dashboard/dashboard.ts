import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ClaimService } from '../../services/claim.service';
import { Claim } from '../../models/claim.model';

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  claims: Claim[] = [];
  searchQuery = '';
  activeFilter = 'all';
  loading = true;
  error = '';

  constructor(
    private claimService: ClaimService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.claimService.getAllClaims().subscribe({
      next: (res) => {
        this.claims = res.claims || [];
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.error = 'Could not load claims. Make sure the backend is running.';
        this.loading = false;
        this.cdr.detectChanges();
      }
    });
  }

  get filteredClaims(): Claim[] {
    return this.claims.filter((c) => {
      const matchesFilter =
        this.activeFilter === 'all' || c.coverageAssessment === this.activeFilter;
      const q = this.searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        (c.productName || '').toLowerCase().includes(q) ||
        (c.brand || '').toLowerCase().includes(q) ||
        (c.issueDescription || '').toLowerCase().includes(q);
      return matchesFilter && matchesSearch;
    });
  }

  countBy(assessment: string): number {
    return this.claims.filter((c) => c.coverageAssessment === assessment).length;
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  formatLabel(text: string): string {
    return text.replace(/_/g, ' ');
  }
}