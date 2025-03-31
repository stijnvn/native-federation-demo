import { Injectable, signal, WritableSignal } from '@angular/core';
import { User } from './user';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private writableUser: WritableSignal<User | undefined> = signal(undefined);

  logIn(): void {
    this.writableUser.set({
      username: `stijnvn`,
      name: `Stijn Van Nieuwenhuyse`,
    });
  }

  logOut(): void {
    this.writableUser.set(undefined);
  }

  updateName(name: string): void {
    this.writableUser.update((user) => {
      if (user === undefined) {
        return undefined;
      }
      return { ...user, name };
    });
  }

  user = this.writableUser.asReadonly();
}
