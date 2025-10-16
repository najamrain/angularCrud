import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmployeeService } from 'src/app/services/employee.service';
@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent {
  constructor(private employeeSErvice: EmployeeService, private modalService: NgbModal){}
  employee = { 'employeeName': '','employeePicture':'', 'employeeEmail': '', 'employeeDob': '', 'employeePhone': '', 'employeeCountry': '', 'employeeGender': '' }
 openAddEmployeeModal(model: any) {
    this.modalService.open(model, {})
  }


//   private readBase64(file:any): Promise<any> {
//   const reader = new FileReader();
//   return new Promise((resolve:any, reject) => {
//     reader.addEventListener('load', function () {
//       resolve(reader.result);
//     }, false);
//     reader.addEventListener('error', function (event) {
//       reject(event);
//     }, false);
//     reader.readAsDataURL(file);
//   });
// }

selectedFile: File | null = null;

onFileSelected(event: any): void {
  this.selectedFile = event.target.files[0] || null;

  if (!this.selectedFile) return;

  this.readBase64(this.selectedFile).then((data) => {
    // Remove the prefix if present
    const base64Data = data.includes(',') ? data.split(',')[1] : data;
    this.employee.employeePicture = base64Data;
  });
}

// Helper to read file as Base64
readBase64(file: File): Promise<string> {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
}

  submit() {
    this.employeeSErvice.createEmployee(this.employee).subscribe({
      next: (res: any) => {
        window.location.reload();
        console.log(res);
      }
    })
  }
}
