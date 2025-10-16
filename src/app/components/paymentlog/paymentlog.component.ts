import { Component, NgModule } from '@angular/core';
import { AbstractControl, FormBuilder, FormControl, FormGroup, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { EmployeeService } from 'src/app/services/employee.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-paymentlog',
  templateUrl: './paymentlog.component.html',
  styleUrls: ['./paymentlog.component.css']
})
export class PaymentlogComponent {
  submitted = false;
pendingTooHigh=true;
  paymentForm!: FormGroup;
  employeePayment = {'employeeName':'', 'paymentId': '', 'totalAmount': '', 'pendingAmount': '', 'employeeId': '', 'receiverId': '' }
  allPER: any;
  selectedPayment: any;
  private subscriptions: Subscription[] = [];
  constructor(private formBuilder: FormBuilder, private employeeService: EmployeeService, private modalService: NgbModal) { }

  ngAfterViewInit() {
    this.getAllPER();
  }
  ngOnInit(): void {
    this.paymentForm = this.formBuilder.group({
      id: [''],
      employeeName: ['', Validators.required],
      totalAmount: ['', Validators.required],
      pendingAmount: ['', Validators.required],
      employeeId: [''],
      receiverId: ['']
    });
    // this.setupSequentialEnabling(this.paymentForm);
  }

  updatePayment(modal: any, payment: any) {
    console.log('raw', payment);
    this.selectedPayment = payment;
    this.paymentForm.patchValue({
      id: payment.paymentId,
      employeeName: payment.employeeName,
      totalAmount: payment.totalAmount,
      pendingAmount: payment.pendingAmount,
      employeeId: payment.employeeId,
      receiverId: payment.receiverId
    })
    this.modalService.open(modal);
  }
  SubmitUpdatedPayment() {
    this.submitted = true; // 👈 this must be before validation check
    if (this.paymentForm.invalid) return;

    const updatedPayment = this.paymentForm.value;
    console.log("Submitting payment edit:", updatedPayment);

    this.employeeService.updatePayment(updatedPayment.id, updatedPayment)
      .subscribe({
        next: (response: any) => {
          console.log('Payment updated successfully:', response);
          alert('✅ Payment updated successfully!');
          window.location.reload();
        },
        error: (err: any) => {
          console.error('Error updating payment:', err);
        }
      });
  }

  getAllPER() {
    this.employeeService.getAllPER().subscribe(
      (res: any) => {
        this.allPER = res;
        console.log("All PER", this.allPER);
      },
      (err: any) => {
        console.log(err);
      }
    );
  }

  
  get paymentFormValidation(): { [key: string]: AbstractControl; } {
    return this.paymentForm.controls;
  }

  isInvalid(field: string): boolean {
    const control = this.paymentForm.get(field);
    return !!(
      (this.submitted || control?.touched) &&
      control?.errors?.['required']
    );
  }

pendingAmountError: boolean = false;

validatePendingAmount() {
  const total = this.paymentForm.get('totalAmount')?.value || 0;
  const pending = this.paymentForm.get('pendingAmount')?.value || 0;

  if (pending > total) {  // ✅ only greater than
    this.pendingAmountError = true;

    // Optional: auto-reset pending to total
    this.paymentForm.patchValue({ pendingAmount: total }, { emitEvent: false });
  } else {
    this.pendingAmountError = false;
  }
}



/****Disable and Enable functionality***/
  // private setupSequentialEnabling(form: FormGroup): void {
  //   const controls = Object.keys(form.controls);

  //   controls.forEach((name, index) => {
  //     if (index < controls.length - 1) {
  //       const current = form.get(name) as AbstractControl;
  //       const next = form.get(controls[index + 1]) as AbstractControl;

  //       const sub = current.valueChanges.subscribe((value) => {
  //         const hasValue =
  //           value !== null &&
  //           value !== undefined &&
  //           value.toString().trim() !== '';

  //         if (hasValue) {
  //           next.enable({ emitEvent: false });
  //         } else {
  //           next.reset({ value: '', disabled: true }, { emitEvent: false });
  //         }
  //       });

  //       this.subscriptions.push(sub);
  //     }
  //   });
  // }

  // ngOnDestroy(): void {
  //   // ✅ Always unsubscribe to prevent memory leaks
  //   this.subscriptions.forEach((sub) => sub.unsubscribe());
  // }

/****Disable and Enable functionality***/

}

