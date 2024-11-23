import { Injectable } from '@angular/core';
import { Network } from '@capacitor/network';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {
  private isOnline = new BehaviorSubject<boolean>(true);
  public isOnline$ = this.isOnline.asObservable();

  constructor() { 
    this.initNetworkStatus();
  }

  private async initNetworkStatus() {
    const status = await Network.getStatus();
    this.isOnline.next(status.connected);
    Network.addListener('networkStatusChange', status => {
      this.isOnline.next(status.connected);
    });
  }

  public getCurrentStatus(): boolean {
    return this.isOnline.value;
  }
}
