import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders hero name", () => {
  render(<App />);
  const nameElement = screen.getAllByText(/Kgodiso/i)[0];
  expect(nameElement).toBeInTheDocument();
});
