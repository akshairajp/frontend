// src/app/features/products/products.routes.ts

import { Routes } from '@angular/router';

export const PRODUCT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => 
      import('./components/product-list/product-list.component').then(m => m.ProductListComponent),
    title: 'Products'
  },
  {
    path: 'create',
    loadComponent: () => 
      import('./components/product-form/product-form.component').then(m => m.ProductFormComponent),
    title: 'Create Product'
  },
  {
    path: 'edit/:id',
    loadComponent: () => 
      import('./components/product-form/product-form.component').then(m => m.ProductFormComponent),
    title: 'Edit Product'
  },
  {
    path: ':id',
    loadComponent: () => 
      import('./components/product-detail/product-detail.component').then(m => m.ProductDetailComponent),
    title: 'Product Details'
  }
];