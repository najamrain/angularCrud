import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
// import { StudentModalComponent } from './student-modal/student-modal.component';
import { StudentComponent } from './components/student/student.component';
import { EmployeeComponent } from './components/employee/employee.component';
import { EmployeelogComponent } from './components/employeelog/employeelog.component';
import { PaymentlogComponent } from './components/paymentlog/paymentlog.component';
import { EmployeekillslogComponent } from './components/employeekillslog/employeekillslog.component';

const routes: Routes = [
  // {path: 'students', component: StudentComponent},
  {path: 'student', component: StudentComponent},
  {path: '', component: EmployeeComponent},
  {path: 'emplog', component: EmployeelogComponent},
  {path: 'paymentlog', component: PaymentlogComponent},
  {path: 'employeeskillslog', component: EmployeekillslogComponent},

  // {path: 'employee', component: EmployeeComponent},
  // {path: 'modal', component: StudentModalComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
