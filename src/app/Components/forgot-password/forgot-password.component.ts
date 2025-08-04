import { Component } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoaderComponentComponent } from '../loader-component/loader-component.component';
import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [MaterialModule,CommonModule,LoaderComponentComponent],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.scss'
})
export class ForgotPasswordComponent {
  loading:boolean=false;
  forgotpassForm!:FormGroup
constructor(private router:Router,private fb:FormBuilder,private authservice:AuthService){}
login(){
  this.router.navigate(['/login'])
}
ngOnInit(){
    this.forgotpassForm = this.fb.group({
        email: [
          '',
          [
            Validators.required,
            Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$'),
          ],
        ],
      
      });
}
forgotpassword(){
  if(this.forgotpassForm.invalid){
    this.forgotpassForm.markAllAsTouched();
    return;
  }
  this.loading=true;
    const requestData = {
     
      email:  this.forgotpassForm?.get('email')?.value
      
    };
 this.authservice.forgotpassword(requestData).subscribe({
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
