import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplatesManagement } from './templates-management';

describe('TemplatesManagement', () => {
  let component: TemplatesManagement;
  let fixture: ComponentFixture<TemplatesManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TemplatesManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplatesManagement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
