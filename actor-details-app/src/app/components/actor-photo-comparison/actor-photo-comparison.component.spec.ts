import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { assert } from 'chai'; // Import chai assertion library

import { ActorPhotoComparisonComponent } from './actor-photo-comparison.component';

describe('ActorPhotoComparisonComponent', () => {
  let component: ActorPhotoComparisonComponent;
  let fixture: ComponentFixture<ActorPhotoComparisonComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ActorPhotoComparisonComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActorPhotoComparisonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    assert.isTrue(!!component); // Use chai's assert.isTrue
  });
});
