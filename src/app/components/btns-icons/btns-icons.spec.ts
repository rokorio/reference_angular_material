import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BtnsIcons } from './btns-icons';

describe('BtnsIcons', () => {
  let component: BtnsIcons;
  let fixture: ComponentFixture<BtnsIcons>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BtnsIcons]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BtnsIcons);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
