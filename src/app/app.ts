import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navigation } from "./components/navigation/navigation";
import { NewItem } from "./components/items/new-item/new-item";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navigation, NewItem],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('inventorizacijaKU2025');
}
