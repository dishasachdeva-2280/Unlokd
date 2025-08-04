import { Component, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { MaterialModule } from '../../module/material.module';
import { CommonModule } from '@angular/common';
import { LoaderComponentComponent } from '../loader-component/loader-component.component';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [MaterialModule,CommonModule,LoaderComponentComponent],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent {
  token:any;
 loading:boolean=false;
  resetPasswordForm!:FormGroup
     public hide = signal(true);
       public clickEvent(event: MouseEvent): void {
        this.hide.set(!this.hide());
      }
      public hideConfirm = signal(true);
       public clickEventConfirm(event: MouseEvent): void {
        this.hideConfirm.set(!this.hideConfirm());
      }
constructor(private router:Router,private fb:FormBuilder,private authservice:AuthService,private route:ActivatedRoute){
    this.route.queryParams.subscribe((params) => {
      let rawtoken = params['token'] ?? '';
      let decodedToken = decodeURIComponent(rawtoken);
      this.token = decodedToken.replace(/ /g, '+');
    });
}
login(){
  this.router.navigate(['/login'])
}
ngOnInit(){
    this.resetPasswordForm = this.fb.group({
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
reset(){
  if(this.resetPasswordForm.invalid){
    this.resetPasswordForm.markAllAsTouched();
    return;
  }
  const requestData = {
      token: this.token,
      newPassword:  this.resetPasswordForm?.get('password')?.value
      
    };
   this.authservice.resetpassword(requestData).subscribe({
      next: (response: any) => {
  
     
        this.loading=false;
        this.router.navigate(['/login']);
      },
      error: (error: any) => {
        this.loading=false;
       
      },
    });
}
}
