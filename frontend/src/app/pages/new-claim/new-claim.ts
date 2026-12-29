import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ClaimService } from '../../services/claim.service';

@Component({
  selector: 'app-new-claim',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './new-claim.html',
  styleUrl: './new-claim.css'
})
export class NewClaim {
  invoiceFile: File | null = null;
  warrantyFile: File | null = null;
  productImages: File[] = [];
  issueDescription = '';

  submitting = false;
  error = '';

  constructor(
    private claimService: ClaimService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  onInvoiceSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.invoiceFile = input.files[0];
    }
  }

  onWarrantySelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.warrantyFile = input.files[0];
    }
  }

  onImagesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {
      this.productImages = Array.from(input.files).slice(0, 3);
    }
  }

  onSubmit(): void {
    this.error = '';

    if (!this.invoiceFile || !this.warrantyFile) {
      this.error = 'Please upload both an Invoice PDF and a Warranty PDF.';
      return;
    }

    if (!this.issueDescription.trim()) {
      this.error = 'Please describe the issue with your product.';
      return;
    }

    const formData = new FormData();
    formData.append('invoice', this.invoiceFile);
    formData.append('warranty', this.warrantyFile);
    formData.append('issueDescription', this.issueDescription.trim());

    for (const img of this.productImages) {
      formData.append('productImages', img);
    }

    this.submitting = true;
    this.cdr.detectChanges();

    this.claimService.analyzeWarranty(formData).subscribe({
      next: (res) => {
        this.submitting = false;
        this.cdr.detectChanges();
        if (res.success && res.claim?._id) {
          this.router.navigate(['/claims', res.claim._id]);
        } else {
          this.error = res.message || 'Analysis completed, but no claim ID was returned.';
          this.cdr.detectChanges();
        }
      },
      error: (err) => {
        this.submitting = false;
        this.error =
          err?.error?.error ||
          err?.error?.message ||
          'Warranty analysis failed. Make sure the backend is running on port 5000.';
        this.cdr.detectChanges();
        console.error(err);
      }
    });
  }
}