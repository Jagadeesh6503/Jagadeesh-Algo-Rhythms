import { Component } from '@angular/core';
import { AddRoomComponent } from './rooms/add-room.component';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AddRoomComponent, HttpClientModule],
  template: `<app-add-room></app-add-room>`
})
export class AppComponent {}