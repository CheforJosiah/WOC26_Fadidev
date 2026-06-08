import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class LoginComponent {
  constructor(private router: Router) {}
  isLogin: boolean = false;

  onLogin() {
    this.isLogin = true;
    this.router.navigate(['/movies']);
  }

  goToMovies() {
    // Logic here
    this.router.navigate(['/movies']);
  }
}
