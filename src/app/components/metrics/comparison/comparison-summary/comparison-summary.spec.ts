import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComparisonSummary } from './comparison-summary';

describe('ComparisonSummary', () => {
  let component: ComparisonSummary;
  let fixture: ComponentFixture<ComparisonSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComparisonSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(ComparisonSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('formats total counts with k notation when they reach one thousand', () => {
    expect(component.formatCount(100000)).toBe('100k');
    expect(component.formatCount(1500)).toBe('1.5k');
    expect(component.formatCount(999)).toBe('999');
  });
});
