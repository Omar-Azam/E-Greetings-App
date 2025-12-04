import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SendCard } from './send-card';

describe('SendCard', () => {
  let component: SendCard;
  let fixture: ComponentFixture<SendCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SendCard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SendCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
