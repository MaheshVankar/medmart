import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Copywrite } from './copywrite';

describe('Copywrite', () => {
  let component: Copywrite;
  let fixture: ComponentFixture<Copywrite>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Copywrite]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Copywrite);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
