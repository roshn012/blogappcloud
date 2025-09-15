import {render, screen} from '@testing-library/react'
import "@testing-library/jest-dom";
import Sample_1 from '../src/components/Sample_1'

test('check label and input', () => {
  render(<Sample_1/>)

  expect(screen.getByText("Name")).toBeInTheDocument()
  expect(screen.getByPlaceholderText("Enter your name")).toBeInTheDocument()

})


test('render submit button',()=>{
    render(<Sample_1/>)
    expect(screen.getByRole("button",{name: /submit/i})).toBeInTheDocument()
})