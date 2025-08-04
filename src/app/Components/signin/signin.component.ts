import { Component, signal } from '@angular/core';
import { MaterialModule } from '../../module/material.module';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { LoaderComponentComponent } from '../loader-component/loader-component.component';
import { AuthService } from '../../Services/auth.service';
import { CookieService } from 'ngx-cookie-service';
@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [MaterialModule,CommonModule,LoaderComponentComponent],
  templateUrl: './signin.component.html',
  styleUrl: './signin.component.scss'
})
export class SigninComponent {
  loading:boolean=false;
  loginForm!: FormGroup;
   public hide = signal(true);

   public clickEvent(event: MouseEvent): void {
    this.hide.set(!this.hide());
  }
  ngOnInit(){
   

  
       this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$'),
        ],
      ],
      password: ['', Validators.required],
      rememberMe: [false],
    });
        const savedCredentials = this.getSavedCredentials();
    if (savedCredentials) {
      this.loginForm.patchValue({
        email: savedCredentials.email,
        password: savedCredentials.password,
        rememberMe: true,
      });
    }
  }
  constructor(private router:Router, private fb:FormBuilder,private authService:AuthService,private cookieservice:CookieService){}
  forgotpass(){
    this.router.navigate(['/forgot-password'])
  }
  register(){
    this.router.navigate(['/signup'])
  }
  
    public onSubmit(): void {
    

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { email, password, rememberMe } = this.loginForm.value;

    if (rememberMe) {
      this.saveCredentials(email, password);
    } else {
      this.clearSavedCredentials();
    }

    this.loading=true

    this.authService.login(email, password).subscribe({
      next: (response: any) => {
  
        const decrypttoken = response.data.token
       
       
        localStorage.setItem('authToken', decrypttoken);
     
        this.loading=false;
        this.router.navigate(['/dashboard']);
      },
      error: (error: any) => {
        this.loading=false;
       
      },
    });
  }

  private saveCredentials(email: string, password: string) {
   

    // Store in cookie for 7 days
    this.cookieservice.set('rememberedEmail', email, 7);
    this.cookieservice.set('rememberedPassword', password, 7);
  }

  private getSavedCredentials(): { email: string; password: string } | null {
    const encryptedEmail = this.cookieservice.get('rememberedEmail');
    const encryptedPassword = this.cookieservice.get('rememberedPassword');
if(encryptedEmail && encryptedPassword){
   return { email:encryptedEmail, password:encryptedPassword };
}
  
   return null;
    
   
  }

  private clearSavedCredentials() {
    this.cookieservice.delete('rememberedEmail');
    this.cookieservice.delete('rememberedPassword');
  }
}
