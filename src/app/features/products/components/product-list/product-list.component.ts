import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="container">
      <div class="header">
        <h1>Product Management</h1>
        <button class="btn-primary" routerLink="/products/create">
          + Add New Product
        </button>
      </div>

      <!-- Statistics Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Total Products</h3>
          <p class="stat-value">{{ productService.productCount() }}</p>
        </div>
        <div class="stat-card">
          <h3>Total Inventory Value</h3>
          <p class="stat-value">₹{{ productService.totalInventoryValue().toFixed(2) }}</p>
        </div>
      </div>

      <!-- Search and Filter -->
      <div class="filters">
        <input 
          type="text" 
          [(ngModel)]="searchTerm"
          (input)="onSearch()"
          placeholder="Search products..."
          class="search-input"
        />
        <select [(ngModel)]="selectedCategory" (change)="onCategoryChange()" class="select-input">
          <option value="">All Categories</option>
          <option *ngFor="let cat of categories()" [value]="cat">{{ cat }}</option>
        </select>
      </div>

      <!-- Loading State -->
      @if (productService.loading()) {
        <div class="loading">Loading products...</div>
      }

      <!-- Error State -->
      @if (productService.error()) {
        <div class="error">
          {{ productService.error() }}
          <button (click)="retryLoad()" class="btn-secondary">Retry</button>
        </div>
      }

      <!-- Products Grid -->
      @if (!productService.loading() && !productService.error()) {
        <div class="products-grid">
          @for (product of filteredProducts(); track product.id) {
            <div class="product-card">
              <div class="product-header">
                <h3>{{ product.name }}</h3>
                <span class="category-badge">{{ product.category }}</span>
              </div>
              <p class="description">{{ product.description }}</p>
              <div class="product-info">
                <div class="info-item">
                  <span class="label">Price:</span>
                  <span class="value">₹{{ product.price }}</span>
                </div>
                <div class="info-item">
                  <span class="label">Stock:</span>
                  <span class="value" [class.low-stock]="product.quantity < 10">
                    {{ product.quantity }}
                  </span>
                </div>
              </div>
              <div class="product-actions">
                <button 
                  [routerLink]="['/products', product.id]" 
                  class="btn-secondary">
                  View
                </button>
                <button 
                  [routerLink]="['/products/edit', product.id]" 
                  class="btn-primary">
                  Edit
                </button>
                <button 
                  (click)="deleteProduct(product.id!)" 
                  class="btn-danger"
                  [disabled]="deletingId() === product.id">
                  {{ deletingId() === product.id ? 'Deleting...' : 'Delete' }}
                </button>
              </div>
            </div>
          } @empty {
            <div class="empty-state">
              <p>No products found</p>
              <button routerLink="/products/create" class="btn-primary">
                Create First Product
              </button>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .container {
      max-width: 1200px;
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

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 1.5rem;
      border-radius: 8px;
      color: white;
    }

    .stat-card h3 {
      margin: 0 0 0.5rem 0;
      font-size: 0.9rem;
      opacity: 0.9;
    }

    .stat-value {
      font-size: 2rem;
      font-weight: bold;
      margin: 0;
    }

    .filters {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
    }

    .search-input,
    .select-input {
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
    }

    .search-input {
      flex: 1;
    }

    .select-input {
      min-width: 200px;
    }

    .loading,
    .error,
    .empty-state {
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

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .product-card {
      background: white;
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      padding: 1.5rem;
      transition: transform 0.2s, box-shadow 0.2s;
    }

    .product-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }

    .product-header {
      display: flex;
      justify-content: space-between;
      align-items: start;
      margin-bottom: 0.5rem;
    }

    .product-card h3 {
      margin: 0;
      color: #333;
      font-size: 1.25rem;
    }

    .category-badge {
      background: #e3f2fd;
      color: #1976d2;
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 500;
    }

    .description {
      color: #666;
      margin: 0.5rem 0 1rem 0;
      line-height: 1.5;
    }

    .product-info {
      display: flex;
      gap: 2rem;
      margin-bottom: 1rem;
      padding: 1rem;
      background: #f8f9fa;
      border-radius: 4px;
    }

    .info-item {
      display: flex;
      flex-direction: column;
      gap: 0.25rem;
    }

    .label {
      font-size: 0.75rem;
      color: #888;
      text-transform: uppercase;
    }

    .value {
      font-size: 1.25rem;
      font-weight: bold;
      color: #333;
    }

    .low-stock {
      color: #d32f2f;
    }

    .product-actions {
      display: flex;
      gap: 0.5rem;
    }

    .btn-primary,
    .btn-secondary,
    .btn-danger {
      padding: 0.5rem 1rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.875rem;
      font-weight: 500;
      transition: background-color 0.2s;
      flex: 1;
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

    .btn-danger:disabled {
      background: #ffc1c8;
      cursor: not-allowed;
    }
  `]
})
export class ProductListComponent implements OnInit {
  productService = inject(ProductService);
  
  searchTerm = '';
  selectedCategory = '';
  deletingId = signal<number | null>(null);

  // Computed signal for unique categories
  categories = computed(() => {
    const products = this.productService.products();
    return [...new Set(products.map(p => p.category))].sort();
  });

  // Computed signal for filtered products
  filteredProducts = computed(() => {
    let products = this.productService.products();

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      products = products.filter(p =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
      );
    }

    if (this.selectedCategory) {
      products = products.filter(p => p.category === this.selectedCategory);
    }

    return products;
  });

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe();
  }

  onSearch(): void {
    // Filtering happens automatically via computed signal
  }

  onCategoryChange(): void {
    // Filtering happens automatically via computed signal
  }

  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.deletingId.set(id);
      this.productService.deleteProduct(id).subscribe({
        complete: () => this.deletingId.set(null)
      });
    }
  }

  retryLoad(): void {
    this.productService.clearError();
    this.loadProducts();
  }
}