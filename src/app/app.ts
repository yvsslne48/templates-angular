import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderPanier } from './layout/header-panier/header-panier';
import { Aside } from './layout/aside/aside';
import { Footer } from './layout/footer/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderPanier, Aside, Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
