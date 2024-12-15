import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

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
    expect(component).toBeTruthy();
  });
});
