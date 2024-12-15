import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ActorAwardsComponent } from './actor-awards.component';

describe('ActorAwardsComponent', () => {
  let component: ActorAwardsComponent;
  let fixture: ComponentFixture<ActorAwardsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ActorAwardsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActorAwardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
