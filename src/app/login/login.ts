import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { LoginForm } from '../login-form/login-form';

@Component({
  selector: 'app-login',
  imports: [FormsModule, LoginForm],
  templateUrl: './login.html',
  styleUrl: './login.css',       
})
export class Login {
  email = signal('');
  nom = signal('');
}