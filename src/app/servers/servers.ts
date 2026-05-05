import { Component } from '@angular/core';

@Component({
  selector: 'app-servers',
  // selector: '[app-servers]',
  // selector: '.app-servers',
  standalone: false,
  // template: `
  //   <app-server></app-server>
  //   <app-server></app-server>`,
  templateUrl: './servers.html',
  styleUrls: ['./servers.css'], 
})
export class Servers {
  allowNewServer = false;
  serverCreationStatus = 'No server was created!';
  serverName = 'testServer';
  username = '';
  serverCreated = false;
  servers = ['Testserver', 'Testserver 2', 'Testserver 3'];
  showDetails = false;
  log: number[] = [];

  constructor() {
    setTimeout(() => {
      this.allowNewServer = true;
    }, 2000);
  }

  onCreateServer() {
    this.serverCreated = true;
    this.servers.push(this.serverName);
    this.serverCreationStatus = 'Server was created. Name is ' + this.serverName;
  }

  onUpdateServerName(event :Event) {
    this.serverName = (<HTMLInputElement>event.target).value
  }

  onResetUsername() {
    this.username = '';
  }

  onToggleDetails() {
    this.showDetails = !this.showDetails;
    this.log.push(this.log.length + 1); //  counter
  }
}
