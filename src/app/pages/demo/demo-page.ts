import { Component } from '@angular/core';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [ButtonModule],
  templateUrl: './demo-page.html',
  styleUrl: './demo-page.css'
})
export class DemoPage {}
