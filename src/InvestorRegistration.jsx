
import { useState } from 'react';

const initialForm = {
  fullName: '',
  email: '',
  password: '',
  confirmPassword: '',
  investorType: '',
  currentPosition: '',
  professionalBackground: '',
  currentOrganization: '',
  yearsOfExperience: '',
  companyLegalName: '',
  companyType: '',
  institutionLegalName: '',
  institutionType: '',
  representativeFullName: '',
  representativePosition: '',
  officialEmail: '',
  website: '',
  linkedinUrl: '',
  countryOfRegistration: '',
  registrationNumber: '',
  previousInvestmentExperience: '',
  investmentInterests: '',
  preferredTechnologies: '',
  preferredStages: '',
  geographicFocus: '',
  investmentApproaches: '',
  currency: 'USD',
  minInvestment: '',
  maxInvestment: '',
  areasOfExpertise: '',
};

function toArray(value) {
  return value
    .split(',')
    .map(item => item.trim())
    .filter(Boolean);
}

function InvestorRegistration({
  onBack,
  onSubmit,
  loading = false,
  error = '',
}) {
  const [form, setForm] = useState(initialForm);
  const [localError, setLocalError] = useState('');

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm(previous => ({
      ...previous,
      [name]: value,
    }));

    setLocalError('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLocalError('');

    if (!form.investorType) {
      setLocalError('Please select your investor type.');
      return;
    }

    if (form.password.length < 8) {
      setLocalError('Password must contain at least 8 characters.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      setLocalError('Passwords do not match.');
      return;
    }

    if (
      form.minInvestment &&
      form.maxInvestment &&
      Number(form.minInvestment) > Number(form.maxInvestment)
    ) {
      setLocalError('Minimum investment cannot exceed maximum investment.');
      return;
    }

    const commonProfile = {
      investor_type: form.investorType,
      previous_investment_experience:
        form.previousInvestmentExperience.trim() || null,
    };

    let investorProfile = { ...commonProfile };

    if (form.investorType === 'individual') {
      investorProfile = {
        ...investorProfile,
        current_position: form.currentPosition.trim() || null,
        professional_background:
          form.professionalBackground.trim() || null,
        current_organization:
          form.currentOrganization.trim() || null,
        years_of_experience: form.yearsOfExperience
          ? Number(form.yearsOfExperience)
          : null,
        linkedin_url: form.linkedinUrl.trim() || null,
      };
    }

    if (form.investorType === 'company') {
      investorProfile = {
        ...investorProfile,
        company_legal_name: form.companyLegalName.trim(),
        company_type: form.companyType.trim() || null,
        representative_full_name:
          form.representativeFullName.trim(),
        representative_position:
          form.representativePosition.trim() || null,
        official_email: form.officialEmail.trim(),
        company_website: form.website.trim() || null,
        linkedin_url: form.linkedinUrl.trim() || null,
        country_of_registration:
          form.countryOfRegistration.trim(),
        registration_number:
          form.registrationNumber.trim() || null,
      };
    }

    if (form.investorType === 'institution') {
      investorProfile = {
        ...investorProfile,
        institution_legal_name:
          form.institutionLegalName.trim(),
        institution_type: form.institutionType.trim() || null,
        representative_full_name:
          form.representativeFullName.trim(),
        representative_position:
          form.representativePosition.trim() || null,
        official_email: form.officialEmail.trim(),
        company_website: form.website.trim() || null,
        country_of_registration:
          form.countryOfRegistration.trim(),
        registration_number:
          form.registrationNumber.trim() || null,
      };
    }

    const preferences = {
      investment_interests: toArray(form.investmentInterests),
      preferred_technologies: toArray(form.preferredTechnologies),
      preferred_stages: toArray(form.preferredStages),
      geographic_focus: toArray(form.geographicFocus),
      investment_approaches: toArray(form.investmentApproaches),
      areas_of_expertise: toArray(form.areasOfExpertise),
      currency: form.currency,
      min_investment: form.minInvestment
        ? Number(form.minInvestment)
        : null,
      max_investment: form.maxInvestment
        ? Number(form.maxInvestment)
        : null,
    };

    onSubmit({
      fullName: form.fullName.trim(),
      email: form.email.trim(),
      password: form.password,
      investorType: form.investorType,
      investorProfile,
      preferences,
    });
  };

  return (
    <div className="signup-page investor-registration-page">
      <div className="signup-container investor-registration-container">

        <div className="signup-logo">
          LUMINIA<span>.</span>
        </div>

        <div className="signup-heading">
          <h1>Investor Registration</h1>
          <p>
            Create your investor account and connect with
            women-led renewable energy innovations.
          </p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>

          <h2 className="investor-form-section-title">
            Account Information
          </h2>

          <label>Full Name</label>
          <input
            name="fullName"
            value={form.fullName}
            onChange={updateField}
            placeholder="Enter your full name"
            required
            autoComplete="name"
          />

          <label>Email Address</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            placeholder="name@example.com"
            required
            autoComplete="email"
          />

          <label>Password</label>
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            placeholder="At least 8 characters"
            minLength={8}
            required
            autoComplete="new-password"
          />

          <label>Confirm Password</label>
          <input
            name="confirmPassword"
            type="password"
            value={form.confirmPassword}
            onChange={updateField}
            placeholder="Enter your password again"
            required
            autoComplete="new-password"
          />

          <h2 className="investor-form-section-title">
            Investor Type
          </h2>

          <label>Select your investor category</label>
          <select
            name="investorType"
            value={form.investorType}
            onChange={updateField}
            required
          >
            <option value="">Choose investor type</option>
            <option value="individual">Individual Investor</option>
            <option value="company">Company</option>
            <option value="institution">Institution</option>
          </select>

          {form.investorType && (
            <div className="account-role-description">
              <strong>
                {form.investorType === 'individual'
                  ? 'Individual Investor'
                  : form.investorType === 'company'
                  ? 'Company Investor'
                  : 'Institutional Investor'}
              </strong>

              <p>
                {form.investorType === 'individual'
                  ? 'Register using your personal professional information.'
                  : form.investorType === 'company'
                  ? 'Register your company and its authorized representative.'
                  : 'Register your institution and its authorized representative.'}
              </p>
            </div>
          )}

          {form.investorType === 'individual' && (
            <>
              <h2 className="investor-form-section-title">
                Professional Background
              </h2>

              <label>Current Position</label>
              <input
                name="currentPosition"
                value={form.currentPosition}
                onChange={updateField}
                placeholder="e.g. Investment Manager"
              />

              <label>Professional Background</label>
              <textarea
                name="professionalBackground"
                value={form.professionalBackground}
                onChange={updateField}
                placeholder="Describe your professional background"
                rows={4}
              />

              <label>Current Organization (Optional)</label>
              <input
                name="currentOrganization"
                value={form.currentOrganization}
                onChange={updateField}
                placeholder="Organization name"
              />

              <label>Years of Experience</label>
              <input
                name="yearsOfExperience"
                type="number"
                min="0"
                value={form.yearsOfExperience}
                onChange={updateField}
                placeholder="e.g. 5"
              />

              <label>LinkedIn Profile (Optional)</label>
              <input
                name="linkedinUrl"
                type="url"
                value={form.linkedinUrl}
                onChange={updateField}
                placeholder="https://linkedin.com/in/..."
              />
            </>
          )}

          {(form.investorType === 'company' ||
            form.investorType === 'institution') && (
            <>
              <h2 className="investor-form-section-title">
                {form.investorType === 'company'
                  ? 'Company Information'
                  : 'Institution Information'}
              </h2>

              <label>
                {form.investorType === 'company'
                  ? 'Legal Company Name'
                  : 'Legal Institution Name'}
              </label>

              <input
                name={
                  form.investorType === 'company'
                    ? 'companyLegalName'
                    : 'institutionLegalName'
                }
                value={
                  form.investorType === 'company'
                    ? form.companyLegalName
                    : form.institutionLegalName
                }
                onChange={updateField}
                placeholder="Enter the registered legal name"
                required
              />

              <label>
                {form.investorType === 'company'
                  ? 'Company Type'
                  : 'Institution Type'}
              </label>

              <input
                name={
                  form.investorType === 'company'
                    ? 'companyType'
                    : 'institutionType'
                }
                value={
                  form.investorType === 'company'
                    ? form.companyType
                    : form.institutionType
                }
                onChange={updateField}
                placeholder="e.g. Private Company / University"
              />

              <label>Authorized Representative Name</label>
              <input
                name="representativeFullName"
                value={form.representativeFullName}
                onChange={updateField}
                placeholder="Representative full name"
                required
              />

              <label>Representative Position</label>
              <input
                name="representativePosition"
                value={form.representativePosition}
                onChange={updateField}
                placeholder="e.g. Managing Director"
              />

              <label>Official Business Email</label>
              <input
                name="officialEmail"
                type="email"
                value={form.officialEmail}
                onChange={updateField}
                placeholder="official@organization.com"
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

              <label>Country of Registration</label>
              <input
                name="countryOfRegistration"
                value={form.countryOfRegistration}
                onChange={updateField}
                placeholder="Enter country"
                required
              />

              <label>Registration Number (Optional)</label>
              <input
                name="registrationNumber"
                value={form.registrationNumber}
                onChange={updateField}
                placeholder="Official registration number"
              />

              {form.investorType === 'company' && (
                <>
                  <label>LinkedIn Company Page (Optional)</label>
                  <input
                    name="linkedinUrl"
                    type="url"
                    value={form.linkedinUrl}
                    onChange={updateField}
                    placeholder="https://linkedin.com/company/..."
                  />
                </>
              )}
            </>
          )}

          {form.investorType && (
            <>
              <h2 className="investor-form-section-title">
                Investment Preferences
              </h2>

              <p className="investor-form-help">
                Separate multiple answers with commas.
                These preferences help us discover relevant innovations.
              </p>

              <label>Investment Interests</label>
              <input
                name="investmentInterests"
                value={form.investmentInterests}
                onChange={updateField}
                placeholder="e.g. Clean energy, Climate technology"
              />

              <label>Preferred Technologies</label>
              <input
                name="preferredTechnologies"
                value={form.preferredTechnologies}
                onChange={updateField}
                placeholder="e.g. Solar, Wind, Green Hydrogen"
              />

              <label>Preferred Innovation Stages</label>
              <input
                name="preferredStages"
                value={form.preferredStages}
                onChange={updateField}
                placeholder="e.g. Idea, Prototype, Pilot"
              />

              <label>Geographic Focus</label>
              <input
                name="geographicFocus"
                value={form.geographicFocus}
                onChange={updateField}
                placeholder="e.g. Egypt, Middle East, Global"
              />

              <label>Investment Approaches</label>
              <input
                name="investmentApproaches"
                value={form.investmentApproaches}
                onChange={updateField}
                placeholder="e.g. Direct investment, Partnerships"
              />

              <label>Areas of Expertise</label>
              <input
                name="areasOfExpertise"
                value={form.areasOfExpertise}
                onChange={updateField}
                placeholder="e.g. Engineering, Finance, Marketing"
              />

              <label>Previous Investment Experience (Optional)</label>
              <textarea
                name="previousInvestmentExperience"
                value={form.previousInvestmentExperience}
                onChange={updateField}
                placeholder="Briefly describe your previous experience"
                rows={3}
              />

              <h2 className="investor-form-section-title">
                Investment Range (Optional)
              </h2>

              <label>Currency</label>
              <select
                name="currency"
                value={form.currency}
                onChange={updateField}
              >
                <option value="USD">USD - US Dollar</option>
                <option value="EUR">EUR - Euro</option>
                <option value="EGP">EGP - Egyptian Pound</option>
                <option value="GBP">GBP - British Pound</option>
              </select>

              <div className="investor-range-grid">
                <div>
                  <label>Minimum Investment</label>
                  <input
                    name="minInvestment"
                    type="number"
                    min="0"
                    value={form.minInvestment}
                    onChange={updateField}
                    placeholder="Minimum"
                  />
                </div>

                <div>
                  <label>Maximum Investment</label>
                  <input
                    name="maxInvestment"
                    type="number"
                    min="0"
                    value={form.maxInvestment}
                    onChange={updateField}
                    placeholder="Maximum"
                  />
                </div>
              </div>

              <div className="investor-security-note">
                <strong>Registration and Verification</strong>
                <p>
                  Creating an account does not automatically verify
                  your investor identity. Your account will follow
                  LUMINIA's email confirmation and review process.
                  Verification documents will be handled separately
                  through the secure verification process.
                </p>
              </div>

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
                {loading ? 'Creating Account...' : 'Create Investor Account'}
              </button>
            </>
          )}
        </form>

        <button
          type="button"
          className="signup-back"
          onClick={onBack}
          disabled={loading}
        >
          ← Back
        </button>

      </div>
    </div>
  );
}

export default InvestorRegistration;
