import { HttpInterceptorFn } from '@angular/common/http';
export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const authToken = localStorage.getItem('authToken');
  if (authToken) {
    const isFormData = req.body instanceof FormData;
    const modifiedReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authToken}`,
        ...(isFormData ? {} : { 'Content-Type': 'application/json' })
      },
    });
    return next(modifiedReq);
  }

  return next(req);
};
