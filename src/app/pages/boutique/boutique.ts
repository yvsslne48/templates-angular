import { Component } from '@angular/core';
import { Catalogue } from '../../catalogue/catalogue';

@Component({
  selector: 'app-boutique',
  imports: [Catalogue],
  templateUrl: './boutique.html',
  styleUrl: './boutique.css',
})
export class Boutique {}
