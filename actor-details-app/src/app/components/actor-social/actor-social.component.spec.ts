import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ActorSocialComponent } from './actor-social.component';

describe('ActorSocialComponent', () => {
  let component: ActorSocialComponent;
  let fixture: ComponentFixture<ActorSocialComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ActorSocialComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActorSocialComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
