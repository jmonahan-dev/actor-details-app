import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { assert } from 'chai'; // Import chai assertion library

import { ActorReviewsComponent } from './actor-reviews.component';

describe('ActorReviewsComponent', () => {
  let component: ActorReviewsComponent;
  let fixture: ComponentFixture<ActorReviewsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ActorReviewsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActorReviewsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    assert.isTrue(!!component); // Use chai's assert.isTrue
  });
});
