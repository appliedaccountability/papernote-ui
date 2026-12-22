import { render, screen } from '@testing-library/react';
import ProcessIndicator, { type ProcessStage } from '../ProcessIndicator';

const stage = (color?: string): ProcessStage =>
  ({ id: 's', name: 'Qualified', count: 3, color }) as ProcessStage;

const classesFor = (color?: string) => {
  const { container, unmount } = render(<ProcessIndicator stages={[stage(color)]} />);
  const html = container.innerHTML;
  unmount();
  return html;
};

describe('ProcessIndicator', () => {
  it('draws a color it has no entry for as slate', () => {
    expect(classesFor('cyan')).toBe(classesFor('slate'));
    expect(classesFor('')).toBe(classesFor('slate'));
    expect(classesFor(undefined)).toBe(classesFor('slate'));
  });

  it('draws a color it knows in that color', () => {
    expect(classesFor('teal')).toContain('bg-teal-50');
    expect(classesFor('teal')).not.toBe(classesFor('slate'));
  });

  it('shows the stage name and count', () => {
    render(<ProcessIndicator stages={[stage('cyan')]} />);
    expect(screen.getByText('Qualified')).toBeInTheDocument();
    // The stage's count, and the total of the one stage.
    expect(screen.getAllByText('3')).toHaveLength(2);
  });
});
