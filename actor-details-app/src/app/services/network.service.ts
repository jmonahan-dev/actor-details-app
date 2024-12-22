// This service monitors the network status and provides observables for network connectivity and connection type
import { Injectable } from '@angular/core';
import { Network } from '@capacitor/network';
import { BehaviorSubject, Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class NetworkService {
  // BehaviorSubject to hold the online status of the network
  private isOnline = new BehaviorSubject<boolean>(true);
  // Observable to expose the online status to other parts of the application
  public isOnline$ = this.isOnline.asObservable();
  // BehaviorSubject to hold the type of network connection
  private connectionType = new BehaviorSubject<string>('unknown');

  constructor() { 
    this.initNetworkStatus();
  }

  // Initialize network status and set up listener for network changes
  private async initNetworkStatus() {
    try {
      // Get the current network status
      const status = await Network.getStatus();
      // Update the BehaviorSubjects with the current network status
      this.isOnline.next(status.connected);
      this.connectionType.next(status.connectionType);

      // Set up a listener to update the network status when it changes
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

  // Handle network status changes
  private handleNetworkChange(status: { connected: boolean; connectionType: string }) {
    if (!status.connected) {
      console.warn('Network connection lost. Some features may be limited.');
    } else {
      console.log('Network connection restored.');
    }
  }

  // Get the current network status
  public getCurrentStatus(): boolean {
    return this.isOnline.value;
  }

  // Get the current connection type as an observable
  public getConnectionType(): Observable<string> {
    return this.connectionType.asObservable();
  }

  // Check if the connection type is WiFi
  public isWiFi(): Observable<boolean> {
    return this.connectionType.pipe(
      map(type => type === 'wifi')
    );
  }

  // Check the quality of the network connection
  public async checkConnectionQuality(): Promise<'good' | 'poor' | 'offline'> {
    const status = await Network.getStatus();
    if (!status.connected) return 'offline';
    return status.connectionType === 'wifi' ? 'good' : 'poor';
  }
}