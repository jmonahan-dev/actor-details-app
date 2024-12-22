import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { assert } from 'chai'; // Import chai assertion library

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
    assert.isTrue(!!component); // Use chai's assert.isTrue
  });
});
