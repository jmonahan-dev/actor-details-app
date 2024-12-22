import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';
import { assert } from 'chai'; // Import chai assertion library

import { ActorInfoComponent } from './actor-info.component';

describe('ActorInfoComponent', () => {
  let component: ActorInfoComponent;
  let fixture: ComponentFixture<ActorInfoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      imports: [ActorInfoComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ActorInfoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    assert.isTrue(!!component); // Use chai's assert.isTrue
  });
});
