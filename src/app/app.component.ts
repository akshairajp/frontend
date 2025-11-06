// src/app/app.component.ts

import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <nav class="navbar">
      <div class="container">
        <h1 class="logo">Product Management System</h1>
        <p class="subtitle">Angular 19 - Modern Architecture</p>
      </div>
    </nav>
    <main>
      <router-outlet />
    </main>
    <footer class="footer">
      <p>&copy; 2024 Product Management. Built with Angular 19</p>
    </footer>
  `,
  styles: [`
    :host {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }

    .navbar {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      padding: 1.5rem 0;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    .navbar .container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 2rem;
    }

    .logo {
      font-size: 1.75rem;
      margin: 0;
      font-weight: 600;
    }

    .subtitle {
      margin: 0.25rem 0 0 0;
      opacity: 0.9;
      font-size: 0.875rem;
    }

    main {
      flex: 1;
      background: #f5f5f5;
    }

    .footer {
      background: #333;
      color: white;
      text-align: center;
      padding: 1.5rem;
      margin-top: auto;
    }

    .footer p {
      margin: 0;
      font-size: 0.875rem;
    }
  `]
})
export class AppComponent {
  title = 'angular-product-crud';
}