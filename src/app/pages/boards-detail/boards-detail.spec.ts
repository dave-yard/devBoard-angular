import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BoardsDetail } from './boards-detail';

describe('BoardsDetail', () => {
  let component: BoardsDetail;
  let fixture: ComponentFixture<BoardsDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BoardsDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(BoardsDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
