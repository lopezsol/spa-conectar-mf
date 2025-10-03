import { Component, inject, OnInit, OnDestroy, Renderer2, signal } from '@angular/core';
// import { stateManager } from 'ngx-shared-state'
// import { sharedStorageService } from 'ngx-shared-state'
import { state } from '@app/utility';
import { Subscription } from 'rxjs';
export interface User {
  id: number;
  name: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit, OnDestroy {
  subscription!: Subscription;
  user = signal<User | null>(null)

  ngOnInit(): void {
    this.guardarNombre()
    this.subscription = state.getItemObservable('user').subscribe((user: User) => {
      console.log('usuario desde state: ', user);
      this.user.set(user);
    });
  }

  guardarNombre() {
    state.setItem('isLoggedIn', true);
    state.setItem('contador', 123);
  }

  edit() {
    state.setItem('user', { id: 1, name: 'Sol' });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
