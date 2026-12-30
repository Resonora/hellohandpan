import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { BottomMenu } from './bottom-menu';

describe('BottomMenu', () => {
  let component: BottomMenu;
  let fixture: ComponentFixture<BottomMenu>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BottomMenu],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(BottomMenu);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('links home to the root and leaves unfinished destinations disabled', async () => {
    await TestBed.inject(Router).navigateByUrl('/');
    await fixture.whenStable();
    const menu = fixture.nativeElement as HTMLElement;
    const home = menu.querySelector('a');

    expect(home?.getAttribute('href')).toBe('/');
    expect(home?.getAttribute('aria-current')).toBe('page');
    expect([...menu.querySelectorAll('button')].every((button) => button.disabled)).toBe(true);
  });
});
