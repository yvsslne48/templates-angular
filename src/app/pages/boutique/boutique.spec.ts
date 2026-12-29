import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';
import { Boutique } from './boutique';

describe('Boutique', () => {
  let component: Boutique;
  let fixture: ComponentFixture<Boutique>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Boutique],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Boutique);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
