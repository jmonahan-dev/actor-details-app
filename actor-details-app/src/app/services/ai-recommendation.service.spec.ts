import { TestBed } from '@angular/core/testing';
import { expect } from 'chai';

import { AiRecommendationService } from './ai-recommendation.service';

describe('AiRecommendationService', () => {
  let service: AiRecommendationService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AiRecommendationService);
  });

  it('should be created', () => {
    expect(service).to.exist;
  });
});
