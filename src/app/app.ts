import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BtnsIcons } from './components/btns-icons/btns-icons';
import { MatButton } from '@angular/material/button';
import { Login } from './components/login/login';
import { Navigation } from './components/navigation/navigation';
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, BtnsIcons,Login,Navigation],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('angular_material_app');
}
