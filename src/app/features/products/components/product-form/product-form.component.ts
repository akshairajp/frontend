// src/app/features/products/components/product-form/product-form.component.ts

import { Component, OnInit, inject, Input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="container">
      <div class="header">
        <h1>{{ isEditMode() ? 'Edit Product' : 'Create New Product' }}</h1>
        <button routerLink="/products" class="btn-secondary">
          ← Back to List
        </button>
      </div>

      <div class="form-container">
        <form [formGroup]="productForm" (ngSubmit)="onSubmit()">
          
          <div class="form-group">
            <label for="name">Product Name *</label>
            <input 
              id="name"
              type="text" 
              formControlName="name"
              placeholder="Enter product name"
              [class.invalid]="isFieldInvalid('name')"
            />
            @if (isFieldInvalid('name')) {
              <span class="error-message">Product name is required</span>
            }
          </div>

          <div class="form-group">
            <label for="description">Description *</label>
            <textarea 
              id="description"
              formControlName="description"
              placeholder="Enter product description"
              rows="4"
              [class.invalid]="isFieldInvalid('description')"
            ></textarea>
            @if (isFieldInvalid('description')) {
              <span class="error-message">Description is required</span>
            }
          </div>

          <div class="form-row">
            <div class="form-group">
              <label for="price">Price (₹) *</label>
              <input 
                id="price"
                type="number" 
                formControlName="price"
                placeholder="0.00"
                step="0.01"
                min="0"
                [class.invalid]="isFieldInvalid('price')"
              />
              @if (isFieldInvalid('price')) {
                <span class="error-message">
                  @if (productForm.get('price')?.errors?.['required']) {
                    Price is required
                  } @else if (productForm.get('price')?.errors?.['min']) {
                    Price must be positive
                  }
                </span>
              }
            </div>

            <div class="form-group">
              <label for="quantity">Quantity *</label>
              <input 
                id="quantity"
                type="number" 
                formControlName="quantity"
                placeholder="0"
                min="0"
                [class.invalid]="isFieldInvalid('quantity')"
              />
              @if (isFieldInvalid('quantity')) {
                <span class="error-message">
                  @if (productForm.get('quantity')?.errors?.['required']) {
                    Quantity is required
                  } @else if (productForm.get('quantity')?.errors?.['min']) {
                    Quantity cannot be negative
                  }
                </span>
              }
            </div>
          </div>

          <div class="form-group">
            <label for="category">Category *</label>
            <select 
              id="category"
              formControlName="category"
              [class.invalid]="isFieldInvalid('category')"
            >
              <option value="">Select a category</option>
              <option value="Electronics">Electronics</option>
              <option value="Clothing">Clothing</option>
              <option value="Food">Food</option>
              <option value="Books">Books</option>
              <option value="Sports">Sports</option>
              <option value="Home">Home</option>
              <option value="Toys">Toys</option>
              <option value="Other">Other</option>
            </select>
            @if (isFieldInvalid('category')) {
              <span class="error-message">Category is required</span>
            }
          </div>

          @if (submitError()) {
            <div class="alert-error">
              {{ submitError() }}
            </div>
          }

          <div class="form-actions">
            <button 
              type="button" 
              routerLink="/products" 
              class="btn-secondary"
              [disabled]="submitting()"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              class="btn-primary"
              [disabled]="!productForm.valid || submitting()"
            >
              {{ submitting() ? 'Saving...' : (isEditMode() ? 'Update Product' : 'Create Product') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .container {
      max-width: 800px;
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

    .form-container {
      background: white;
      border-radius: 8px;
      padding: 2rem;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    label {
      display: block;
      margin-bottom: 0.5rem;
      color: #333;
      font-weight: 500;
    }

    input,
    textarea,
    select {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.2s;
      box-sizing: border-box;
    }

    input:focus,
    textarea:focus,
    select:focus {
      outline: none;
      border-color: #667eea;
    }

    input.invalid,
    textarea.invalid,
    select.invalid {
      border-color: #dc3545;
    }

    .error-message {
      display: block;
      color: #dc3545;
      font-size: 0.875rem;
      margin-top: 0.25rem;
    }

    .alert-error {
      background: #fee;
      color: #c33;
      padding: 1rem;
      border-radius: 4px;
      margin-bottom: 1rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      justify-content: flex-end;
      margin-top: 2rem;
    }

    .btn-primary,
    .btn-secondary {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1rem;
      font-weight: 500;
      transition: background-color 0.2s;
    }

    .btn-primary {
      background: #667eea;
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background: #5568d3;
    }

    .btn-primary:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: #f0f0f0;
      color: #333;
    }

    .btn-secondary:hover:not(:disabled) {
      background: #e0e0e0;
    }

    .btn-secondary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
  `]
})
export class ProductFormComponent implements OnInit {
  @Input() id?: string; // Router input binding

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private productService = inject(ProductService);

  isEditMode = signal(false);
  submitting = signal(false);
  submitError = signal<string | null>(null);

  productForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    description: ['', [Validators.required]],
    price: [0, [Validators.required, Validators.min(0)]],
    quantity: [0, [Validators.required, Validators.min(0)]],
    category: ['', [Validators.required]]
  });

  ngOnInit(): void {
    if (this.id) {
      this.isEditMode.set(true);
      this.loadProduct(+this.id);
    }
  }

  loadProduct(id: number): void {
    this.productService.getProductById(id).subscribe({
      next: (product) => {
        if (product) {
          this.productForm.patchValue(product);
        } else {
          this.router.navigate(['/products']);
        }
      },
      error: () => {
        this.submitError.set('Failed to load product');
      }
    });
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.productForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.submitting.set(true);
      this.submitError.set(null);

      const productData: Product = this.productForm.value;

      const operation = this.isEditMode()
        ? this.productService.updateProduct(+this.id!, productData)
        : this.productService.createProduct(productData);

      operation.subscribe({
        next: (result) => {
          if (result) {
            this.router.navigate(['/products']);
          } else {
            this.submitError.set('Operation failed');
            this.submitting.set(false);
          }
        },
        error: (error) => {
          this.submitError.set(error.message);
          this.submitting.set(false);
        }
      });
    } else {
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.get(key)?.markAsTouched();
      });
    }
  }
}