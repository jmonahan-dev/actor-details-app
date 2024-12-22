import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { expect } from 'chai';

/**
 * Test suite for the AppComponent
 * Tests the basic functionality and initialization of the main app component
 */
describe('AppComponent', () => {
  /**
   * Test case to verify the successful creation of the app component
   * Uses TestBed to configure and create component instance
   */
  it('should create the app', async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([])]
    }).compileComponents();
    
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).to.exist;
  });
});
