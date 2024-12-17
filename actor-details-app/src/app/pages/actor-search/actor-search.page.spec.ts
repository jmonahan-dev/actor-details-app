import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActorSearchPage } from './actor-search.page';

describe('ActorSearchPage', () => {
  let component: ActorSearchPage;
  let fixture: ComponentFixture<ActorSearchPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(ActorSearchPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
