import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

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
    expect(component).toBeTruthy();
  });
});
