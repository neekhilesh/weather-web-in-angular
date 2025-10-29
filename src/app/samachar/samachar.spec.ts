import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Samachar } from './samachar';

describe('Samachar', () => {
  let component: Samachar;
  let fixture: ComponentFixture<Samachar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Samachar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Samachar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
