import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';

describe('Header', () => {
  let component: Header;
  let fixture: ComponentFixture<Header>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Header],
    }).compileComponents();

    fixture = TestBed.createComponent(Header);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the brand and language button', () => {
    const header = fixture.nativeElement as HTMLElement;

    expect(header.querySelector('.brand-name')?.textContent).toBe('hellohandpan');
    expect(header.querySelector('img')?.getAttribute('src')).toContain('logo.png');
    expect(header.querySelector('button')?.getAttribute('aria-label')).toBe('Language: Danish');
    expect(header.querySelector('button')?.textContent?.trim()).toBe('DA');
  });
});
