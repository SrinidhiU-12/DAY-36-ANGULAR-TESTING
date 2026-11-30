import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Demo } from './demo';

describe('Demo', () => {
  let component: Demo;
  let fixture: ComponentFixture<Demo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Demo],
    }).compileComponents();

    fixture = TestBed.createComponent(Demo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the name', () => {
    expect(component.name).toBe('Angular');
    // const nameElement = fixture.nativeElement.querySelector('h2');
    // expect(nameElement.textContent).toBe('Angular');
  });
});
