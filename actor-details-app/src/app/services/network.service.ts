import { Injectable } from '@angular/core';
import { Network } from '@capacitor/network';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {
  private isOnline = new BehaviorSubject<boolean>(true);
  public isOnline$ = this.isOnline.asObservable();
  private connectionType = new BehaviorSubject<string>('unknown');

  constructor() { 
    this.initNetworkStatus();
  }

  private async initNetworkStatus() {
    try {
      const status = await Network.getStatus();
      this.isOnline.next(status.connected);
      this.connectionType.next(status.connectionType);

      Network.addListener('networkStatusChange', status => {
        this.isOnline.next(status.connected);
        this.connectionType.next(status.connectionType);
        this.handleNetworkChange(status);
      });
    } catch (error) {
      console.error('Network status initialization failed:', error);
      // Assume online if we can't detect status
      this.isOnline.next(true);
    }
  }

  private handleNetworkChange(status: { connected: boolean; connectionType: string }) {
    if (!status.connected) {
      console.warn('Network connection lost. Some features may be limited.');
      
    } else {
      console.log('Network connection restored.');
      
    }
  }

  public getCurrentStatus(): boolean {
    return this.isOnline.value;
  }

  public getConnectionType(): Observable<string> {
    return this.connectionType.asObservable();
  }

  public isWiFi(): Observable<boolean> {
    return this.connectionType.pipe(
      map(type => type === 'wifi')
    );
  }

  public async checkConnectionQuality(): Promise<'good' | 'poor' | 'offline'> {
    const status = await Network.getStatus();
    if (!status.connected) return 'offline';
    return status.connectionType === 'wifi' ? 'good' : 'poor';
  }
}