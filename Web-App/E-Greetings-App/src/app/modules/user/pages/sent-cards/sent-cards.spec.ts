import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SentCards } from './sent-cards';

describe('SentCards', () => {
  let component: SentCards;
  let fixture: ComponentFixture<SentCards>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SentCards]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SentCards);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
