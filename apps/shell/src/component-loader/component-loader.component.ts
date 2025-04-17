import { loadRemoteModule } from '@angular-architects/native-federation';
import {
  Component,
  effect,
  input,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { ComponentOptions } from './component-options';

@Component({
  selector: 'flir-component-loader',
  templateUrl: './component-loader.component.html',
})
export class ComponentLoaderComponent {
  private readonly viewContainer = viewChild.required('container', {
    read: ViewContainerRef,
  });
  options = input.required<ComponentOptions>();

  constructor() {
    effect(async () => {
      this.viewContainer().clear();
      const Component = await loadRemoteModule(this.options()).then(
        (m) => m.AppComponent
      );
      this.viewContainer().createComponent(Component);
    });
  }
}
