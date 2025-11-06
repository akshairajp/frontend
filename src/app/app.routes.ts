// import { Routes } from '@angular/router';

// export const routes: Routes = [
//   {
//     path: '',
//     redirectTo: 'products',
//     pathMatch: 'full'
//   },
//   {
//     path: 'products',
//     loadChildren: () => import('./features/products/products.routes').then(m => m.PRODUCT_ROUTES)
//   },
//   {
//     path: '**',
//     redirectTo: 'products'
//   }
// ];

// src/app/app.routes.ts (Simplified Version)

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'products',
    pathMatch: 'full'
  },
  {
    path: 'products',
    loadComponent: () => 
      import('./features/products/components/product-list/product-list.component')
        .then(m => m.ProductListComponent),
    title: 'Products'
  },
  {
    path: 'products/create',
    loadComponent: () => 
      import('./features/products/components/product-form/product-form.component')
        .then(m => m.ProductFormComponent),
    title: 'Create Product'
  },
  {
    path: 'products/edit/:id',
    loadComponent: () => 
      import('./features/products/components/product-form/product-form.component')
        .then(m => m.ProductFormComponent),
    title: 'Edit Product'
  },
  {
    path: 'products/:id',
    loadComponent: () => 
      import('./features/products/components/product-detail/product-detail.component')
        .then(m => m.ProductDetailComponent),
    title: 'Product Details'
  },
  {
    path: '**',
    redirectTo: 'products'
  }
];