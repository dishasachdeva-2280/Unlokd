import { Component, signal } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-create-password',
  standalone: true,
  imports: [MaterialModule,CommonModule],
  templateUrl: './create-password.component.html',
  styleUrl: './create-password.component.scss'
})
export class CreatePasswordComponent {
    form!: FormGroup;
    public hide = signal(true);
     public clickEvent(event: MouseEvent): void {
      this.hide.set(!this.hide());
    }
    public hideConfirm = signal(true);
     public clickEventConfirm(event: MouseEvent): void {
      this.hideConfirm.set(!this.hideConfirm());
    }
  constructor(private router :Router, private dialogRef: MatDialogRef<CreatePasswordComponent>,private fb:FormBuilder ){}
  ngOnInit(){
      this.form = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required]]
    }, { validators: this.passwordMatchValidator });
  }
  passwordMatchValidator(form: FormGroup) {
  const passwordCtrl = form.get('password');
  const confirmCtrl = form.get('confirmPassword');

  const password = passwordCtrl?.value;
  const confirm = confirmCtrl?.value;

  // If either field is empty, do not apply mismatch error
  if (!password || !confirm) {
    confirmCtrl?.setErrors(confirmCtrl.hasError('required') ? { required: true } : null);
    return null;
  }

  if (password !== confirm) {
    confirmCtrl?.setErrors({ mismatch: true });
  } else {
    // Clear mismatch only if it's the only error
    if (confirmCtrl?.hasError('mismatch')) {
      confirmCtrl.setErrors(null);
    }
  }

  return null;
}

login(){
  this.dialogRef.close();
  this.router.navigate(['/login'])
}
cancel(){
  this.dialogRef.close();
}





 


 

  submit(): void {
    if (this.form.valid) {
     
      
      const passwordData = this.form?.get('password')?.value;
      this.dialogRef.close(passwordData);
    } else {
      this.form.markAllAsTouched();
    }
  }


}
