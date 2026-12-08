
import { useEffect, useState } from 'react';
import { supabase } from './supabaseClient';

function ProfessionalProfile({
  userId,
  userRole,
  userName,
  onBack,
  viewedUserId,
}) {
  const profileUserId = viewedUserId || userId;
  const isOwnProfile = profileUserId === userId;

  const [profile, setProfile] = useState({
    full_name: '',
    account_type: '',
    avatar_url: '',
    cover_url: '',
    headline: '',
    bio: '',
    location: '',
    website: '',
    skills: '',
    interests: '',
    support_areas: '',
    profile_visibility: 'public',
  });

  const [experience, setExperience] = useState([]);
  const [education, setEducation] = useState([]);
  const [portfolio, setPortfolio] = useState([]);
  const [ideas, setIdeas] = useState([]);
  const [savedIdeas, setSavedIdeas] = useState([]);
  const [contactedIdeas, setContactedIdeas] = useState([]);
  const [supportRecords, setSupportRecords] = useState([]);
  const [availableIdeas, setAvailableIdeas] = useState([]);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');

  const [experienceForm, setExperienceForm] = useState({
    position: '',
    organization: '',
    description: '',
    start_date: '',
    end_date: '',
  });

  const [educationForm, setEducationForm] = useState({
    institution: '',
    degree: '',
    field_of_study: '',
    start_year: '',
    end_year: '',
    description: '',
  });

  const [portfolioForm, setPortfolioForm] = useState({
    title: '',
    description: '',
    item_type: 'Project',
    link: '',
  });

  const profileRole = profile.account_type || userRole;

  async function loadAllProfileData() {
    if (!profileUserId) return;

    setLoading(true);
    setMessage('');

    // Clear old profile data when switching between profiles.
    setExperience([]);
    setEducation([]);
    setPortfolio([]);
    setIdeas([]);
    setSavedIdeas([]);
    setContactedIdeas([]);
    setSupportRecords([]);
    setAvailableIdeas([]);

    try {
      const profileQuery = isOwnProfile
        ? supabase
            .from('profiles')
            .select('*')
            .eq('id', profileUserId)
            .maybeSingle()
        : supabase
            .from('public_profiles')
            .select('*')
            .eq('id', profileUserId)
            .maybeSingle();

      const { data: profileData, error: profileError } =
        await profileQuery;

      if (profileError) throw profileError;

      if (!profileData) {
        throw new Error(
          'This profile is unavailable or private.'
        );
      }

      setProfile({
        full_name: profileData.full_name || '',
        account_type: profileData.account_type || '',
        avatar_url: profileData.avatar_url || '',
        cover_url: profileData.cover_url || '',
        headline: profileData.headline || '',
        bio: profileData.bio || '',
        location: profileData.location || '',
        website: profileData.website || '',
        skills: (profileData.skills || []).join(', '),
        interests: (profileData.interests || []).join(', '),
        support_areas: (profileData.support_areas || []).join(', '),
        profile_visibility:
          profileData.profile_visibility || 'public',
      });

      // Load public profile sections for the profile owner.
      // RLS controls whether visitors are allowed to read them.
      const [
        experienceResult,
        educationResult,
        portfolioResult,
      ] = await Promise.all([
        supabase
          .from('profile_experience')
          .select('*')
          .eq('user_id', profileUserId)
          .order('created_at', { ascending: false }),

        supabase
          .from('profile_education')
          .select('*')
          .eq('user_id', profileUserId)
          .order('created_at', { ascending: false }),

        supabase
          .from('portfolio_items')
          .select('*')
          .eq('user_id', profileUserId)
          .order('created_at', { ascending: false }),
      ]);

      if (experienceResult.error) throw experienceResult.error;
      if (educationResult.error) throw educationResult.error;
      if (portfolioResult.error) throw portfolioResult.error;

      setExperience(experienceResult.data || []);
      setEducation(educationResult.data || []);
      setPortfolio(portfolioResult.data || []);

      // INNOVATOR PROFILE
      if (profileData.account_type === 'Innovator') {
        if (isOwnProfile) {
          // Owner can see all their own ideas.
          const { data, error } = await supabase
            .from('ideas')
            .select(
              'id, title, field, public_summary, development_stage, is_shared, created_at'
            )
            .eq('owner_id', profileUserId)
            .order('created_at', { ascending: false });

          if (error) throw error;

          setIdeas(data || []);
        } else {
          // Visitors can only see ideas from the public view.
          const { data, error } = await supabase
            .from('public_profile_ideas')
            .select(
              'id, owner_id, title, field, public_summary, development_stage, created_at'
            )
            .eq('owner_id', profileUserId)
            .order('created_at', { ascending: false });

          if (error) throw error;

          setIdeas(
            (data || []).map((idea) => ({
              ...idea,
              is_shared: true,
            }))
          );
        }
      }

      // INVESTOR PROFILE
      // Private investor activity is loaded only for the owner.
      if (
        profileData.account_type === 'Investor' &&
        isOwnProfile
      ) {
        const [
          savedResult,
          requestsResult,
          supportResult,
          sharedResult,
        ] = await Promise.all([
          supabase
            .from('saved_ideas')
            .select('id, idea_id, created_at')
            .eq('investor_id', profileUserId)
            .order('created_at', { ascending: false }),

          supabase
            .from('contact_requests')
            .select('id, idea_id, status, created_at')
            .eq('investor_id', profileUserId)
            .order('created_at', { ascending: false }),

          supabase
            .from('idea_support')
            .select(
              'id, idea_id, support_type, status, description, created_at'
            )
            .eq('investor_id', profileUserId)
            .order('created_at', { ascending: false }),

          supabase
            .from('shared_ideas')
            .select(
              'id, title, field, public_summary, development_stage'
            )
            .order('created_at', { ascending: false }),
        ]);

        if (savedResult.error) throw savedResult.error;
        if (requestsResult.error) throw requestsResult.error;
        if (supportResult.error) throw supportResult.error;
        if (sharedResult.error) throw sharedResult.error;

        const shared = sharedResult.data || [];

        setAvailableIdeas(shared);

        setSavedIdeas(
          (savedResult.data || [])
            .map((saved) => ({
              ...saved,
              idea: shared.find(
                (idea) => idea.id === saved.idea_id
              ),
            }))
            .filter((item) => item.idea)
        );

        setContactedIdeas(
          (requestsResult.data || []).map((request) => ({
            ...request,
            idea: shared.find(
              (idea) => idea.id === request.idea_id
            ),
          }))
        );

        setSupportRecords(
          (supportResult.data || []).map((record) => ({
            ...record,
            idea: shared.find(
              (idea) => idea.id === record.idea_id
            ),
          }))
        );
      }
    } catch (error) {
      console.error('Profile loading error:', error);
      setMessage(
        error.message || 'Could not load profile information.'
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAllProfileData();
  }, [profileUserId, userId, userRole]);

  function updateField(field, value) {
    setProfile((previous) => ({
      ...previous,
      [field]: value,
    }));
  }

  function splitList(value) {
    return value
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }

  async function saveProfessionalProfile(event) {
    event.preventDefault();

    if (!isOwnProfile) return;

    setSaving(true);
    setMessage('');

    try {
      const updates = {
        full_name: profile.full_name.trim(),
        headline: profile.headline.trim(),
        bio: profile.bio.trim(),
        location: profile.location.trim(),
        website: profile.website.trim(),
        skills: splitList(profile.skills),
        interests: splitList(profile.interests),
        support_areas: splitList(profile.support_areas),
        profile_visibility: profile.profile_visibility,
      };

      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select('id')
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: userId,
            account_type: userRole,
            avatar_url: profile.avatar_url,
            cover_url: profile.cover_url,
            ...updates,
          });

        if (insertError) throw insertError;
      }

      const { error: authError } =
        await supabase.auth.updateUser({
          data: { full_name: updates.full_name },
        });

      if (authError) throw authError;

      setMessage('Your professional profile has been saved.');
    } catch (error) {
      console.error('Profile save error:', error);
      setMessage(error.message || 'Could not save profile.');
    } finally {
      setSaving(false);
    }
  }

  async function uploadProfileImage(event, imageType) {
    if (!isOwnProfile) return;

    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Please select an image file.');
      return;
    }

    if (file.size > 4 * 1024 * 1024) {
      setMessage('Image size must be 4 MB or less.');
      return;
    }

    setUploading(true);
    setMessage('');

    try {
      const extension =
        file.name.split('.').pop()?.toLowerCase() || 'jpg';

      const path =
        `${userId}/${imageType}-${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from('profile-avatars')
        .upload(path, file, {
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('profile-avatars')
        .getPublicUrl(path);

      const url = data.publicUrl;

      const column =
        imageType === 'avatar' ? 'avatar_url' : 'cover_url';

      const { error: updateError } = await supabase
        .from('profiles')
        .update({ [column]: url })
        .eq('id', userId);

      if (updateError) throw updateError;

      setProfile((previous) => ({
        ...previous,
        [column]: url,
      }));

      setMessage(
        imageType === 'avatar'
          ? 'Profile photo updated.'
          : 'Cover photo updated.'
      );
    } catch (error) {
      console.error('Image upload error:', error);
      setMessage(error.message || 'Could not upload image.');
    } finally {
      setUploading(false);
    }
  }

  async function addExperience(event) {
    event.preventDefault();

    if (!isOwnProfile) return;

    const { data, error } = await supabase
      .from('profile_experience')
      .insert({
        user_id: userId,
        ...experienceForm,
        start_date: experienceForm.start_date || null,
        end_date: experienceForm.end_date || null,
      })
      .select()
      .single();

    if (error) {
      setMessage(error.message);
      return;
    }

    setExperience((previous) => [data, ...previous]);

    setExperienceForm({
      position: '',
      organization: '',
      description: '',
      start_date: '',
      end_date: '',
    });

    setMessage('Experience added.');
  }

  async function addEducation(event) {
    event.preventDefault();

    if (!isOwnProfile) return;

    const { data, error } = await supabase
      .from('profile_education')
      .insert({
        user_id: userId,
        ...educationForm,
        start_year: educationForm.start_year
          ? Number(educationForm.start_year)
          : null,
        end_year: educationForm.end_year
          ? Number(educationForm.end_year)
          : null,
      })
      .select()
      .single();

    if (error) {
      setMessage(error.message);
      return;
    }

    setEducation((previous) => [data, ...previous]);

    setEducationForm({
      institution: '',
      degree: '',
      field_of_study: '',
      start_year: '',
      end_year: '',
      description: '',
    });

    setMessage('Education added.');
  }

  async function addPortfolioItem(event) {
    event.preventDefault();

    if (!isOwnProfile) return;

    const { data, error } = await supabase
      .from('portfolio_items')
      .insert({
        user_id: userId,
        ...portfolioForm,
      })
      .select()
      .single();

    if (error) {
      setMessage(error.message);
      return;
    }

    setPortfolio((previous) => [data, ...previous]);

    setPortfolioForm({
      title: '',
      description: '',
      item_type: 'Project',
      link: '',
    });

    setMessage('Portfolio item added.');
  }

  async function deleteSectionItem(table, id, setter) {
    if (!isOwnProfile) return;

    const { error } = await supabase
      .from(table)
      .delete()
      .eq('id', id)
      .eq('user_id', userId);

    if (error) {
      setMessage(error.message);
      return;
    }

    setter((previous) =>
      previous.filter((item) => item.id !== id)
    );

    setMessage('Item removed.');
  }

  async function saveIdea(ideaId) {
    if (!isOwnProfile) return;

    const existingSavedIdea = savedIdeas.find(
      (item) => item.idea_id === ideaId
    );

    if (existingSavedIdea) {
      await removeSavedIdea(existingSavedIdea.id);
      return;
    }

    const { error } = await supabase
      .from('saved_ideas')
      .insert({
        investor_id: userId,
        idea_id: ideaId,
      });

    if (error) {
      setMessage(
        error.code === '23505'
          ? 'This idea is already saved.'
          : error.message
      );
      return;
    }

    setMessage('Idea saved to your profile.');
    await loadAllProfileData();
  }

  async function removeSavedIdea(savedId) {
    if (!isOwnProfile) return;

    const { error } = await supabase
      .from('saved_ideas')
      .delete()
      .eq('id', savedId)
      .eq('investor_id', userId);

    if (error) {
      setMessage(error.message);
      return;
    }

    setSavedIdeas((previous) =>
      previous.filter((item) => item.id !== savedId)
    );

    setMessage('Saved idea removed.');
  }

  async function addSupportRecord(ideaId) {
    if (!isOwnProfile) return;

    const supportType = window.prompt(
      'Enter the support type (for example: Mentorship, Collaboration, Funding):'
    );

    if (!supportType?.trim()) return;

    const { error } = await supabase
      .from('idea_support')
      .insert({
        investor_id: userId,
        idea_id: ideaId,
        support_type: supportType.trim(),
        description:
          'Added by the investor to record an active support relationship.',
      });

    if (error) {
      setMessage(
        error.code === '23505'
          ? 'A support record already exists for this idea.'
          : error.message
      );
      return;
    }

    setMessage('Support record added.');
    await loadAllProfileData();
  }

  if (loading) {
    return (
      <div className="professional-profile">
        <p className="profile-loading">
          Loading professional profile...
        </p>
      </div>
    );
  }

  if (message === 'This profile is unavailable or private.') {
    return (
      <div className="professional-profile">
        <button className="professional-back" onClick={onBack}>
          ← Back
        </button>
        <p className="professional-message">
          This profile is unavailable or private.
        </p>
      </div>
    );
  }

  const initial = (
    profile.full_name || userName || 'L'
  ).charAt(0).toUpperCase();

  const savedIds = savedIdeas.map((item) => item.idea_id);

  return (
    <div className="professional-profile">
      <button className="professional-back" onClick={onBack}>
        ← {isOwnProfile ? 'Back to Dashboard' : 'Back'}
      </button>

      <div className="professional-cover">
        {profile.cover_url && (
          <img src={profile.cover_url} alt="Profile cover" />
        )}

        {isOwnProfile && (
          <label className="cover-upload">
            {uploading ? 'Uploading...' : 'Change Cover'}
            <input
              type="file"
              accept="image/*"
              onChange={(event) =>
                uploadProfileImage(event, 'cover')
              }
              disabled={uploading}
            />
          </label>
        )}
      </div>

      <div className="professional-header">
        <div className="professional-avatar-wrap">
          {profile.avatar_url ? (
            <img
              src={profile.avatar_url}
              alt={profile.full_name}
            />
          ) : (
            <div className="professional-avatar-placeholder">
              {initial}
            </div>
          )}

          {isOwnProfile && (
            <label className="avatar-upload">
              Change Photo
              <input
                type="file"
                accept="image/*"
                onChange={(event) =>
                  uploadProfileImage(event, 'avatar')
                }
                disabled={uploading}
              />
            </label>
          )}
        </div>

        <div className="professional-identity">
          <span className="professional-role">
            {profileRole}
          </span>

          <h1>
            {profile.full_name || 'LUMINIA Member'}
          </h1>

          <p>
            {profile.headline ||
              'No professional headline added yet.'}
          </p>

          {profile.location && (
            <small>⌖ {profile.location}</small>
          )}
        </div>

        {isOwnProfile && (
          <span className="visibility-label">
            {profile.profile_visibility === 'public'
              ? 'Public Profile'
              : 'Private Profile'}
          </span>
        )}
      </div>

      {message &&
        message !== 'This profile is unavailable or private.' && (
          <div className="professional-message" role="status">
            {message}
          </div>
        )}

      {/* EDIT PROFILE: OWNER ONLY */}
      {isOwnProfile && (
        <form
          className="professional-section edit-profile-section"
          onSubmit={saveProfessionalProfile}
        >
          <div className="professional-section-heading">
            <div>
              <span>01 / PROFILE DETAILS</span>
              <h2>Edit Your Professional Profile</h2>
            </div>
          </div>

          <div className="professional-form-grid">
            <label>
              Full Name
              <input
                value={profile.full_name}
                onChange={(event) =>
                  updateField('full_name', event.target.value)
                }
                required
              />
            </label>

            <label>
              Professional Headline
              <input
                value={profile.headline}
                onChange={(event) =>
                  updateField('headline', event.target.value)
                }
                placeholder="Example: Renewable Energy Researcher"
              />
            </label>

            <label>
              Location
              <input
                value={profile.location}
                onChange={(event) =>
                  updateField('location', event.target.value)
                }
                placeholder="City, Country"
              />
            </label>

            <label>
              Website / LinkedIn / Portfolio Link
              <input
                type="url"
                value={profile.website}
                onChange={(event) =>
                  updateField('website', event.target.value)
                }
                placeholder="https://..."
              />
            </label>

            <label className="professional-full-field">
              About
              <textarea
                rows={5}
                value={profile.bio}
                onChange={(event) =>
                  updateField('bio', event.target.value)
                }
                placeholder="Introduce yourself, your background, and your goals..."
              />
            </label>

            <label className="professional-full-field">
              Skills (separate with commas)
              <input
                value={profile.skills}
                onChange={(event) =>
                  updateField('skills', event.target.value)
                }
                placeholder="Research, Project Management, Solar Energy..."
              />
            </label>

            {profileRole === 'Investor' && (
              <label className="professional-full-field">
                Investment Interests (separate with commas)
                <input
                  value={profile.interests}
                  onChange={(event) =>
                    updateField('interests', event.target.value)
                  }
                  placeholder="Solar Energy, Clean Technology, Early-stage Projects..."
                />
              </label>
            )}

            {profileRole === 'Organization' && (
              <label className="professional-full-field">
                Support Areas & Opportunities (separate with commas)
                <input
                  value={profile.support_areas}
                  onChange={(event) =>
                    updateField('support_areas', event.target.value)
                  }
                  placeholder="Incubation, Training, Grants, Mentorship..."
                />
              </label>
            )}

            <label className="professional-full-field">
              Profile Visibility
              <select
                value={profile.profile_visibility}
                onChange={(event) =>
                  updateField(
                    'profile_visibility',
                    event.target.value
                  )
                }
              >
                <option value="public">
                  Public to signed-in LUMINIA members
                </option>
                <option value="private">Private</option>
              </select>
            </label>
          </div>

          <button
            className="professional-primary-button"
            disabled={saving}
          >
            {saving ? 'Saving...' : 'Save Professional Profile'}
          </button>
        </form>
      )}

      {/* ABOUT: VISIBLE TO VISITORS */}
      {!isOwnProfile && (
        <section className="professional-section">
          <div className="professional-section-heading">
            <div>
              <span>01 / ABOUT</span>
              <h2>About</h2>
            </div>
          </div>

          <p>
            {profile.bio || 'No introduction has been added yet.'}
          </p>

          {profile.website && (
            <p>
              <a
                href={profile.website}
                target="_blank"
                rel="noreferrer"
              >
                Visit Website ↗
              </a>
            </p>
          )}

          {profile.skills && (
            <>
              <h3>Skills</h3>
              <div className="professional-tags">
                {splitList(profile.skills).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </>
          )}

          {profileRole === 'Investor' && profile.interests && (
            <>
              <h3>Investment Interests</h3>
              <div className="professional-tags">
                {splitList(profile.interests).map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </>
          )}

          {profileRole === 'Organization' &&
            profile.support_areas && (
              <>
                <h3>Areas of Support</h3>
                <div className="professional-tags">
                  {splitList(profile.support_areas).map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </>
            )}
        </section>
      )}

      {/* EXPERIENCE */}
      <section className="professional-section">
        <div className="professional-section-heading">
          <div>
            <span>02 / BACKGROUND</span>
            <h2>Experience</h2>
          </div>
        </div>

        {isOwnProfile && (
          <form
            className="professional-add-form"
            onSubmit={addExperience}
          >
            <input
              placeholder="Position / Role"
              value={experienceForm.position}
              onChange={(event) =>
                setExperienceForm({
                  ...experienceForm,
                  position: event.target.value,
                })
              }
              required
            />

            <input
              placeholder="Company / Organization"
              value={experienceForm.organization}
              onChange={(event) =>
                setExperienceForm({
                  ...experienceForm,
                  organization: event.target.value,
                })
              }
            />

            <textarea
              placeholder="Describe your experience"
              value={experienceForm.description}
              onChange={(event) =>
                setExperienceForm({
                  ...experienceForm,
                  description: event.target.value,
                })
              }
            />

            <div className="professional-form-grid">
              <label>
                Start Date
                <input
                  type="date"
                  value={experienceForm.start_date}
                  onChange={(event) =>
                    setExperienceForm({
                      ...experienceForm,
                      start_date: event.target.value,
                    })
                  }
                />
              </label>

              <label>
                End Date
                <input
                  type="date"
                  value={experienceForm.end_date}
                  onChange={(event) =>
                    setExperienceForm({
                      ...experienceForm,
                      end_date: event.target.value,
                    })
                  }
                />
              </label>
            </div>

            <button className="professional-secondary-button">
              + Add Experience
            </button>
          </form>
        )}

        {experience.map((item) => (
          <article
            className="professional-list-item"
            key={item.id}
          >
            <div>
              <h3>{item.position}</h3>
              <strong>{item.organization}</strong>
              <p>{item.description}</p>
              <small>
                {item.start_date || 'Start date not set'} —{' '}
                {item.end_date || 'Present'}
              </small>
            </div>

            {isOwnProfile && (
              <button
                onClick={() =>
                  deleteSectionItem(
                    'profile_experience',
                    item.id,
                    setExperience
                  )
                }
              >
                Remove
              </button>
            )}
          </article>
        ))}

        {experience.length === 0 && (
          <p className="professional-empty">
            {isOwnProfile
              ? 'Add your work, volunteering, or project experience.'
              : 'No experience added yet.'}
          </p>
        )}
      </section>

      {/* EDUCATION */}
      <section className="professional-section">
        <div className="professional-section-heading">
          <div>
            <span>03 / LEARNING</span>
            <h2>Education</h2>
          </div>
        </div>

        {isOwnProfile && (
          <form
            className="professional-add-form"
            onSubmit={addEducation}
          >
            <input
              placeholder="School / University / Institution"
              value={educationForm.institution}
              onChange={(event) =>
                setEducationForm({
                  ...educationForm,
                  institution: event.target.value,
                })
              }
              required
            />

            <div className="professional-form-grid">
              <input
                placeholder="Degree / Qualification"
                value={educationForm.degree}
                onChange={(event) =>
                  setEducationForm({
                    ...educationForm,
                    degree: event.target.value,
                  })
                }
              />

              <input
                placeholder="Field of Study"
                value={educationForm.field_of_study}
                onChange={(event) =>
                  setEducationForm({
                    ...educationForm,
                    field_of_study: event.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="Start Year"
                value={educationForm.start_year}
                onChange={(event) =>
                  setEducationForm({
                    ...educationForm,
                    start_year: event.target.value,
                  })
                }
              />

              <input
                type="number"
                placeholder="End Year"
                value={educationForm.end_year}
                onChange={(event) =>
                  setEducationForm({
                    ...educationForm,
                    end_year: event.target.value,
                  })
                }
              />
            </div>

            <textarea
              placeholder="Additional details"
              value={educationForm.description}
              onChange={(event) =>
                setEducationForm({
                  ...educationForm,
                  description: event.target.value,
                })
              }
            />

            <button className="professional-secondary-button">
              + Add Education
            </button>
          </form>
        )}

        {education.map((item) => (
          <article
            className="professional-list-item"
            key={item.id}
          >
            <div>
              <h3>{item.institution}</h3>
              <strong>
                {item.degree}{' '}
                {item.field_of_study &&
                  `· ${item.field_of_study}`}
              </strong>
              <p>{item.description}</p>
              <small>
                {item.start_year || ''}{' '}
                {item.end_year ? `— ${item.end_year}` : ''}
              </small>
            </div>

            {isOwnProfile && (
              <button
                onClick={() =>
                  deleteSectionItem(
                    'profile_education',
                    item.id,
                    setEducation
                  )
                }
              >
                Remove
              </button>
            )}
          </article>
        ))}

        {education.length === 0 && (
          <p className="professional-empty">
            {isOwnProfile
              ? 'Add your education and qualifications.'
              : 'No education details added yet.'}
          </p>
        )}
      </section>

      {/* PORTFOLIO */}
      <section className="professional-section">
        <div className="professional-section-heading">
          <div>
            <span>04 / WORK & ACHIEVEMENTS</span>
            <h2>Portfolio</h2>
          </div>
        </div>

        {isOwnProfile && (
          <form
            className="professional-add-form"
            onSubmit={addPortfolioItem}
          >
            <input
              placeholder="Project / Achievement Title"
              value={portfolioForm.title}
              onChange={(event) =>
                setPortfolioForm({
                  ...portfolioForm,
                  title: event.target.value,
                })
              }
              required
            />

            <select
              value={portfolioForm.item_type}
              onChange={(event) =>
                setPortfolioForm({
                  ...portfolioForm,
                  item_type: event.target.value,
                })
              }
            >
              <option>Project</option>
              <option>Achievement</option>
              <option>Certificate</option>
              <option>Publication</option>
              <option>Competition</option>
              <option>Other</option>
            </select>

            <textarea
              placeholder="Describe your work or achievement"
              value={portfolioForm.description}
              onChange={(event) =>
                setPortfolioForm({
                  ...portfolioForm,
                  description: event.target.value,
                })
              }
            />

            <input
              type="url"
              placeholder="Link (optional)"
              value={portfolioForm.link}
              onChange={(event) =>
                setPortfolioForm({
                  ...portfolioForm,
                  link: event.target.value,
                })
              }
            />

            <button className="professional-secondary-button">
              + Add to Portfolio
            </button>
          </form>
        )}

        <div className="professional-cards-grid">
          {portfolio.map((item) => (
            <article
              className="professional-mini-card"
              key={item.id}
            >
              <span>{item.item_type}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>

              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View work ↗
                </a>
              )}

              {isOwnProfile && (
                <button
                  onClick={() =>
                    deleteSectionItem(
                      'portfolio_items',
                      item.id,
                      setPortfolio
                    )
                  }
                >
                  Remove
                </button>
              )}
            </article>
          ))}
        </div>

        {portfolio.length === 0 && (
          <p className="professional-empty">
            {isOwnProfile
              ? 'Your projects, certificates, and achievements will appear here.'
              : 'No portfolio items added yet.'}
          </p>
        )}
      </section>

      {/* INNOVATOR */}
      {profileRole === 'Innovator' && (
        <section className="professional-section">
          <div className="professional-section-heading">
            <div>
              <span>05 / INNOVATION</span>
              <h2>
                {isOwnProfile
                  ? 'My Innovations'
                  : 'Published Innovations'}
              </h2>
            </div>

            <span className="professional-count">
              {ideas.length} Ideas
            </span>
          </div>

          <div className="professional-cards-grid">
            {ideas.map((idea) => (
              <article
                className="professional-mini-card"
                key={idea.id}
              >
                <span>{idea.field || 'Innovation'}</span>
                <h3>{idea.title}</h3>
                <p>{idea.public_summary}</p>
                <small>
                  {idea.development_stage ||
                    'Stage not specified'}
                </small>

                {isOwnProfile && (
                  <div className="idea-visibility">
                    {idea.is_shared
                      ? 'Shared with investors'
                      : 'Private idea'}
                  </div>
                )}
              </article>
            ))}
          </div>

          {ideas.length === 0 && (
            <p className="professional-empty">
              {isOwnProfile
                ? 'Your submitted innovations will appear here.'
                : 'No published innovations yet.'}
            </p>
          )}

          <p className="professional-note">
            {isOwnProfile
              ? 'Private technical details remain visible only to you. Visitors can only see your published ideas and their public summaries.'
              : 'Only innovations shared publicly by this innovator are displayed here.'}
          </p>
        </section>
      )}

      {/* INVESTOR: PRIVATE ACTIVITY, OWNER ONLY */}
      {profileRole === 'Investor' && isOwnProfile && (
        <>
          <section className="professional-section">
            <div className="professional-section-heading">
              <div>
                <span>05 / DISCOVERY</span>
                <h2>Explore & Save Innovations</h2>
              </div>
            </div>

            <div className="professional-cards-grid">
              {availableIdeas.map((idea) => (
                <article
                  className="professional-mini-card"
                  key={idea.id}
                >
                  <span>{idea.field || 'Innovation'}</span>
                  <h3>{idea.title}</h3>
                  <p>{idea.public_summary}</p>
                  <small>
                    {idea.development_stage ||
                      'Stage not specified'}
                  </small>

                  <button
                    type="button"
                    className={
                      savedIds.includes(idea.id) ? 'is-saved' : ''
                    }
                    onClick={() => saveIdea(idea.id)}
                  >
                    {savedIds.includes(idea.id)
                      ? '♥ Saved — Remove'
                      : '♡ Save Idea'}
                  </button>
                </article>
              ))}
            </div>

            {availableIdeas.length === 0 && (
              <p className="professional-empty">
                No shared innovations are available right now.
              </p>
            )}
          </section>

          <section className="professional-section">
            <div className="professional-section-heading">
              <div>
                <span>06 / YOUR ACTIVITY</span>
                <h2>Saved Innovations</h2>
              </div>
              <span className="professional-count">
                {savedIdeas.length} Saved
              </span>
            </div>

            <div className="professional-cards-grid">
              {savedIdeas.map((item) => (
                <article
                  className="professional-mini-card"
                  key={item.id}
                >
                  <span>{item.idea.field}</span>
                  <h3>{item.idea.title}</h3>
                  <p>{item.idea.public_summary}</p>
                  <button
                    onClick={() => removeSavedIdea(item.id)}
                  >
                    Remove from Saved
                  </button>
                </article>
              ))}
            </div>

            {savedIdeas.length === 0 && (
              <p className="professional-empty">
                Ideas you save will appear here.
              </p>
            )}
          </section>

          <section className="professional-section">
            <div className="professional-section-heading">
              <div>
                <span>07 / CONNECTIONS</span>
                <h2>Contacted Innovations</h2>
              </div>
              <span className="professional-count">
                {contactedIdeas.length} Requests
              </span>
            </div>

            <div className="professional-cards-grid">
              {contactedIdeas.map((item) => (
                <article
                  className="professional-mini-card"
                  key={item.id}
                >
                  <h3>
                    {item.idea?.title || 'Innovation'}
                  </h3>
                  <span>Request status: {item.status}</span>
                  <small>
                    {new Date(
                      item.created_at
                    ).toLocaleDateString()}
                  </small>
                </article>
              ))}
            </div>

            {contactedIdeas.length === 0 && (
              <p className="professional-empty">
                Innovations you contact will appear here.
              </p>
            )}
          </section>

          <section className="professional-section">
            <div className="professional-section-heading">
              <div>
                <span>08 / COLLABORATION</span>
                <h2>Supported Projects</h2>
              </div>
              <span className="professional-count">
                {supportRecords.length} Records
              </span>
            </div>

            <p className="professional-note">
              This is a self-reported activity record, not proof
              of a financial investment.
            </p>

            <div className="professional-cards-grid">
              {supportRecords.map((item) => (
                <article
                  className="professional-mini-card"
                  key={item.id}
                >
                  <h3>
                    {item.idea?.title || 'Innovation'}
                  </h3>
                  <span>
                    {item.support_type} · {item.status}
                  </span>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <h3 className="professional-subheading">
              Record support for an innovation
            </h3>

            <div className="professional-cards-grid">
              {availableIdeas.map((idea) => (
                <article
                  className="professional-mini-card"
                  key={idea.id}
                >
                  <h3>{idea.title}</h3>
                  <button
                    disabled={supportRecords.some(
                      (item) => item.idea_id === idea.id
                    )}
                    onClick={() =>
                      addSupportRecord(idea.id)
                    }
                  >
                    {supportRecords.some(
                      (item) => item.idea_id === idea.id
                    )
                      ? 'Support Recorded'
                      : 'Record Support'}
                  </button>
                </article>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ORGANIZATION */}
      {profileRole === 'Organization' && (
        <section className="professional-section">
          <div className="professional-section-heading">
            <div>
              <span>05 / ORGANIZATION</span>
              <h2>Organization & Opportunities</h2>
            </div>
          </div>

          <p className="professional-note">
            {isOwnProfile
              ? 'Use your profile details to introduce your institution, its mission, and the opportunities it provides.'
              : 'Organization information and areas of support.'}
          </p>

          <div className="organization-profile-summary">
            <h3>Areas of Support</h3>

            <div className="professional-tags">
              {splitList(profile.support_areas).map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            {!profile.support_areas && (
              <p>No support areas have been added yet.</p>
            )}
          </div>
        </section>
      )}

      {/* PUBLIC PROFILE PREVIEW: OWNER ONLY */}
      {isOwnProfile && (
        <section className="professional-section public-profile-preview">
          <div className="professional-section-heading">
            <div>
              <span>09 / PUBLIC VIEW</span>
              <h2>Profile Preview</h2>
            </div>
          </div>

          <p className="professional-note">
            {profile.profile_visibility === 'public'
              ? 'Your profile is set to public for signed-in LUMINIA members.'
              : 'Your profile is private and will not appear in the public profile directory.'}
          </p>

          <div className="public-preview-card">
            <h3>{profile.full_name || 'Your Name'}</h3>
            <p>
              {profile.headline ||
                'Your professional headline'}
            </p>
            <p>
              {profile.bio ||
                'Your About section will appear here.'}
            </p>
            <small>
              {profileRole}
              {profile.location && ` · ${profile.location}`}
            </small>
          </div>
        </section>
      )}
    </div>
  );
}

export default ProfessionalProfile;
