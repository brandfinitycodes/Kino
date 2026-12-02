import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import BrandProfile from '../pages/BrandProfile';
import axios from '../utils/axios';

vi.mock('../utils/axios', () => ({
  default: {
    get: vi.fn()
  }
}));

vi.mock('../context/AuthContext', () => ({
  useAuth: () => ({ user: null })
}));

vi.mock('../components/CreatorBottomNav', () => ({
  default: () => null
}));

vi.mock('../components/BrandBottomNav', () => ({
  default: () => null
}));

const renderBrandProfile = () =>
  render(
    <MemoryRouter initialEntries={['/brands/b1']}>
      <Routes>
        <Route path="/brands/:id" element={<BrandProfile />} />
      </Routes>
    </MemoryRouter>
  );

describe('BrandProfile page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    window.innerWidth = 1280;
  });

  it('shows Community Brand for unverified brands, formats headings/bullets, and hides coins', async () => {
    axios.get
      .mockResolvedValueOnce({
        data: {
          _id: 'b1',
          businessName: 'Nova Labs',
          isVerified: false,
          userId: { _id: 'u1', isVerified: false, kycStatus: 'NOT_STARTED' },
          description: 'About Us:\n- Fast payouts\n- Quality products',
          campaignsCount: 1
        }
      })
      .mockResolvedValueOnce({
        data: [
          {
            _id: 'c1',
            brandId: 'b1',
            title: 'Summer Launch',
            niche: 'Tech',
            budget: 15000,
            applicants: []
          }
        ]
      });

    renderBrandProfile();

    await waitFor(() => {
      expect(screen.getByText('Nova Labs')).toBeInTheDocument();
    });

    expect(screen.getByText(/community brand/i)).toBeInTheDocument();
    expect(screen.queryByText(/verified partner/i)).not.toBeInTheDocument();
    expect(screen.getByText('About Us')).toBeInTheDocument();
    expect(screen.getByText('Fast payouts')).toBeInTheDocument();
    expect(screen.queryByText(/🪙/)).not.toBeInTheDocument();
    expect(screen.queryByText(/15,000/)).not.toBeInTheDocument();
  });

  it('shows Verified Partner when backend verification is true', async () => {
    axios.get
      .mockResolvedValueOnce({
        data: {
          _id: 'b1',
          businessName: 'Verified Brand',
          isVerified: false,
          userId: { _id: 'u1', isVerified: true, kycStatus: 'APPROVED' },
          description: 'Trusted partner.'
        }
      })
      .mockResolvedValueOnce({ data: [] });

    renderBrandProfile();

    await waitFor(() => {
      expect(screen.getByText('Verified Brand')).toBeInTheDocument();
    });

    expect(screen.getByText(/verified partner/i)).toBeInTheDocument();
  });
});
