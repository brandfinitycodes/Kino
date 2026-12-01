import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ForgotPasswordModal from '../components/ForgotPasswordModal';
import axios from '../utils/axios';

vi.mock('../utils/axios', () => ({
  default: {
    post: vi.fn()
  }
}));

describe('ForgotPasswordModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders nothing when closed', () => {
    const { container } = render(
      <ForgotPasswordModal isOpen={false} onClose={vi.fn()} />
    );
    expect(container.firstChild).toBeNull();
  });

  it('locks email when lockEmail is true and completes 2-step reset flow', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onSuccess = vi.fn();

    axios.post
      .mockResolvedValueOnce({ data: { success: true, message: 'Code sent!' } })
      .mockResolvedValueOnce({ data: { success: true, message: 'Password updated!' } });

    render(
      <ForgotPasswordModal
        isOpen={true}
        onClose={onClose}
        defaultEmail="creator@growfox.biz"
        lockEmail={true}
        onSuccess={onSuccess}
      />
    );

    const emailInput = screen.getByPlaceholderText('you@example.com');
    expect(emailInput).toHaveValue('creator@growfox.biz');
    expect(emailInput).toHaveAttribute('readonly');

    await user.click(screen.getByRole('button', { name: /send reset code/i }));

    await waitFor(() => {
      expect(screen.getByText(/verify code & set password/i)).toBeInTheDocument();
    });

    expect(axios.post).toHaveBeenCalledWith('/auth/forgot-password', {
      email: 'creator@growfox.biz'
    });

    await user.type(screen.getByPlaceholderText('123456'), '123456');
    await user.type(screen.getByPlaceholderText('Minimum 6 characters'), 'newpass123');
    await user.type(screen.getByPlaceholderText('Re-enter new password'), 'mismatch');

    await user.click(screen.getByRole('button', { name: /reset password/i }));
    expect(screen.getByText(/passwords do not match/i)).toBeInTheDocument();

    const confirmInput = screen.getByPlaceholderText('Re-enter new password');
    await user.clear(confirmInput);
    await user.type(confirmInput, 'newpass123');
    await user.click(screen.getByRole('button', { name: /reset password/i }));

    await waitFor(() => {
      expect(axios.post).toHaveBeenCalledWith('/auth/reset-password', {
        email: 'creator@growfox.biz',
        otp: '123456',
        newPassword: 'newpass123'
      });
      expect(onSuccess).toHaveBeenCalledWith('creator@growfox.biz', 'Password updated!');
      expect(onClose).toHaveBeenCalled();
    });
  });
});
