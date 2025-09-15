import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import UserPage from '../src/components/UserPage';
import "@testing-library/jest-dom";

test('',async()=>{
    render(<UserPage/>)
    const input = screen.getByPlaceholderText("Enter your name")
    const button=screen.getByRole('button')

    await userEvent.type(input,"Viju")
    expect(screen.getByText("Hello Viju")).toBeInTheDocument()
})
test('displays green',()=>{

})