export interface Claim {
  _id: string;
  productName?: string;
  brand?: string;
  issueDescription?: string;
  coverageAssessment: string;
  status: string;
  reasoning?: string;
  applicableClauses?: string[];
  missingEvidence?: string[];
  claimLetterDraft?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  claim?: T;
  claims?: T[];
  message?: string;
  error?: string;
}