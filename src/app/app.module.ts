import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
// import { FormsModule } from '@angular/forms';
// import { StudentModalComponent } from './student-modal/student-modal.component';
import { StudentComponent } from './components/student/student.component';
import { EmployeeComponent } from './components/employee/employee.component';
import { EmployeelogComponent } from './components/employeelog/employeelog.component';
import { PaymentlogComponent } from './components/paymentlog/paymentlog.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NavbarComponent } from './components/navbar/navbar.component';
import { EmployeekillslogComponent } from './components/employeekillslog/employeekillslog.component';
import { NgOptimizedImage } from "../../node_modules/@angular/common/index";

@NgModule({
  declarations: [
    AppComponent,
    AppComponent,
    StudentComponent,
    EmployeeComponent,
    EmployeelogComponent,
    PaymentlogComponent,
    NavbarComponent,
    EmployeekillslogComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    FormsModule,
    FormsModule,
    ReactiveFormsModule,
    NgOptimizedImage
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
