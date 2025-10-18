import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LoginForm from '.';
import React from "react";

const emailValidator = require('email-validator')

test('renders sign in page', () => {
  render(<LoginForm />);
  const signInText = screen.getByText("Sign in");
  expect(signInText).toBeInTheDocument();
});

// Add more unit test here
test('valid email validation', async() => {
  const user = userEvent.setup();

  render(<LoginForm />);

  const emailInput = screen.getByLabelText("Email Address");
  const submitButton = screen.getByRole('button', { name: /Sign in/i });

  const validEmail = 'myemail@propelleraero.com';
  await user.type(emailInput, validEmail);
  expect(emailInput).toHaveValue(validEmail)
  await user.click(submitButton);

  expect(emailValidator.validate(validEmail)).toBe(true);
});

test('invalid email validation', async () => {
  const user = userEvent.setup();
  render(<LoginForm />);

  const emailInput = screen.getByLabelText("Email Address");
  const submitButton = screen.getByRole("button", { name: /Sign in/i });

  const validEmail = "myemail-com";
  await user.type(emailInput, validEmail);
  expect(emailInput).toHaveValue(validEmail);
  await user.click(submitButton);

  expect(emailValidator.validate(validEmail)).toBe(true);
});

test("valid password validation", async () => {
  const user = userEvent.setup();
  render(<loginForm />);

  const pwdInput = screen.getByLabelText("Password");
  const submitButton = screen.getByRole("button", { name: /Sign in/i });

  const pwd = "ThE_5tr0ng-P@s5w0rd";

  await user.type(pwdInput, pwd);
  await user.click(submitButton);

  const regex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\W_]{8,}$/;

  expect(regex.test(pwd)).toBe(true);
});

test('invalid password validation', async () => {
  const user = userEvent.setup();
  render(<loginForm />);

  const pwdInput = screen.getByLabelText("Password");
  const submitButton = screen.getByRole('button', { name: /Sign in/i });

  const pwd = 'mypassword';

  await user.type(pwdInput, pwd);
  await user.click(submitButton);

  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d])[A-Za-z\d\W_]{8,}$/;

  const passwordError = screen.getByText()

  expect(regex.test(pwd)).toBe(false);
});
