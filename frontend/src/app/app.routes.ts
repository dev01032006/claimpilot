import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { NewClaim } from './pages/new-claim/new-claim';
import { ClaimDetail } from './pages/claim-detail/claim-detail';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'new-claim', component: NewClaim },
  { path: 'claims/:id', component: ClaimDetail },
  { path: '**', redirectTo: '' }
];