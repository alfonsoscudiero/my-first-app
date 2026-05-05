import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app';
import { ServerComponent } from './server/server.component';
import { Servers } from './servers/servers';
import { WarningAlert } from './warning-alert/warning.alert';
import { SuccessMessage } from './success-message/success-message';

@NgModule({
  declarations: [AppComponent, ServerComponent, Servers, WarningAlert, SuccessMessage],
  imports: [BrowserModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [AppComponent],
})
export class AppModule {}
