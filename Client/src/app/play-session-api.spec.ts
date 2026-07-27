import { TestBed } from '@angular/core/testing';

import { PlaySessionApi } from './play-session-api';

describe('PlaySessionApi', () => {
  let service: PlaySessionApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlaySessionApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
