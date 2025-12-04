import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubscriptionsManagement } from './subscriptions-management';

describe('SubscriptionsManagement', () => {
  let component: SubscriptionsManagement;
  let fixture: ComponentFixture<SubscriptionsManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SubscriptionsManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubscriptionsManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
