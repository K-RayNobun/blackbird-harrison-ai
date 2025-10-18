import { render, screen } from '@testing-library/react';
import LoginForm from '.';
import React from "react";

const emailValidator = require('email-validator')

test('renders sign in page', () => {
  render(<LoginForm />);
  const signInText = screen.getByText("Sign in");
  expect(signInText).toBeInTheDocument();
});

