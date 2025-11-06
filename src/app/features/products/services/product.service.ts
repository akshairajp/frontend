import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, tap, catchError, of, map } from 'rxjs';
import { Product, ProductResponse, ProductFilters } from '../models/product.model';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private http = inject(HttpClient);
  private readonly API_URL = `${environment.apiUrl}/products`;

  // Signals for state management
  private productsSignal = signal<Product[]>([]);
  private loadingSignal = signal<boolean>(false);
  private errorSignal = signal<string | null>(null);
  private selectedProductSignal = signal<Product | null>(null);

  // Public computed signals
  products = this.productsSignal.asReadonly();
  loading = this.loadingSignal.asReadonly();
  error = this.errorSignal.asReadonly();
  selectedProduct = this.selectedProductSignal.asReadonly();

  // Computed signal for product count
  productCount = computed(() => this.productsSignal().length);

  // Computed signal for total inventory value
  totalInventoryValue = computed(() => 
    this.productsSignal().reduce((sum, product) => 
      sum + (product.price * product.quantity), 0
    )
  );

  /**
   * Fetch all products with optional filters
   */
  getProducts(filters?: ProductFilters): Observable<Product[]> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    let params = new HttpParams();
    if (filters?.search) params = params.set('search', filters.search);
    if (filters?.category) params = params.set('category', filters.category);
    if (filters?.minPrice) params = params.set('minPrice', filters.minPrice.toString());
    if (filters?.maxPrice) params = params.set('maxPrice', filters.maxPrice.toString());

    return this.http.get<Product[]>(this.API_URL, { params }).pipe(
      tap(products => {
        this.productsSignal.set(products);
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to fetch products');
        this.loadingSignal.set(false);
        return of([]);
      })
    );
  }

  /**
   * Get product by ID
   */
  getProductById(id: number): Observable<Product | null> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.get<Product>(`${this.API_URL}/${id}`).pipe(
      tap(product => {
        this.selectedProductSignal.set(product);
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to fetch product');
        this.loadingSignal.set(false);
        return of(null);
      })
    );
  }

  /**
   * Create new product
   */
  createProduct(product: Product): Observable<Product | null> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.post<Product>(this.API_URL, product).pipe(
      tap(newProduct => {
        this.productsSignal.update(products => [...products, newProduct]);
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to create product');
        this.loadingSignal.set(false);
        return of(null);
      })
    );
  }

  /**
   * Update existing product
   */
  updateProduct(id: number, product: Product): Observable<Product | null> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.put<Product>(`${this.API_URL}/${id}`, product).pipe(
      tap(updatedProduct => {
        this.productsSignal.update(products =>
          products.map(p => p.id === id ? updatedProduct : p)
        );
        this.loadingSignal.set(false);
      }),
      catchError(error => {
        this.errorSignal.set(error.message || 'Failed to update product');
        this.loadingSignal.set(false);
        return of(null);
      })
    );
  }

  /**
   * Delete product
   */
//   deleteProduct(id: number): Observable<boolean> {
//     this.loadingSignal.set(true);
//     this.errorSignal.set(null);

//     return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
//       tap(() => {
//         this.productsSignal.update(products =>
//           products.filter(p => p.id !== id)
//         );
//         this.loadingSignal.set(false);
//       }),
//       catchError(error => {
//         this.errorSignal.set(error.message || 'Failed to delete product');
//         this.loadingSignal.set(false);
//         return of(false);
//       })
//     );
//   }

deleteProduct(id: number): Observable<boolean> {
    this.loadingSignal.set(true);
    this.errorSignal.set(null);

    return this.http.delete<void>(`${this.API_URL}/${id}`).pipe(
      tap(() => {
        // --- Side effect for successful deletion ---
        this.productsSignal.update(products =>
          products.filter(p => p.id !== id)
        );
        this.loadingSignal.set(false);
      }),
      map(() => true), // <-- Use map to change the output value to 'true'
      catchError(error => {
        // --- Side effect for error handling ---
        this.errorSignal.set(error.message || 'Failed to delete product');
        this.loadingSignal.set(false);
        // --- Emit 'false' on error ---
        return of(false);
      })
    );
  }

  /**
   * Clear selected product
   */
  clearSelectedProduct(): void {
    this.selectedProductSignal.set(null);
  }

  /**
   * Clear error
   */
  clearError(): void {
    this.errorSignal.set(null);
  }
}