import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ActorAiInsightsComponent } from './actor-ai-insights.component';

describe('ActorAiInsightsComponent', () => {
  let component: ActorAiInsightsComponent;
  let fixture: ComponentFixture<ActorAiInsightsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ActorAiInsightsComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActorAiInsightsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
