import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubscriptionDetails } from './subscription-details';

describe('SubscriptionDetails', () => {
  let component: SubscriptionDetails;
  let fixture: ComponentFixture<SubscriptionDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubscriptionDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubscriptionDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
