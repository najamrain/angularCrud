import { Component } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { StudentService } from 'src/app/services/student.service';
import * as XLSX from 'xlsx';

////
// import { MatMenuModule } from '@angular/material/menu';
// import { MatButtonModule } from '@angular/material/button';
////


@Component({
  selector: 'app-student',
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.css']
})
export class StudentComponent {

  students: any[] = [];
  student = { 'name': '', 'dataOfBirth': '', 'photo': '' }
  mygrade = { 'grade': '' }
  teacher1 = { 'name': '' }
  homework1 = { 'homework': '' }
  studentGrades: any[] = [];
  gradesStudents = { 'student': '', 'grade': 'grade' }
  allgrades: any[] = [];
  allteacher: any[] = [];
  selectedStudents: any
  selectedStudentForHomework: any
  selectedTG: any[] = [];
  selectedGrade: any
  editedStudent: any;
  editedTeacher: any;
  selectedTeacherId: any;
  selectedHomework: any;
  editedGrade: any;
  assignedTeacher: any[] = [];
  assignedHomework: any[] = []
  allHomework: any[] = [];
  public responseData: any;


  constructor(private studentService: StudentService, private modalService: NgbModal) { }
  ngOnInit() {
    this.studentService.getAllStudents().subscribe({
      next: (res: any) => {
        this.students = res;
      },
      error: (err: any) => {
        console.log(err);
      }
    })
    this.studentService.getAllTeacher().subscribe({
      next: (res: any) => {
        // console.log('all teacher are here',this.allteacher);
        this.allteacher = res;
      }
    })

    this.studentService.getGrade().subscribe({
      next: (res: any) => {
        this.allgrades = res;
        console.log("get all gradesttt", this.allgrades)
      },
      error: (err: any) => {
        console.log(err);
      }

    })

    /***fetch one to many relationship*/
    this.studentService.getAllStudentsGrades().subscribe({
      next: (res: any) => {
        console.log("This is the grades studente", res);
        // this.studentGrades=res;
        res.forEach((gradesStudents: any) => {
          gradesStudents.students.forEach((student: any) => {
            this.studentGrades.push({ 'id': gradesStudents.id, 'grade': gradesStudents.grade, 'student': student })
          })
        });
        console.log("This is the grades student", this.studentGrades);

      },
      error: (err: any) => {
        console.log(err);
      }
    })

    this.studentService.fetchAllHomework().subscribe({
      next: (res: any) => {
        this.allHomework = res;
        console.log("get all homework", this.allHomework)
      },
      error: (err: any) => {
        console.log(err);
      }

    })



  }
  submit() {
    this.studentService.saveStudent(this.student).subscribe({
      next: (res: any) => {
        window.location.reload();
        console.log(res);
      }
    })
  }
  // setStudent(event:any){
  //   this.selectedStudents = [event.target.value]
  // }

  // setGrade(event:any){
  //   this.selectedGrade = event.target.value
  // }
  openAddStudentModal(model: any) {
    this.modalService.open(model, {})
  }
  openAddStudentIntoGradeModal(model: any) {
    this.modalService.open(model, {})
  }
  openCreateGradeModal(model: any) {
    this.modalService.open(model, {})
  }
  openCreateTeacherModal(model: any) {
    this.modalService.open(model, {})
  }
  openCreateHomeworkModal(model: any) {
    this.modalService.open(model, {})
  }
  setTeacher(event: any) {
    this.selectedTeacherId = [event.target.value]
  }

  update(student: any) {
    this.studentService.updateStudent(student, student.id).subscribe({
      next: (res: any) => {
        window.location.reload()

        console.log(res)
      }
    })
    console.log("This is update button");
  }
  updateGradebaba(editedGrade: any) {
    this.studentService.updateMyGrade(editedGrade, editedGrade.id).subscribe({
      next: (res: any) => {
        window.location.reload();
      }
    })
    console.log("update grade check",)
  }
  updateTeacher() {
    this.studentService.updateTeacher(this.selectedStudents, this.selectedTeacherId).subscribe({
      next: (res: any) => {
        window.location.reload();
      }

    })
  }

  delete(student: any) {
    console.log("Delete Working")
    this.studentService.deleteStudent(student, student.id).subscribe({
      next: (res: any) => {
        window.location.reload()

        console.log(res)
      }
    })
  }
  deleteGrade(g: any) {
    this.studentService.deleteGrade(g, g.id).subscribe({
      next: (res: any) => {
        window.location.reload();
      }
    })
  }

  edit(student: any, modal: any) {
    this.editedStudent = student;
    console.log(this.editedStudent);
    this.modalService.open(modal, {})
  }

