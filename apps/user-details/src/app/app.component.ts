import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardTitle,
} from '@angular/material/card';
import { MatFormField, MatInput, MatLabel } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { UserService } from '@native-federation-demo/user';

@Component({
  imports: [
    RouterModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatFormField,
    MatInput,
    MatLabel,
    MatButton,
  ],
  selector: 'flir-user-details-app',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly userService = inject(UserService);

  user = this.userService.user;

  updateUserName(name: string): void {
    this.userService.updateName(name);
  }
}
