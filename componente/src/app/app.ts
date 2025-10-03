import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ComponenteComponent } from "./components/componente/componente.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('componente');
}
