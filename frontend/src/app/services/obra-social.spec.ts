import { TestBed } from '@angular/core/testing';

import { ObraSocial } from './obra-social';

describe('ObraSocial', () => {
  let service: ObraSocial;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ObraSocial);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
