import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { ProductCreateRequest } from '@models/product/product-create-request';
import { AppHandler } from '@services/app-handler/app-handler';

@Component({
  selector: 'app-products-create-page',
  standalone: true,
  imports: [ReactiveFormsModule, InputTextModule, InputNumberModule, ButtonModule],
  templateUrl: './products-create-page.html',
  styleUrl: './products-create-page.css',
})
export class ProductsCreatePage {
  private appHandler = inject(AppHandler);
  private http = inject(HttpClient);
  private formBuilder = inject(FormBuilder);
  productForm: FormGroup;
  newProduct: ProductCreateRequest = this.emptyProduct();

  constructor() {
    this.appHandler.setTitle('En esta página puedes crear un nuevo producto 🛍️');
    this.productForm = this.formBuilder.group(this.makeValidators());
  }

  muestraHola() {
    alert('¡HOLA!');
  }

  onSubmit() {
    if (!this.productForm.valid) {
      alert('NO ES VÁLIDO');

      return; // TODO: mostrar un mensaje de error
    }

    if (this.newProduct.qty === 0) {
      alert('La cantidad es 0');
    }

    const now = new Date();

    const product: ProductCreateRequest = {
      ...this.productForm.value,
      whenCreated: now,
      whenModified: now,
    };

    this.http.post('/products', this.newProduct).subscribe({
      next: (response) => {
        console.log('Producto creado: ', response);
      },
      error: (err) => {
        console.log('Ocurrió un error: ', err);
      },
    });
  }

  emptyProduct() {
    return {
      name: '',
      description: '',
      qty: 0,
      whenCreated: null,
      whenModified: null,
    } as ProductCreateRequest;
  }

  makeValidators() {
    return {
      name: ['', Validators.required],
      description: [''],
      qty: [0, [Validators.required, Validators.min(0)]],
    };
  }
}
