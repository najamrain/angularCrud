import { Component, NgModule } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-employeelog',
  templateUrl: './employeelog.component.html',
  styleUrls: ['./employeelog.component.css']
})
export class EmployeelogComponent {
  employees: any[] = [];
  payments: any[] = [];
  allReciever: any[] = [];
  allPER: any[] = [];
  employeePayment = {'id':'','employeeName':'', 'totalAmount': '', 'pendingAmount': '', 'employee': '', 'receiver': '' }
  constructor(private employeeservice: EmployeeService, private modalService: NgbModal) { }

  ngAfterViewInit() {
    this.getAllEmployee();
    this.getAllPayments()
  }

  openAddPaymentModal(modal: any, empId:any) {
    this.employeePayment.employee=empId;
    this.employeePayment.employeeName=empId.employeeName;
      this.getAllReciever();
    return this.modalService.open(modal)
  }


  submitPayment() {
  console.log("Sending payment data:", this.employeePayment);
  this.employeeservice.createPayment(this.employeePayment).subscribe({
    next: (res: any) => {
      console.log("Payment created successfully:", res);
      // Optionally show a success message to the user
      alert("Payment submitted successfully!");
              window.location.reload();

    },
    error: (err) => {
      console.error("Error creating payment:", err);
      alert("Failed to submit payment. Please try again.");
    }
  });
}


  getAllEmployee() {
    this.employeeservice.getAllEmployee().subscribe(
      (res: any) => {
        this.employees = res;
        console.log("get all Employyes", this.employees);
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  getAllReciever() {
    this.employeeservice.getAllReceiver().subscribe(
      (res: any) => {
        this.allReciever = res;
        console.log("get all receiver", this.allReciever);
        
      },
      (err: any) => {
        console.log(err);
      }
    );
  }
getAllPayments(){
  this.employeeservice.getAllPayments().subscribe(
      (res: any) => {
        this.payments = res;
        console.log("get all payments", this.payments);
      },
      (err: any) => {
        console.log(err);
      }
    );
}




}
