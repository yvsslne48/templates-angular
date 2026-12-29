import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { ProductsHolder } from './products-holder';

describe('ProductsHolder', () => {
  let component: ProductsHolder;
  let fixture: ComponentFixture<ProductsHolder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsHolder],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsHolder);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
