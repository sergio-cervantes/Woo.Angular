import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsCreatePage } from './products-create-page';

describe('ProductsCreatePage', () => {
  let component: ProductsCreatePage;
  let fixture: ComponentFixture<ProductsCreatePage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsCreatePage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProductsCreatePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
