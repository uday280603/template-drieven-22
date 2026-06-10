import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss'],
})
export class FormComponent implements OnInit {
  leaveArr = [
    'Sick Leave',
    'Casual Leave',
    'Paid Leave',
    'Earned Leave',
    'Annual Leave',
    'Vacation Leave',
    'Maternity Leave',
    'Paternity Leave',
    'Bereavement Leave',
    'Marriage Leave',
    'Compensatory Off',
    'Loss of Pay',
    'Work From Home',
    'Optional Holiday',
    'Public Holiday',
    'Emergency Leave',
    'Study Leave',
    'Sabbatical Leave',
  ];

  @ViewChild('vacationForm') vacationForm!: NgForm;

  minimumDate: string = '';

  constructor(private _snackbar: SnackbarService) {}

  ngOnInit(): void {
    const nextDate = new Date();
    nextDate.setDate(nextDate.getDate() + 1);

    this.minimumDate = nextDate.toISOString().split('T')[0];
  }

  onVacationRequest(): void {
    //  console.log(this.vacationForm);

    if (this.vacationForm.invalid) {
      this.vacationForm.form.markAllAsTouched();
    } else {
      this.vacationForm.reset();

      this._snackbar.openSnackBar(`LEAVE REQUEST SUBMITTED SUCCESSFULLY...!!`);
    }
  }
}
