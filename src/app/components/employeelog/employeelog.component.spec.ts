import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EmployeelogComponent } from './employeelog.component';

describe('EmployeelogComponent', () => {
  let component: EmployeelogComponent;
  let fixture: ComponentFixture<EmployeelogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ EmployeelogComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EmployeelogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
