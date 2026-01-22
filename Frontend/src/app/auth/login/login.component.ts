import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  email = '';
  password = '';

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  login(form: any) {
    if (form.invalid) {
      this.snackBar.open('⚠️ Please enter valid credentials', 'Close', {
        duration: 2500
      });
      return;
    }

    this.authService.login(this.email, this.password).subscribe({
      next: (res) => {
        this.authService.saveToken(res.token);

        this.snackBar.open('✅ Login successful', 'Close', {
          duration: 2500
        });

        this.router.navigate(['/dashboard']);
      },
      error: () => {
        this.snackBar.open('❌ Invalid credentials', 'Close', {
          duration: 2500
        });
      }
    });
  }
}
