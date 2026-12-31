import { Navigate, Route, Routes } from 'react-router-dom';

import { SignInPage } from './SignInPage';
import { SignUpPage } from './SignUpPage';
import { ForgotPasswordPage } from './ForgotPasswordPage';

export function AuthPages() {
  return (
    <Routes>
      <Route index element={<Navigate to="sign-in" replace />} />

      <Route path="sign-in" element={<SignInPage />} />

      <Route path="sign-up" element={<SignUpPage />} />

      <Route
        path="forgot-password"
        element={<ForgotPasswordPage />}
      />

      <Route path="*" element={<Navigate to="sign-in" replace />} />
    </Routes>
  );
}