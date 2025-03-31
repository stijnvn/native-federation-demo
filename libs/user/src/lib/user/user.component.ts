import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
import { UserService } from './user.service';

@Component({
  selector: 'flir-user',
  imports: [CommonModule, MatIcon, MatIconButton, MatTooltip, MatButton],
  templateUrl: './user.component.html',
})
export class UserComponent {
  private readonly userService = inject(UserService);

  user = this.userService.user;

  logIn() {
    this.userService.logIn();
  }

  logOut() {
    this.userService.logOut();
  }
}
