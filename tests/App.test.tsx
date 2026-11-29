import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../src/App';

describe('Quiz Clarity UI Integration (S1–S9, B1–B7, FR-01..FR-08)', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('merender blok B1–B7 berurutan dengan semantic <output> dan tanpa teks Inggris Moodle (S1)', () => {
    const { container } = render(<App />);

    expect(screen.getByRole('heading', { name: 'Quiz 1 MK DPL' })).toBeInTheDocument();
    const banner = container.querySelector('output#statusBanner');
    expect(banner).toBeInTheDocument();
    expect(banner).toHaveTextContent('TERBUKA');
    expect(screen.getByText('Informasi Penting Kuis')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Mulai Mengerjakan' })).toBeEnabled();

    // B6 default tertutup
    const accTrigger = screen.getByRole('button', { name: /Instruksi & Tata Tertib Dosen/i });
    expect(accTrigger).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(accTrigger);
    expect(accTrigger).toHaveAttribute('aria-expanded', 'true');

    // B7 bantuan selalu tersedia
    expect(screen.getByRole('button', { name: /Hubungi Dosen/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Kembali ke Mata Kuliah/i })).toBeInTheDocument();

    // Tidak boleh ada frasa teknis Inggris Moodle
    expect(document.body.textContent).not.toMatch(/This quiz closed/i);
  });

  it('tidak pernah menampilkan password kuis secara terbuka pada S2 dan memvalidasi input salah/benar', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Kontrol Simulasi/i }));
    fireEvent.click(screen.getByRole('button', { name: 'S2' }));

    // Password asli 'dpl2026' tidak boleh muncul di DOM halaman detail
    expect(document.body.textContent).not.toContain('dpl2026');

    const input = screen.getByLabelText('Masukkan Password Kuis');
    const checkBtn = screen.getByRole('button', { name: 'Periksa' });
    const ctaBtn = screen.getByRole('button', { name: 'Mulai Mengerjakan' });

    expect(ctaBtn).toBeDisabled();

    // Masukkan password salah
    fireEvent.change(input, { target: { value: 'salah123' } });
    fireEvent.click(checkBtn);
    expect(
      screen.getByText(
        'Password belum sesuai. Periksa kembali huruf besar/kecil, atau tanyakan kepada dosen pengampu.'
      )
    ).toBeInTheDocument();
    expect(ctaBtn).toBeDisabled();

    // Masukkan password benar
    fireEvent.change(input, { target: { value: 'dpl2026' } });
    fireEvent.click(checkBtn);
    expect(ctaBtn).toBeEnabled();
  });

  it('menampilkan S3 Segera Ditutup + peringatan durasi dan otomatis berpindah ke S4 saat waktu habis tanpa refresh', () => {
    vi.useFakeTimers();
    const { container } = render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Kontrol Simulasi/i }));
    fireEvent.click(screen.getByRole('button', { name: '⚡ Sisa 5 dtk' }));

    const banner = container.querySelector('output#statusBanner');
    expect(banner).toHaveTextContent('SEGERA DITUTUP');
    expect(
      screen.getByText(
        /Sisa waktu lebih singkat daripada durasi pengerjaan\. Anda mungkin tidak dapat menyelesaikan kuis\./i
      )
    ).toBeInTheDocument();

    // Majukan timer 5 detik hingga batas waktu terlewati
    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(banner).toHaveTextContent('DITUTUP');
    expect(screen.getByRole('button', { name: 'Belum Dapat Dikerjakan' })).toBeDisabled();
    expect(screen.getByText(/sehingga tidak dapat dikerjakan/i)).toBeInTheDocument();
  });

  it('menampilkan S4 Ditutup, dialog Hubungi Dosen, S5 Kesempatan Habis, dan S6 Belum Dibuka', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Kontrol Simulasi/i }));

    // S4: Ditutup
    fireEvent.click(screen.getByRole('button', { name: 'S4' }));
    expect(
      screen.getByText(
        'Kuis ini sudah ditutup sejak Kamis, 18 Juni 2026 pukul 15.30 WIB, sehingga tidak dapat dikerjakan. Bila Anda memiliki izin susulan, hubungi dosen pengampu.'
      )
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Hubungi Dosen/i }));
    expect(screen.getByRole('heading', { name: 'Hubungi Dosen Pengampu' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Tutup' }));

    // S5: Kesempatan Habis
    fireEvent.click(screen.getByRole('button', { name: 'S5' }));
    expect(
      screen.getByText('Anda telah menggunakan seluruh kesempatan pengerjaan kuis ini (1 dari 1).')
    ).toBeInTheDocument();

    // S6: Belum Dibuka
    fireEvent.click(screen.getByRole('button', { name: 'S6' }));
    expect(
      screen.getByText(/Kuis ini akan dibuka pada .* WIB\./i)
    ).toBeInTheDocument();
  });

  it('menangani S8 Offline dengan skeleton loading dan pulih ke S1 saat Coba Muat Ulang ditekan', () => {
    vi.useFakeTimers();
    const { container } = render(<App />);

    fireEvent.click(screen.getByRole('button', { name: /Kontrol Simulasi/i }));
    fireEvent.click(screen.getByRole('button', { name: 'S8' }));

    const banner = container.querySelector('output#statusBanner');
    expect(banner).toHaveTextContent('STATUS BELUM DIMUAT');

    fireEvent.click(screen.getByRole('button', { name: 'Coba Muat Ulang' }));
    expect(screen.getByLabelText('Memuat informasi kuis')).toBeInTheDocument();

    act(() => {
      vi.advanceTimersByTime(350);
    });

    expect(container.querySelector('output#statusBanner')).toHaveTextContent('TERBUKA');
  });

  it('alur penuh S9 Modal Konfirmasi -> Simulasi Pengerjaan -> S5 Kesempatan Habis dan Batal menjaga kesempatan', () => {
    render(<App />);

    // Buka S9 dan Batal
    fireEvent.click(screen.getByRole('button', { name: 'Mulai Mengerjakan' }));
    expect(
      screen.getByText(/Waktu pengerjaan 12 menit dan hanya tersedia 1 kesempatan/i)
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Batal' }));
    expect(screen.getByText('1 dari 1')).toBeInTheDocument();

    // Buka S9 dan Ya, Mulai -> Simulasi -> Selesai -> S5
    fireEvent.click(screen.getByRole('button', { name: 'Mulai Mengerjakan' }));
    fireEvent.click(screen.getByRole('button', { name: 'Ya, Mulai' }));
    expect(screen.getByText('SIMULASI SESI PENGERJAAN')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Simpan & Selesaikan Kuis/i }));
    expect(
      screen.getByText('Anda telah menggunakan seluruh kesempatan pengerjaan kuis ini (1 dari 1).')
    ).toBeInTheDocument();
  });

  it('menampilkan Dashboard S7 dengan single source of truth badge dan Riwayat Akses FR-08', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Dashboard' }));
    expect(screen.getByRole('heading', { name: 'Dashboard Mahasiswa' })).toBeInTheDocument();
    expect(screen.getAllByText(/Status per 13\.15 WIB/).length).toBeGreaterThan(0);

    // Buka Drawer dan Riwayat Akses FR-08
    fireEvent.click(screen.getByRole('button', { name: /Buka menu daftar mata kuliah/i }));
    fireEvent.click(screen.getByRole('button', { name: /Riwayat Akses Kuis/i }));
    expect(screen.getByRole('heading', { name: /Riwayat Akses Resmi Kuis/i })).toBeInTheDocument();
  });
});
