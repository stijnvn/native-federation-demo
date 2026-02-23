import { Component, computed, inject } from '@angular/core';
import { MatToolbar } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';
import { UserComponent, UserService } from '@stijnvn/user';
import { ComponentLoaderComponent } from '../component-loader/component-loader.component';
import { ComponentOptions } from '../component-loader/component-options';

@Component({
  imports: [RouterModule, MatToolbar, UserComponent, ComponentLoaderComponent],
  selector: 'flir-shell-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  private readonly userService = inject(UserService);

  isLoggedIn = computed(() => this.userService.user() !== undefined);

  components: ComponentOptions[] = [
    // {
    //   remoteEntry: 'http://localhost:4201/remoteEntry.json',
    //   exposedModule: './Component',
    // },
    // {
    //   remoteEntry: 'http://localhost:4202/remoteEntry.json',
    //   exposedModule: './Component',
    // },
    {
      remoteEntry: 'http://localhost:8080/remoteEntry.json',
      exposedModule: './Component',
    },
  ];
}
