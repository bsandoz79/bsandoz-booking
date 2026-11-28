import { fireEvent, render, screen } from '@testing-library/react';
import { Comparateur } from './Comparateur';

const avant = { src: '/avant.jpg', alt: 'Toit couvert de mousse' };
const apres = { src: '/apres.jpg', alt: 'Toit propre' };

describe('Comparateur', () => {
  it('montre les deux images avec leur texte alternatif et un curseur nommé', () => {
    render(<Comparateur avant={avant} apres={apres} libelleCurseur="Comparer le toit" />);
    expect(screen.getByRole('img', { name: 'Toit couvert de mousse' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Toit propre' })).toBeInTheDocument();
    expect(screen.getByRole('slider', { name: 'Comparer le toit' })).toHaveValue('50');
  });

  it('déplace le séparateur quand le curseur change', () => {
    const { container } = render(<Comparateur avant={avant} apres={apres} depart={30} />);
    const curseur = screen.getByRole('slider');
    expect(container.firstChild).toHaveStyle({ '--position': '30%' });
    fireEvent.change(curseur, { target: { value: '80' } });
    expect(curseur).toHaveValue('80');
    expect(curseur).toHaveAttribute('aria-valuetext', '80 % après');
    expect(container.firstChild).toHaveStyle({ '--position': '80%' });
  });
});
