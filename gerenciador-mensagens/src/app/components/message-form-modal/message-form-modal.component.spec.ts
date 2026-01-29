import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MessageFormModalComponent } from './message-form-modal.component';

describe('MessageFormModalComponent', () => {
  let component: MessageFormModalComponent;
  let fixture: ComponentFixture<MessageFormModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessageFormModalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MessageFormModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
