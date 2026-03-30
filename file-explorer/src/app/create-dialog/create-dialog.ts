import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-create-dialog',
  standalone: true,
  imports: [
    ReactiveFormsModule, 
    MatDialogModule, 
    MatFormFieldModule, 
    MatInputModule, 
    MatButtonModule
  ],
  templateUrl: './create-dialog.html',
  styleUrl: './create-dialog.css',
})
export class CreateDialog implements OnInit {
  inputForm!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private dialogRef: MatDialogRef<CreateDialog>
  ) {}

  ngOnInit() {
    this.inputForm = this.fb.group({
      name: [''],
      isFolder: [true],
    });
  }

  submitForm() {
    if (this.inputForm.valid) {
      this.dialogRef.close(this.inputForm.value );
    }
  }
}
