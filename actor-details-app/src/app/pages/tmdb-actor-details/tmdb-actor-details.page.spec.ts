import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TmdbActorDetailsPage } from './tmdb-actor-details.page';

describe('TmdbActorDetailsPage', () => {
  let component: TmdbActorDetailsPage;
  let fixture: ComponentFixture<TmdbActorDetailsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TmdbActorDetailsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
