import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AtviveComponent } from './atvive.component';

describe('AtviveComponent', () => {
  let component: AtviveComponent;
  let fixture: ComponentFixture<AtviveComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AtviveComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AtviveComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
