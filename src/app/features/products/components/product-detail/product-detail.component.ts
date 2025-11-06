// src/app/features/products/components/product-detail/product-detail.component.ts

import { Component, OnInit, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="container">
      <div class="header">
        <h1>Product Details</h1>
        <button routerLink="/products" class="btn-secondary">
          ← Back to List
        </button>
      </div>

      @if (productService.loading()) {
        <div class="loading">Loading product details...</div>
      }

      @if (productService.error()) {
        <div class="error">
          {{ productService.error() }}
          <button (click)="retryLoad()" class="btn-secondary">Retry</button>
        </div>
      }

      @if (productService.selectedProduct() && !productService.loading()) {
        <div class="detail-card">
          <div class="detail-header">
            <div>
              <h2>{{ productService.selectedProduct()!.name }}</h2>
              <span class="category-badge">{{ productService.selectedProduct()!.category }}</span>
            </div>
            <div class="actions">
              <button 
                [routerLink]="['/products/edit', productService.selectedProduct()!.id]" 
                class="btn-primary">
                Edit Product
              </button>
              <button 
                (click)="deleteProduct()" 
                class="btn-danger">
                Delete Product
              </button>
            </div>
          </div>

          <div class="detail-content">
            <div class="info-section">
              <h3>Description</h3>
              <p>{{ productService.selectedProduct()!.description }}</p>
            </div>

            <div class="info-grid">
              <div class="info-card">
                <span class="info-label">Price</span>
                <span class="info-value price">₹{{ productService.selectedProduct()!.price.toFixed(2) }}</span>
              </div>

              <div class="info-card">
                <span class="info-label">Quantity in Stock</span>
                <span class="info-value quantity" [class.low-stock]="productService.selectedProduct()!.quantity < 10">
                  {{ productService.selectedProduct()!.quantity }}
                </span>
              </div>

              <div class="info-card">
                <span class="info-label">Category</span>
                <span class="info-value">{{ productService.selectedProduct()!.category }}</span>
              </div>

              <div class="info-card">
                <span class="info-label">Total Value</span>
                <span class="info-value">
                  ₹{{ (productService.selectedProduct()!.price * productService.selectedProduct()!.quantity).toFixed(2) }}
                </span>
              </div>
            </div>

            @if (productService.selectedProduct()!.createdAt) {
              <div class="info-section">
                <h3>Timestamps</h3>
                <div class="timestamp-grid">
                  <div>
                    <span class="info-label">Created At:</span>
                    <span>{{ formatDate(productService.selectedProduct()!.createdAt!) }}</span>
                  </div>
                  @if (productService.selectedProduct()!.updatedAt) {
                    <div>
                      <span class="info-label">Last Updated:</span>
                      <span>{{ formatDate(productService.selectedProduct()!.updatedAt!) }}</span>
                    </div>
                  }
                </div>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .container {
      max-width: 900px;
      margin: 0 auto;
      padding: 2rem;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
    }

    h1 {
      font-size: 2rem;
      color: #333;
      margin: 0;
    }

    .loading,
    .error {
      text-align: center;
      padding: 3rem;
      background: #f8f9fa;
      border-radius: 8px;
      margin: 2rem 0;
    }

    .error {
      background: #fee;
      color: #c33;
    }

    .detail-card {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      padding-bottom: 1.5rem;
      border-bottom: 2px solid #f0f0f0;
      margin-bottom: 2rem;
    }

    h2 {
      font-size: 1.75rem;
      color: #333;
      margin: 0 0 0.5rem 0;
    }

    .category-badge {
      background: #e3f2fd;
      color: #1976d2;
      padding: 0.5rem 1rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    .detail-content {
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .info-section {
      margin-bottom: 1rem;
    }

    .info-section h3 {
      color: #666;
      font-size: 0.875rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 0.75rem 0;
    }

    .info-section p {
      color: #333;
      line-height: 1.6;
      margin: 0;
    }

    .info-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 1rem;
    }

    .info-card {
      background: #f8f9fa;
      padding: 1.5rem;
      border-radius: 8px;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }

    .info-label {
      font-size: 0.75rem;
      color: #888;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .info-value {
      font-size: 1.5rem;
      font-weight: bold;
      color: #333;
    }

    .info-value.price {
      color: #4caf50;
    }

    .info-value.quantity {
      color: #2196f3;
    }

    .info-value.low-stock {
      color: #f44336;
    }

    .timestamp-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
    }

    .timestamp-grid > div {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .btn-primary,
    .btn-secondary,
    .btn-danger {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:hover {
      background: #5568d3;
    }

    .btn-secondary {
      background: #f0f0f0;
      color: #333;
    }

    .btn-secondary:hover {
      background: #e0e0e0;
    }

    .btn-danger {
      background: #dc3545;
      color: white;
    }

    .btn-danger:hover {
      background: #c82333;
    }
  `]
})
export class ProductDetailComponent implements OnInit {
  @Input() id!: string; // Router input binding

  private router = inject(Router);
  productService = inject(ProductService);

  ngOnInit(): void {
    if (this.id) {
      this.loadProduct(+this.id);
    }
  }

  loadProduct(id: number): void {
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        if (!product) {
          this.router.navigate(['/products']);
        }
      }
    });
  }

  deleteProduct(): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(+this.id).subscribe({
        next: () => {
          this.router.navigate(['/products']);
        }
      });
    }
  }

  retryLoad(): void {
    this.productService.clearError();
    this.loadProduct(+this.id);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleString('en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}