  editGrade(g: any, model: any) {
    this.editedGrade = g;
    this.modalService.open(model, {})
  }
  editTeacher(teacher: any, model: any) {
    this.editedTeacher = teacher;
    this.modalService.open(model, {})

  }
  openAssinTeacherModal(modal: any, id: any) {
    this.selectedStudents = id;
    console.log("passes student id", this.selectedStudents);
    this.modalService.open(modal, {});


  }
  createGrade() {
    this.studentService.saveGrade(this.mygrade).subscribe({
      next: (res: any) => {
        window.location.reload()
        console.log(res)
      }
    })
    console.log('create a grade working');
  }

  /*** */
  createTeacher() {
    this.studentService.createTeacher1(this.teacher1).subscribe({
      next: (res: any) => {

        window.location.reload();
        console.log("this is teacher created", res)

      }

    })
  }

  deleteTeacher(id: any) {
    console.log("delete teacher id", id);
  }
  createHomework() {
    this.studentService.createHomework(this.homework1).subscribe({
      next: (res: any) => {

        // window.location.reload();
        console.log("this is teacher created", res)

      }

    })
  }
  /*** */


  createStudentGrade() {
    console.log(this.selectedStudents, this.selectedGrade)
    let students = [this.students.find(a => a.id = this.selectedStudents)]
    this.studentService.assignStudentsToGrade(students, this.selectedGrade).subscribe({
      next: (res: any) => {
        window.location.reload();
        console.log(res);
      }
    })
  }


  deletesgrow(sg: any) {
    console.log("hhh", sg);
    this.studentService.deleteStudentGradeRow(sg, sg.id).subscribe({
      next(res: any) {
        window.location.reload();
      }
    })


  }
  submitassignTeacherForGrade() {
    console.log('selected tg baba', this.selectedStudents, this.selectedTeacherId)
    this.studentService.assignTeacherForGrade(this.selectedStudents, this.selectedTeacherId).subscribe({
      next(res: any) {
        window.location.reload();
      }

    })

  }

  submitassignHomework() {
    this.studentService.assignHomework(this.selectedStudentForHomework, this.selectedHomework).subscribe({
      next(res: any) {
        window.location.reload();
      }

    })

  }
  findBygid(model: any, assignedTeacherModal: any) {
    console.log("this is the grade iam passing", model);
    this.modalService.open(assignedTeacherModal, {});

    this.studentService.findById(model).subscribe({
      next: (res: any) => {
        this.assignedTeacher = res;

      },
      error: (err: any) => {
        console.log(err);
      }
    })


  }
  viewAssignedHomework(model: any, assignedHomeworkModak: any) {
    console.log("this is the grade iam passing", model);
    this.modalService.open(assignedHomeworkModak, {});

    this.studentService.viewAssignedHomework(model).subscribe({
      next: (res: any) => {
        this.assignedHomework = res;

      },
      error: (err: any) => {
        console.log(err);
      }
    })


  }

  unassignedTeacher(id: any) {
    this.studentService.unassignedTeacher(id).subscribe({
      next: (res: any) => {
        this.assignedTeacher = res;
        window.location.reload();

      },
      error: (err: any) => {
        console.log(err);
      }
    })
  }
  assignHomework(id: any, modal: any) {
    this.selectedStudentForHomework = id;
    this.modalService.open(modal, {});
  }


  /***download as excell */
  downloadExcel(separator = ',') {
    let table_id = "mytable";
    var fileName = 'ExcelSheet.xlsx';

    var rows: any = document.querySelectorAll('table#' + table_id + ' tr');

    var csv = [];

    for (var i = 0; i < rows.length; i++) {
      var row: any = [], cols = rows[i].querySelectorAll('td:not(.exclude), th:not(.exclude)');

      if ((rows[i].style.display == 'none') != true) {
        for (var j = 0; j < cols.length; j++) {
          if (cols[j].getElementsByTagName('button').length == 0) {
            var data = cols[j].innerText.replace(/(\r\n|\n|\r)/gm, '').replace(/(\s\s)/gm, ' ')
            data = data.replace(/"/g, '""');
            row.push(data + "   ");
          }
        }
        csv.push(row.join(separator));
      }
    }

    var csv_string = csv.join('\n');

    const arrayOfArrayCsv = csv_string.split("\n").map((row) => {
      return row.split(",");
    });

    const wb = XLSX.utils.book_new();
    const newWs = XLSX.utils.aoa_to_sheet(arrayOfArrayCsv);
    newWs['!cols'] = this.fitToColumn(arrayOfArrayCsv);

    XLSX.utils.book_append_sheet(wb, newWs, 'Sheet1');

    XLSX.writeFile(wb, fileName);
  }

  fitToColumn(arrayOfArray: any) {
    // get maximum character of each column
    return arrayOfArray[0].map((a: any, i: any) => ({ wch: Math.max(...arrayOfArray.map((a2: any) => a2[i] ? a2[i].toString().length : 0)) }));
  }
  /***download as excell */


}


// export to excell
