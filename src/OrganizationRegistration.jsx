
import { useState } from 'react';

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  legalName: '',
  organizationType: '',
  country: '',
  city: '',
  website: '',
  officialEmail: '',
  representativeName: '',
  jobTitle: '',
  workEmail: '',
  contactNumber: '',
  registrationNumber: '',
};

function OrganizationRegistration({
  onBack,
  onSubmit,
  loading = false,
  error = '',
}) {
  const [form, setForm] = useState(initialForm);
  const [document, setDocument] = useState(null);
  const [localError, setLocalError] = useState('');

  function updateField(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setLocalError('');
  }

  function handleDocumentChange(event) {
    const file = event.target.files?.[0];

    if (!file) {
      setDocument(null);
      return;
    }

    const allowedTypes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
    ];

    if (!allowedTypes.includes(file.type)) {
      setLocalError('Please upload a PDF, JPG, or PNG document.');
      event.target.value = '';
      setDocument(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setLocalError('The document must not exceed 5 MB.');
      event.target.value = '';
      setDocument(null);
      return;
    }

    setDocument(file);
    setLocalError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setLocalError('');

    if (form.password.length < 8) {
      setLocalError('Password must contain at least 8 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    if (!document) {
      setLocalError('Please upload your official registration document.');
      return;
    }

    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      password: form.password,
      organizationProfile: {
        legal_name: form.legalName.trim(),
        organization_type: form.organizationType,
        country: form.country.trim(),
        city: form.city.trim(),
        website: form.website.trim() || null,
        official_email: form.officialEmail.trim(),
        representative_name: form.representativeName.trim(),
        job_title: form.jobTitle.trim(),
        work_email: form.workEmail.trim(),
        contact_number: form.contactNumber.trim(),
        registration_number: form.registrationNumber.trim(),
      },
      document,
    });
  }

  return (
    <div className="signup-page investor-registration-page">
      <div className="signup-container investor-registration-container">

        <div className="signup-logo">
          LUMINIA<span>.</span>
        </div>

        <div className="signup-heading">
          <p>JOIN THE LUMINIA ECOSYSTEM</p>
          <h1>Organization Registration</h1>
          <p>
            Register your organization and submit its official
            information for verification.
          </p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>

          <h2 className="investor-form-section-title">
            Account Information
          </h2>

          <label>Account Representative Full Name</label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={updateField}
            placeholder="Enter your full name"
            autoComplete="name"
            required
          />

          <label>Login Email Address</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            placeholder="Enter your email"
            autoComplete="email"
            required
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            placeholder="At least 8 characters"
            minLength={8}
            autoComplete="new-password"
            required
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={updateField}
            placeholder="Confirm your password"
            autoComplete="new-password"
            required
          />

          <h2 className="investor-form-section-title">
            Organization Information
          </h2>

          <label>Legal Organization Name</label>
          <input
            name="legalName"
            value={form.legalName}
            onChange={updateField}
            placeholder="Registered legal name"
            required
          />

          <label>Organization Type</label>
          <select
            name="organizationType"
            value={form.organizationType}
            onChange={updateField}
            required
          >
            <option value="">Select organization type</option>
            <option value="Company">Company</option>
            <option value="University">University</option>
            <option value="NGO">Non-Governmental Organization (NGO)</option>
            <option value="Research Center">Research Center</option>
            <option value="Government Institution">Government Institution</option>
            <option value="Other">Other</option>
          </select>

          <label>Country</label>
          <input
            name="country"
            value={form.country}
            onChange={updateField}
            placeholder="Country of registration"
            required
          />

          <label>City</label>
          <input
            name="city"
            value={form.city}
            onChange={updateField}
            placeholder="City"
            required
          />

          <label>Official Website (Optional)</label>
          <input
            name="website"
            type="url"
            value={form.website}
            onChange={updateField}
            placeholder="https://example.com"
          />

          <label>Official Organization Email</label>
          <input
            name="officialEmail"
            type="email"
            value={form.officialEmail}
            onChange={updateField}
            placeholder="info@organization.com"
            required
          />

          <h2 className="investor-form-section-title">
            Authorized Representative
          </h2>

          <label>Representative Full Name</label>
          <input
            name="representativeName"
            value={form.representativeName}
            onChange={updateField}
            placeholder="Full name of the authorized representative"
            required
          />

          <label>Job Title / Position</label>
          <input
            name="jobTitle"
            value={form.jobTitle}
            onChange={updateField}
            placeholder="e.g. Director, CEO, Dean"
            required
          />

          <label>Work Email</label>
          <input
            name="workEmail"
            type="email"
            value={form.workEmail}
            onChange={updateField}
            placeholder="representative@organization.com"
            required
          />

          <label>Contact Number</label>
          <input
            name="contactNumber"
            type="tel"
            value={form.contactNumber}
            onChange={updateField}
            placeholder="Include country code"
            required
          />

          <h2 className="investor-form-section-title">
            Legal Registration & Verification
          </h2>

          <label>Official Registration Number</label>
          <input
            name="registrationNumber"
            value={form.registrationNumber}
            onChange={updateField}
            placeholder="Enter the official registration number"
            required
          />

          <label>Official Registration Document</label>
          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
            onChange={handleDocumentChange}
            required
          />

          <p className="investor-security-note">
            Accepted formats: PDF, JPG, PNG. Maximum size: 5 MB.
            Your document will be stored in private storage and
            submitted for review.
          </p>

          <div className="investor-security-note">
            <strong>Organization Verification</strong>
            <p>
              Creating an account does not automatically verify
              your organization. Your submitted information and
              registration document must be reviewed before
              your organization receives verified privileges.
            </p>
          </div>

          {document && (
            <p role="status">
              Selected document: {document.name}
            </p>
          )}

          {localError && (
            <p className="investor-form-error">{localError}</p>
          )}

          {error && (
            <p className="investor-form-error">{error}</p>
          )}

          <button
            type="submit"
            className="signup-submit"
            disabled={loading}
          >
            {loading
              ? 'Creating Organization Account...'
              : 'Submit Organization Registration'}
          </button>
        </form>

        <button
          type="button"
          className="signup-back"
          onClick={onBack}
          disabled={loading}
        >
          ← Back to Choose Your Role
        </button>

      </div>
    </div>
  );
}

export default OrganizationRegistration;
