import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Exercicis } from './exercicis';

describe('Exercicis', () => {
  let component: Exercicis;
  let fixture: ComponentFixture<Exercicis>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Exercicis],
    }).compileComponents();

    fixture = TestBed.createComponent(Exercicis);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
