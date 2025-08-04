import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { inject } from '@angular/core';


export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const snackBar = inject(MatSnackBar);


  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      console.error('Error Interceptor:', error);
    
      let errorMessage = 'An unknown error occurred!';

      if (error.error instanceof ErrorEvent) {
        errorMessage = `Client Error: ${error.error.message}`;
      } else {
        switch (error.status) {
          case 400:

             errorMessage = `${error.error.message}`
            break;
          case 404:
            errorMessage = error.error.message || 'Bad Request / Not Found';
        
            break;
          case 401:
            errorMessage = 'Unauthorized. Please log in again.';
            router.navigate(['/login']);
            break;
          case 403:
            errorMessage = 'Forbidden. You do not have permission.';
            break;
          case 500:
            errorMessage = 'Server error. Try again later.';
            break;
          default:
            errorMessage = `Error ${error.status}: ${error.message}`;
        }
      }
  if(errorMessage=='No video assets found for this location'){
    return throwError(() => new Error(errorMessage));
  }
  if(errorMessage.includes('Company details not found')){
     return throwError(() => new Error(errorMessage));
  }

     
      return throwError(() => new Error(errorMessage));
    })
  );
};
