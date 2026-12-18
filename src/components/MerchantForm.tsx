
import { useState } from 'react';
import type {
  ChangeEvent,
  FormEvent,
} from 'react';

import type {
  Merchant,
  MerchantFormValues,
} from '../types/merchant';

import MerchantCard from './MerchantCard';

interface MerchantFormProps {
  onSubmitMerchant: (merchant: Omit<Merchant, 'id'>) => void;
}

const initialFormValues: MerchantFormValues = {
  name: '',
  city: '',
  tier: 'reguler',
  min_order: '',
  promo_text: '',
  agree: false,
};

function MerchantForm({
  onSubmitMerchant,
}: MerchantFormProps) {
  const [formValues, setFormValues] =
    useState<MerchantFormValues>(initialFormValues);

  const [errors, setErrors] = useState<
    Partial<Record<keyof MerchantFormValues, string>>
  >({});

  // Satu handler untuk seluruh input.
  function handleChange(
    event: ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement |
      HTMLSelectElement
    >
  ) {
    const { name, value, type } = event.target;

    const newValue =
      type === 'checkbox'
        ? (event.target as HTMLInputElement).checked
        : value;

    setFormValues((prev) => ({
      ...prev,
      [name]: newValue,
    }));

    // Hapus error pada field yang sedang diperbaiki.
    setErrors((prev) => ({
      ...prev,
      [name]: '',
    }));
  }

  // Validasi form.
  function validateForm() {
    const newErrors: Partial<
      Record<keyof MerchantFormValues, string>
    > = {};

    if (!formValues.name.trim()) {
      newErrors.name = 'Nama toko wajib diisi.';
    }

    if (!formValues.city.trim()) {
      newErrors.city = 'Kota wajib diisi.';
    }

    const minOrder = Number(formValues.min_order);

    if (
      formValues.min_order.trim() === '' ||
      !Number.isFinite(minOrder) ||
      minOrder < 0
    ) {
      newErrors.min_order =
        'Minimal order harus berupa angka >= 0.';
    }

    if (!formValues.agree) {
      newErrors.agree =
        'Kamu harus menyetujui syarat kemitraan.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  // Submit form.
  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    const merchant: Omit<Merchant, 'id'> = {
      name: formValues.name.trim(),
      city: formValues.city.trim(),
      tier: formValues.tier,
      min_order: Number(formValues.min_order),
      rating: 0,
      is_open: true,
      ...(formValues.promo_text.trim() && {
        promo_text: formValues.promo_text.trim(),
      }),
    };

    onSubmitMerchant(merchant);

    // Reset form setelah berhasil.
    setFormValues(initialFormValues);
    setErrors({});
  }

  // Data sementara untuk live preview.
  const previewMerchant: Merchant = {
    id: 0,
    name: formValues.name.trim() || '(belum diisi)',
    city: formValues.city.trim(),
    tier: formValues.tier,
    min_order:
      formValues.min_order.trim() !== '' &&
      Number.isFinite(Number(formValues.min_order)) &&
      Number(formValues.min_order) >= 0
        ? Number(formValues.min_order)
        : 0,
    rating: 0,
    is_open: true,
    ...(formValues.promo_text.trim() && {
      promo_text: formValues.promo_text.trim(),
    }),
  };

  return (
    <section className="merchant-form-section">
      <div className="form-heading">
        <h2>Daftarkan Mitra Baru</h2>
        <p>
          Isi formulir berikut untuk mendaftarkan
          toko sebagai mitra UMKM.
        </p>
      </div>

      <div className="merchant-form-layout">
        <form
          className="merchant-form"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="form-group">
            <label htmlFor="name">Nama Toko</label>
            <input
              id="name"
              name="name"
              type="text"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Contoh: Toko Berkah"
              className={errors.name ? 'input-invalid' : ''}
            />
            {errors.name && (
              <small className="form-error">
                {errors.name}
              </small>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="city">Kota</label>
            <input
              id="city"
              name="city"
              type="text"
              value={formValues.city}
              onChange={handleChange}
              placeholder="Contoh: Yogyakarta"
              className={errors.city ? 'input-invalid' : ''}
            />
            {errors.city && (
              <small className="form-error">
                {errors.city}
              </small>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="tier">Kategori Mitra</label>
              <select
                id="tier"
                name="tier"
                value={formValues.tier}
                onChange={handleChange}
              >
                <option value="reguler">Reguler</option>
                <option value="unggulan">Unggulan</option>
                <option value="verified">Verified</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="min_order">
                Minimal Order (Rp)
              </label>
              <input
                id="min_order"
                name="min_order"
                type="number"
                min="0"
                value={formValues.min_order}
                onChange={handleChange}
                placeholder="Contoh: 25000"
                className={
                  errors.min_order ? 'input-invalid' : ''
                }
              />
              {errors.min_order && (
                <small className="form-error">
                  {errors.min_order}
                </small>
              )}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="promo_text">
              Informasi Promo (Opsional)
            </label>
            <textarea
              id="promo_text"
              name="promo_text"
              value={formValues.promo_text}
              onChange={handleChange}
              placeholder="Contoh: Diskon 10% untuk pelanggan baru"
              rows={3}
            />
          </div>

          <div className="form-group">
            <div className="checkbox-group">
              <input
                id="agree"
                name="agree"
                type="checkbox"
                checked={formValues.agree}
                onChange={handleChange}
                className={
                  errors.agree ? 'input-invalid' : ''
                }
              />

              <label htmlFor="agree">
                Saya menyetujui syarat kemitraan
              </label>
            </div>

            {errors.agree && (
              <small className="form-error">
                {errors.agree}
              </small>
            )}
          </div>

          <button type="submit" className="submit-button">
            Daftarkan Mitra
          </button>
        </form>

        <aside className="merchant-preview">
          <div className="preview-header">
            <h3>Live Preview</h3>
            <span className="preview-tag">Pratinjau</span>
          </div>
          <p>
            Pratinjau kartu mitra akan berubah
            mengikuti data yang kamu masukkan.
          </p>

          <MerchantCard merchant={previewMerchant} />
        </aside>
      </div>
    </section>
  );
}

export default MerchantForm;
