import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PlaySessionForm } from './play-session-form';

describe('PlaySessionForm', () => {
  let component: PlaySessionForm;
  let fixture: ComponentFixture<PlaySessionForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlaySessionForm],
    }).compileComponents();

    fixture = TestBed.createComponent(PlaySessionForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
