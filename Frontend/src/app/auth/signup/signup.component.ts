import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent {

  name = '';
  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  signup(form: any) {
    if (form.invalid) {
      this.snackBar.open('⚠️ Please fill all fields correctly', 'Close', {
        duration: 3000
      });
      return;
    }

    this.authService.signup(this.name, this.email, this.password).subscribe({
      next: () => {
        this.snackBar.open('🎉 Signup successful! Please login.', 'Close', {
          duration: 3000
        });

        this.router.navigate(['/login']);
      },
      error: () => {
        this.snackBar.open('❌ Signup failed', 'Close', {
          duration: 3000
        });
      }
    });
  }
}
