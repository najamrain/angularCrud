import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  constructor(private http: HttpClient) { }
   createEmployee(model:any) {
    console.log("employee data", model)
    return this.http.post('http://localhost:8080/createemployee', model);
  }

  getAllEmployee(){
    return this.http.get('http://localhost:8080/employees', {})
  }

  createPayment(model:any){
    return this.http.post('http://localhost:8080/createpayment', model)
  }
  getAllPayments(){
        return this.http.get('http://localhost:8080/getallpayments', {})

  }
  getAllPER(){
        return this.http.get('http://localhost:8080/getallper', {})

  }

  getAllReceiver(){
        return this.http.get('http://localhost:8080/getallreceiver', {})

  }

  updatePayment(id:any, model:any){
    console.log('in service',id)
    return this.http.put('http://localhost:8080/updatepayment/'+id, model)
  }

   getemployeeskills(){
    return this.http.get('http://localhost:8080/getemployeeskills', {})
  }
   getskillsemployee(){
    return this.http.get('http://localhost:8080/getskillsemployee', {})
  }
  createSkillsEmployeea(modal:any){
          console.log("going data api", modal);
    return this.http.post('http://localhost:8080/createskillsemployee', modal)
  }
  
  skillsupdate(modal:any){
          console.log("going data api", modal);
    return this.http.put('http://localhost:8080/skillsupdate', modal)
  }
  

}
