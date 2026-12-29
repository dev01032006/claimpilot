import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, Claim } from '../models/claim.model';

@Injectable({
  providedIn: 'root'
})
export class ClaimService {
  private readonly apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  analyzeWarranty(formData: FormData): Observable<ApiResponse<Claim>> {
    return this.http.post<ApiResponse<Claim>>(`${this.apiUrl}/analysis/analyze`, formData);
  }

  getAllClaims(): Observable<ApiResponse<Claim>> {
    return this.http.get<ApiResponse<Claim>>(`${this.apiUrl}/claims`);
  }

  getClaimById(id: string): Observable<ApiResponse<Claim>> {
    return this.http.get<ApiResponse<Claim>>(`${this.apiUrl}/claims/${id}`);
  }

  updateClaimStatus(id: string, status: Claim['status']): Observable<ApiResponse<Claim>> {
    return this.http.patch<ApiResponse<Claim>>(`${this.apiUrl}/claims/${id}/status`, { status });
  }

  deleteClaim(id: string): Observable<ApiResponse<Claim>> {
    return this.http.delete<ApiResponse<Claim>>(`${this.apiUrl}/claims/${id}`);
  }
}