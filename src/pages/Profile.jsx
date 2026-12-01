import React, { useEffect, useState } from 'react';
import { PageIntro, Field } from '../components/Shared';

function ProfilePage({
  farmer,
  setFarmer,
  notify,
  setLanguage
}) {
  const [form, setForm] = useState(farmer);

  useEffect(() => {
    setForm(farmer);
  }, [farmer]);

  const update = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const saveProfile = (e) => {
    e.preventDefault();
    setFarmer(form);
    setLanguage?.(form.language);
    notify('Farm profile updated.');
  };

  const clearData = () => {
    if (
      confirm(
        'Clear KrishiConnect demo data stored in this browser?'
      )
    ) {
      Object.keys(localStorage)
        .filter(k => k.startsWith('kc2_'))
        .forEach(k => localStorage.removeItem(k));

      location.reload();
    }
  };

  return (
    <>
      <PageIntro
        kicker="YOUR FARM CONTEXT"
        title="Farmer and farm profile"
        desc="These details stay in this browser and help pre-fill local planning tools."
      />

      <div className="d-flex flex-column gap-4">

        {/* PROFILE FORM */}

        <form
          className="panel-card profile-form"
          onSubmit={saveProfile}
        >
          <div className="profile-head">

            <div className="avatar large">
              {(form.name || 'F')
                .slice(0, 1)
                .toUpperCase()}
            </div>

            <div>
              <h3>{form.name || 'Farmer'}</h3>

              <p className="muted">
                Local demo profile · Not a verified account
              </p>
            </div>

          </div>

          <div className="form-grid">

            <Field label="Farmer name">
              <input
                name="name"
                value={form.name}
                onChange={update}
              />
            </Field>

            <Field label="Mobile number">
              <input
                name="mobile"
                value={form.mobile}
                onChange={update}
                placeholder="Optional"
              />
            </Field>

            <Field label="State">
              <input
                name="state"
                value={form.state}
                onChange={update}
              />
            </Field>

            <Field label="District">
              <input
                name="district"
                value={form.district}
                onChange={update}
              />
            </Field>

            <Field label="Village / town">
              <input
                name="village"
                value={form.village}
                onChange={update}
              />
            </Field>

            <Field label="Land size (acres)">
              <input
                type="number"
                min="0"
                step="0.01"
                name="land"
                value={form.land}
                onChange={update}
              />
            </Field>

            <Field label="Water availability">
              <select
                name="water"
                value={form.water}
                onChange={update}
              >
                <option value="">Choose</option>
                <option value="Good">Good</option>
                <option value="Moderate">Moderate</option>
                <option value="Limited">Limited</option>
                <option value="Rainfed">Rainfed</option>
              </select>
            </Field>

            <Field label="Preferred voice language">
              <select
                name="language"
                value={form.language}
                onChange={update}
              >
                <option value="en">English</option>

                <option value="kn">
                  Kannada (voice support depends on browser)
                </option>

                <option value="hi">Hindi</option>
              </select>
            </Field>

          </div>

          <div className="form-actions mt-4">
            <button
              type="submit"
              className="btn-primary"
            >
              Save farm profile →
            </button>
          </div>

        </form>


        {/* PRIVACY NOTE */}

        <div
          className="notice-card warning"
          style={{
            position: 'relative',
            margin: 0,
            width: '100%',
            boxSizing: 'border-box',
            padding: '20px',
            lineHeight: '1.7',
            overflowWrap: 'anywhere'
          }}
        >
          <b>Privacy and authentication:</b>

          <p className="mt-2 mb-0">
            This is a frontend-only demo profile,
            not secure registration or login.
            It stores profile and farm data in
            this browser's LocalStorage.
            Do not enter passwords, bank details
            or sensitive personal information.
          </p>
        </div>


        {/* CLEAR LOCAL DATA */}

        <div className="pb-3">
          <button
            type="button"
            className="btn-outline"
            onClick={clearData}
          >
            Clear local demo data
          </button>
        </div>

      </div>
    </>
  );
}

export default ProfilePage;