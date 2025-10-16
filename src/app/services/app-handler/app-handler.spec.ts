import { TestBed } from '@angular/core/testing';

import { StatusHandler } from './app-handler';

describe('StatusHandler', () => {
  let service: StatusHandler;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StatusHandler);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
