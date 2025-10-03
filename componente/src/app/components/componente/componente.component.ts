import { Component, OnInit, signal } from '@angular/core';
import { state } from '@app/utility';
import { Subscription } from 'rxjs';

export interface User {
  id: number;
  name: string;
}

@Component({
  selector: 'app-componente',
  standalone: true,
  imports: [],
  templateUrl: './componente.component.html',
  styleUrls: ['./componente.component.css'],
})
export class ComponenteComponent implements OnInit {
  user = signal<User | null>(null);
  subscription!: Subscription;

  ngOnInit(): void {
    this.subscription = state.getItemObservable('user').subscribe((user: User) => {
      console.log('usuario desde state: ', user);
      this.user.set(user);
    });

    this.leerValores()
  }

  edit() {
    state.setItem('user', { id: 2, name: 'Pepito' });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }


  leerValores() {
    const user = state.getItemValue('user');
    this.user.set(user)
    console.log('Usuario inicial:', user);
    console.log(state);
  }

  leerKeys() {
    const keys = state.getAllKeys()
    console.log({ keys });
  }

  removeItem() {
    state.resetItem('user')
  }

  clear() {
    state.resetAll()

  }

  destroy() {
    state.removeAll()

  }
}
