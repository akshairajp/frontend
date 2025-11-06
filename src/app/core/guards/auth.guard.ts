import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

// Modern functional guard (Angular 19)
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Check if user is authenticated (example logic)
  const isAuthenticated = true; // Replace with actual auth check
  
  if (!isAuthenticated) {
    router.navigate(['/auth/login']);
    return false;
  }
  
  return true;
};

// Guard to prevent access to login if already authenticated
export const guestGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  const isAuthenticated = false; // Replace with actual auth check
  
  if (isAuthenticated) {
    router.navigate(['/products']);
    return false;
  }
  
  return true;
};