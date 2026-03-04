import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import Home from '@/app/page';


describe('Home Page', () => {
  it('Home page should renders an input box for movie id', () => {
    render(<Home />);

    const inputBox = screen.getByRole('textbox');
    expect(inputBox).toBeInTheDocument();
  });
});
