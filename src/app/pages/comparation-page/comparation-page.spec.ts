import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComparationPage } from './comparation-page';

describe('ComparationPage', () => {
  let component: ComparationPage;
  let fixture: ComponentFixture<ComparationPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ComparationPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ComparationPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should toggle the filters panel', () => {
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(component.showFilters()).toBe(true);
    expect(button.textContent).toContain('Ocultar filtros');

    button.click();
    fixture.detectChanges();

    expect(component.showFilters()).toBe(false);
    expect(button.textContent).toContain('Mostrar filtros');
    expect(fixture.nativeElement.querySelector('aside')).toBeNull();
  });
});
