// This service handles taking pictures using the device camera or a web fallback
import { Injectable } from '@angular/core';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Platform } from '@ionic/angular';
import { Capacitor } from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class CameraService {

  constructor() { }

  // Take a picture using the device camera or a web fallback
  async takePicture(): Promise<string> {
    // Check if running on mobile device
    if (Capacitor.isNativePlatform()) {
      try {
        // Use the device camera to take a picture
        const image = await Camera.getPhoto({
          quality: 90, // Set the quality of the image
          allowEditing: true, // Allow the user to edit the image before saving
          resultType: CameraResultType.DataUrl, // Return the image as a base64-encoded string
          source: CameraSource.Camera // Use the device camera as the source
        });
        return image.dataUrl || ''; // Return the base64-encoded image string or an empty string if not available
      } catch (error) {
        console.error('Error taking picture:', error); // Log any errors that occur
        throw error; // Rethrow the error to be handled by the caller
      }
    } else {
      // Web fallback
      return new Promise((resolve, reject) => {
        // Create a file input element to allow the user to select an image file
        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*'; // Accept only image files

        // Handle the file selection event
        fileInput.onchange = (e: any) => {
          const file = e.target.files[0];
          if (file) {
            const reader = new FileReader();
            reader.onload = () => {
              resolve(reader.result as string); // Resolve the promise with the base64-encoded image string
            };
            reader.onerror = (error) => {
              reject(error); // Reject the promise if an error occurs
            };
            reader.readAsDataURL(file); // Read the selected file as a base64-encoded string
          }
        };

        fileInput.click(); // Programmatically click the file input to open the file picker dialog
      });
    }
  }
}
