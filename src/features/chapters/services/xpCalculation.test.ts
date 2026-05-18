import { detectRankUp } from './xpCalculation';

describe('detectRankUp', () => {
  it('returns the new rank name when XP crosses a threshold', () => {
    expect(detectRankUp(350, 100)).toBe('Junior Builder');
  });

  it('returns null when XP stays within the same rank', () => {
    expect(detectRankUp(0, 50)).toBeNull();
  });
});
