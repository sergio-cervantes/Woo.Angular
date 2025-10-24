import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidationWrapper } from './validation-wrapper';

describe('ValidationWrapper', () => {
  let component: ValidationWrapper;
  let fixture: ComponentFixture<ValidationWrapper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ValidationWrapper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ValidationWrapper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
