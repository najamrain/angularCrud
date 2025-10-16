import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeekillslogComponent } from './employeekillslog.component';

describe('EmployeekillslogComponent', () => {
  let component: EmployeekillslogComponent;
  let fixture: ComponentFixture<EmployeekillslogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeekillslogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeekillslogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
