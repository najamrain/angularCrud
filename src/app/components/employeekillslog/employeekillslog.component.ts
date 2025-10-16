import { Component, OnInit, TemplateRef } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employeekillslog',
  templateUrl: './employeekillslog.component.html',
  styleUrls: ['./employeekillslog.component.css']
})
export class EmployeekillslogComponent implements OnInit {

  allEmployee = { id: '', employeeName: '' };
  allemployees: any;
  employees: any[] = [];
  groupedEmployees: any[] = [];
  skillsEmployee = { id: '', employee:{id:''}, skillName: '' };
  selectedEmployee: any;
  selectedEmployeeforUpdate:any
  skillsUpdateForm = FormGroup;
  constructor(private formBuilder: FormBuilder, private employeeservice: EmployeeService, private modalService: NgbModal) { }

  ngOnInit(): void {
    this.getskillsemployee();

  }

  opnaddSkills(modal: any) {
    // this.selectedEmployee.id=employee.id;
    // this.selectedEmployee.skillName=employee.skillName;
    // this.selectedEmployee.employeeName=employee.employeeName;
    this.getAllEmployee();
    this.modalService.open(modal);
  }

  submitForm() {
    console.log("selected employeebb", this.selectedEmployee);
    // this.skillsEmployee.id = this.selectedEmployee.id;
    this.skillsEmployee.employee.id = this.selectedEmployee.id;
    this.skillsEmployee.skillName = this.skillsEmployee.skillName;
    console.log("going data here", this.skillsEmployee);
    this.employeeservice.createSkillsEmployeea(this.skillsEmployee).subscribe({
      next: (res: any) => {
        console.log("afetr submotting", res);
      },
      error: (error: any) => {
        console.log("error producing", error)
      }
    });

  }
  submitFormupdate(emp:any) {
    console.log("selected employeebb", this.selectedEmployee);
    // this.skillsEmployee.id = this.selectedEmployee.id;
    this.skillsEmployee.employee.id = emp.id;
    // this.skillsEmployee.skillName = ;
    console.log("going data in update", this.skillsEmployee);
    this.employeeservice.skillsupdate(this.skillsEmployee).subscribe({
      next: (res: any) => {
        console.log("afetr submotting", res);
      },
      error: (error: any) => {
        console.log("error producing", error)
      }
    });

  }


  openSkillsUpdateModal(modal: any, emp: any) {
    console.log("selected employee in update",emp )
    this.selectedEmployee=emp;
    this.selectedEmployeeforUpdate=emp.employee.employeeName;
    this.skillsEmployee.id=emp.employee.id;
    // this.skillsEmployee.employee = emp;
    this.skillsEmployee.skillName = emp.skillName;
    // this.skillsEmployee.employee=emp;
    console.log("going data", this.skillsEmployee);
    this.modalService.open(modal);
  }






  getskillsemployee() {
    this.employeeservice.getskillsemployee().subscribe(
      (res: any) => {
        this.employees = res;
        console.log("Raw employees & skills:", this.employees);
      },
      (err: any) => {
        console.error(err);
      }
    );
  }



  getAllEmployee() {
    this.employeeservice.getAllEmployee().subscribe(
      (res: any) => {
        this.allemployees = res;
        console.log("get all Employyes", this.allemployees);
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  onEmployeeSelect(event: any) {
  console.log('Selected employee:', this.selectedEmployee);
}

}
