import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';
import { tap } from 'rxjs';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './register-page.component.html',
})
export class RegisterPageComponent {
  fb = inject(FormBuilder);
  authService = inject(AuthService);
  router = inject(Router);
  hasError = signal(false);
  isPosting = signal(false);
  isRegistered = signal(false);

  registerForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
    fullName: ['', [Validators.required]],
  });

  onSubmit() {
    if (this.registerForm.invalid) {
      this.hasError.set(true);
    }

    const {
      email = '',
      password = '',
      fullName = '',
    } = this.registerForm.value;
    this.authService
      .register(email!, password!, fullName!)
      .pipe(
        tap(() => {
          this.registerForm.get('email')!.setValue('');
          this.registerForm.get('password')!.setValue('');
          this.registerForm.get('fullName')!.setValue('');
        })
      )
      .subscribe((isSuccessful) => {
        if (isSuccessful) {
          this.isRegistered.set(true);
          // this.registerForm.markAllAsTouched();
          this.router.navigateByUrl('/auth/login');
          return;
        }

        this.hasError.set(true);
      });
  }
}
