import { Component, signal, OnInit, ChangeDetectorRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App implements OnInit {
  token: string | null = null;
  private parentOrigin = 'https://angular-project-1-kappa.vercel.app';
  constructor(private cdr: ChangeDetectorRef) {} // parent app origin

  ngOnInit() {
    window.addEventListener('message', (event) => {
      if (event.origin !== this.parentOrigin) return; // ✅ security check

      if (event.data?.token) {
        this.token = event.data.token;
        console.log('Token received from parent:', this.token);
        this.cdr.detectChanges();
      }
    });
  }
}
