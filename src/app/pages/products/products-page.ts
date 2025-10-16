import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [FormsModule, ButtonModule, InputTextModule],
  templateUrl: './products-page.html',
  styleUrl: './products-page.css'
})
export class ProductsPage {
  private http = inject(HttpClient);

  searchText = '';

  createNewProduct() {
    alert('Se creó un nuevo producto');
  }

  getMatchingProducts(event: Event) {
    const value = (event.target as HTMLInputElement).value;
  }
}