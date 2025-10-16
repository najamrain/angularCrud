import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
 

  constructor(private http: HttpClient) { }

  createEmployee(model:any) {
    console.log("employee data", model)
    return this.http.post('http://localhost:8080/employee', model);
  }

  getAllStudents() {
    return this.http.get('http://localhost:8080/students');
  }
 

  saveStudent(model:any) {
    return this.http.post('http://localhost:8080/students', model);
  }
  saveGrade(model:any){
    return this.http.post('http://localhost:8080/create-grade', model)
  }

  updateStudent(model:any, id:any){
    return this.http.put('http://localhost:8080/update-student/'+id, model);
  }
  updateMyGrade(model:any, id:any){
    return this.http.put('http://localhost:8080/update-grade/'+id, model);
  }
  deleteStudent( model:any, id:any){
    return this.http.post('http://localhost:8080/delete/'+id, model);
  }
  deleteGrade(model:any, id:any){
    return this.http.post('http://localhost:8080/delete-grade/'+id, model);
  }


  getGrade(){
    return this.http.get('http://localhost:8080/grades')
  }

  createGrade(model:any){
    return this.http.post('http://localhost:8080/createGrade', model)
  }

  assignStudentsToGrade(model:any, id:any){
    return this.http.put('http://localhost:8080/assign-students/'+id, model);
  }

  getAllStudentsGrades() {
    return this.http.get('http://localhost:8080/students-grades');
  }

  deleteStudentGradeRow( model:any, id:any ) {
    return this.http.post('http://localhost:8080/delete-sg-row/'+id, model);
  }

  createTeacher1(model:any){
    console.log('this is teacher model', model)
    return this.http.post('http://localhost:8080/create-teacher', model);
  }
  createHomework(model:any){
    console.log('this is homework', model)
    return this.http.post('http://localhost:8080/create-homework', model);
  }
getAllTeacher(){
  return this.http.get('http://localhost:8080/get-all-teacher')
}
updateTeacher(model:any, id:any){
  return this.http.put('http://localhost:8080/update-teacher/'+id, model);
}
deleteTeacher(id:any){
  return this.http.post('http://localhost:8080/delete-teacher/'+id, {})
}
assignTeacherForGrade(gid:any, tid:any){
  return this.http.post('http://localhost:8080/add-teacher-into-grade/'+ gid + '/' + tid, {});
}

findById(model:any){
  return this.http.get('http://localhost:8080/get-assigned-teacher/'+model);
}

viewAssignedHomework(model:any){
  return this.http.get('http://localhost:8080/get-assigned-homework/'+model);
}
unassignedTeacher(id:any){
  return this.http.post('http://localhost:8080/un-assigned-teacher/'+id, {});
}
fetchAllHomework(){
  return this.http.get('http://localhost:8080/get-all-homework')
}


assignHomework(sid:any, hid:any){
  return this.http.post('http://localhost:8080/assign-homework/'+ sid + '/' + hid, {});
}
}
