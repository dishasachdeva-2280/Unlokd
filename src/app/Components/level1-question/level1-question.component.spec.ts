import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Level1QuestionComponent } from './level1-question.component';

describe('Level1QuestionComponent', () => {
  let component: Level1QuestionComponent;
  let fixture: ComponentFixture<Level1QuestionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Level1QuestionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Level1QuestionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
