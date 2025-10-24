import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { TextareaModule } from 'primeng/textarea';
import { InputNumberModule } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { ProductCreateProps } from '@interfaces/product-create-props';
import { AppHandler } from '@services/app-handler';
import { ValidationWrapper } from '@components/validation-wrapper';

@Component({
  selector: 'app-products-create-page',
  standalone: true,
  imports: [FormsModule, TextareaModule, InputNumberModule, ButtonModule, ValidationWrapper],
  templateUrl: './products-create-page.html',
  styleUrl: './products-create-page.css',
})
export class ProductsCreatePage {
  private appHandler = inject(AppHandler);
  private http = inject(HttpClient);
  product2Create: ProductCreateProps;

  constructor() {
    this.appHandler.setPageTitle('En esta página puedes crear un nuevo producto 🛍️');
    this.product2Create = this.emptyProduct();
  }

  onSubmit() {
    const now = new Date();

    // const product: ProductCreateProps = {
    //   ...this.productForm.value,
    //   whenCreated: now,
    //   whenModified: now,
    // };

    // this.http.post('/products', this.product2Create).subscribe({
    //   next: (response) => {
    //     console.log('Producto creado: ', response);
    //   },
    //   error: (err) => {
    //     console.log('Ocurrió un error: ', err);
    //   },
    // });
  }

  emptyProduct() {
    return {
      name: '',
      description: '',
      qty: 0,
      whenCreated: null,
      whenModified: null,
    } as ProductCreateProps;
  }
}
