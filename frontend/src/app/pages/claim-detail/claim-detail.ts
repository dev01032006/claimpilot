import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ClaimService } from '../../services/claim.service';
import { Claim } from '../../models/claim.model';

@Component({
  selector: 'app-claim-detail',
  imports: [CommonModule, RouterLink],
  templateUrl: './claim-detail.html',
  styleUrl: './claim-detail.css'
})
export class ClaimDetail implements OnInit {
  claim: Claim | null = null;
  loading = true;
  error = '';
  copied = false;

  constructor(
    private route: ActivatedRoute,
    private claimService: ClaimService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) {
      this.error = 'Invalid claim ID.';
      this.loading = false;
      return;
    }

    this.claimService.getClaimById(id).subscribe({
      next: (res) => {
        this.claim = res.claim || null;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.error = 'Could not load claim details. Make sure the backend is running.';
        this.loading = false;
        this.cdr.detectChanges();
        console.error(err);
      }
    });
  }

  formatLabel(text: string): string {
    return (text || '').replace(/_/g, ' ');
  }

  copyLetter(): void {
    if (!this.claim?.claimLetterDraft) return;
    navigator.clipboard.writeText(this.claim.claimLetterDraft).then(() => {
      this.copied = true;
      this.cdr.detectChanges();
      setTimeout(() => {
        this.copied = false;
        this.cdr.detectChanges();
      }, 2000);
    });
  }
}