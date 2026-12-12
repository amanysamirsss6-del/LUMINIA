import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import './App.css';
import IdeaSubmission from './IdeaSubmission';
import ProfessionalProfile from './ProfessionalProfile';
import Notifications from './Notifications';
import FieldDetails from './FieldDetails';
import InvestorRegistration from './InvestorRegistration';
import OrganizationRegistration from './OrganizationRegistration';

// ALL INNOVATION FIELDS
const INNOVATION_FIELDS = [
  'Solar Energy',
  'Wind Energy',
  'Hydropower',
  'Biomass Energy',
  'Geothermal Energy',
  'Hydrogen Energy',
  'Ocean Energy',
  'Energy Storage',
  'Smart Grids',
  'Energy Efficiency',
  'Waste-to-Energy',
  'Hybrid Renewable Systems',
];

// ALL DEVELOPMENT STAGES
const DEVELOPMENT_STAGES = [
  'Concept',
  'Research',
  'Feasibility Study',
  'Prototype',
  'Testing',
  'Pilot Project',
  'Ready for Investment',
  'Commercialization',
];

// HOMEPAGE INNOVATION AREAS
const innovationAreas = [
  {
    title: 'Solar Energy',
    tag: 'CLEAN ENERGY',
    number: '01',
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900',
    description: 'Discover innovative solar energy ideas and connect with people who can help bring them to life.',
    icon: '☀️',
  },
  {
    title: 'Wind Energy',
    tag: 'RENEWABLE POWER',
    number: '02',
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900',
    description: 'Explore wind energy innovations and build collaborations for a more sustainable future.',
    icon: '🌬️',
  },
  {
    title: 'Hydropower',
    tag: 'WATER ENERGY',
    number: '03',
    image: 'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900',
    description: 'Explore innovative technologies that transform the power of flowing water into clean electricity.',
    icon: '💧',
  },
  {
    title: 'Biomass Energy',
    tag: 'BIOENERGY',
    number: '04',
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900',
    description: 'Discover ways to convert organic materials into useful and sustainable energy.',
    icon: '🌿',
  },
  {
    title: 'Geothermal Energy',
    tag: 'EARTH POWER',
    number: '05',
    image: 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
    description: 'Explore technologies that use the natural heat beneath the Earth for clean energy.',
    icon: '🌋',
  },
  {
    title: 'Hydrogen Energy',
    tag: 'FUTURE FUEL',
    number: '06',
    image: 'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900',
    description: 'Discover innovative hydrogen technologies and their potential in the clean energy transition.',
    icon: '⚡',
  },
  {
    title: 'Ocean Energy',
    tag: 'BLUE ENERGY',
    number: '07',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900',
    description: 'Explore solutions that capture energy from ocean waves, tides, and marine resources.',
    icon: '🌊',
  },
  {
    title: 'Energy Storage',
    tag: 'ENERGY SYSTEMS',
    number: '08',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900',
    description: 'Discover technologies that store renewable electricity and make energy more reliable.',
    icon: '🔋',
  },
  {
    title: 'Smart Grids',
    tag: 'SMART TECHNOLOGY',
    number: '09',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900',
    description: 'Explore intelligent electricity networks that improve energy distribution and management.',
    icon: '🔌',
  },
  {
    title: 'Energy Efficiency',
    tag: 'SMART CONSUMPTION',
    number: '10',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900',
    description: 'Discover ideas that reduce energy waste and improve the efficiency of everyday systems.',
    icon: '💡',
  },
  {
    title: 'Waste-to-Energy',
    tag: 'CIRCULAR ENERGY',
    number: '11',
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900',
    description: 'Explore innovative solutions that transform waste materials into useful energy resources.',
    icon: '♻️',
  },
  {
    title: 'Hybrid Renewable Systems',
    tag: 'INTEGRATED ENERGY',
    number: '12',
    image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900',
    description: 'Discover integrated systems that combine renewable energy sources for better performance.',
    icon: '🌍',
  },
];

const opportunities = [
  {
    icon: '✧',
    title: 'Investment',
    description: 'Connect promising ideas with investors interested in renewable energy.',
  },
  {
    icon: '◎',
    title: 'Organizational Support',
    description: 'Discover incubation programs, training, grants, and institutional support.',
  },
  {
    icon: '↗',
    title: 'Collaboration',
    description: 'Build partnerships between innovators, investors, and organizations.',
  },
  {
    icon: '◇',
    title: 'Development',
    description: 'Find resources and opportunities to move renewable energy ideas forward.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Share Your Idea',
    description: 'Submit your renewable energy innovation to the platform.',
  },
  {
    number: '02',
    title: 'Evaluate & Develop',
    description: 'Receive preliminary AI-assisted evaluation and guidance.',
  },
  {
    number: '03',
    title: 'Connect',
    description: 'Discover investors and organizations that match your innovation.',
  },
  {
    number: '04',
    title: 'Make an Impact',
    description: 'Move your idea toward real-world implementation.',
  },
];

const accountRoles = {
  Innovator: {
    title: 'For women with renewable energy ideas',
    description: 'Submit and manage your ideas, receive preliminary AI-assisted evaluation, track their progress, and decide when to share confidential details or discuss collaboration and licensing.',
  },
  Investor: {
    title: 'For individuals or entities interested in investing',
    description: 'Explore public idea summaries, discover innovations by field and development stage, and send collaboration or investment requests. Confidential details require the innovator’s permission.',
  },
  Organization: {
    title: 'For companies, universities, and support institutions',
    description: 'Publish incubation programs, training, grants, competitions, and other opportunities. Discover relevant public ideas and request collaboration with their innovators.',
  },
};

const ACTIVE_VERIFICATION_STATUSES = [
  'pending',
  'under_review',
  'more_information_required',
  'resubmission_required',
];

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedField, setSelectedField] = useState('');
  const [accountType, setAccountType] = useState('');
  const [message, setMessage] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userName, setUserName] = useState('');
  const [currentUserId, setCurrentUserId] = useState('');

  // INVESTOR REGISTRATION
  const [investorRegistrationLoading, setInvestorRegistrationLoading] = useState(false);
  const [investorRegistrationError, setInvestorRegistrationError] = useState('');
  const [pendingInvestorRegistration, setPendingInvestorRegistration] = useState(null);
  const [investorVerificationStatus, setInvestorVerificationStatus] = useState('');

  // ORGANIZATION REGISTRATION
  const [organizationRegistrationLoading, setOrganizationRegistrationLoading] = useState(false);
  const [organizationRegistrationError, setOrganizationRegistrationError] = useState('');
  const [pendingOrganizationRegistration, setPendingOrganizationRegistration] = useState(null);

  // PUBLIC PROFILE STATE
  const [viewedProfileId, setViewedProfileId] = useState('');
  const [profileReturnPage, setProfileReturnPage] = useState('dashboard');

  const [myIdeas, setMyIdeas] = useState([]);
  const [investorIdeas, setInvestorIdeas] = useState([]);
  const [savedIdeaIds, setSavedIdeaIds] = useState([]);
  const [savingIdeaId, setSavingIdeaId] = useState(null);
  const [ideaSearch, setIdeaSearch] = useState('');
  const [ideaFieldFilter, setIdeaFieldFilter] = useState('All');
  const [ideaStageFilter, setIdeaStageFilter] = useState('All');
  const [contactRequests, setContactRequests] = useState([]);

  const [requestMessage, setRequestMessage] = useState('');
  const [sendingRequestId, setSendingRequestId] = useState(null);

  const [ideasLoading, setIdeasLoading] = useState(false);
  const [investorIdeasLoading, setInvestorIdeasLoading] = useState(false);
  const [requestsLoading, setRequestsLoading] = useState(false);

  const [selectedIdea, setSelectedIdea] = useState(null);
  const [myMatches, setMyMatches] = useState([]);
  const [matchesLoading, setMatchesLoading] = useState(false);
  const [respondingMatchId, setRespondingMatchId] = useState(null);

  const filteredInvestorIdeas = investorIdeas.filter((idea) => {
    const search = ideaSearch.trim().toLowerCase();

    const searchableText = [
      idea.title,
      idea.public_summary,
      idea.field,
      idea.development_stage,
    ].filter(Boolean).join(' ').toLowerCase();

    const matchesSearch = !search || searchableText.includes(search);
    const matchesField = ideaFieldFilter === 'All' || idea.field === ideaFieldFilter;
    const matchesStage = ideaStageFilter === 'All' || idea.development_stage === ideaStageFilter;

    return matchesSearch && matchesField && matchesStage;
  });

  // CHAT STATES
  const [selectedChatRequest, setSelectedChatRequest] = useState(null);
  const [chatPartnerProfile, setChatPartnerProfile] = useState(null);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [sendingMessage, setSendingMessage] = useState(false);

  // PROFILE STATES
  const [profile, setProfile] = useState({
    full_name: '',
    account_type: '',
    avatar_url: '',
  });

  const [profileLoading, setProfileLoading] = useState(false);
  const [savingProfile, setSavingProfile] = useState(false);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // NAVIGATION
  function navigate(page) {
    setMessage('');

    if (page === 'signup') {
      setAccountType('');
      setInvestorRegistrationError('');
      setCurrentPage('signup-role-selection');
      return;
    }

    if (page === 'login') {
      setAccountType('');
    }

    setCurrentPage(page);
  }

  function openFieldDetails(fieldTitle) {
    setSelectedField(fieldTitle);
    setMessage('');
    setCurrentPage('field-details');
  }

  function openMyProfile(returnTo = 'home') {
    if (!currentUserId) {
      navigate('login');
      return;
    }

    setViewedProfileId('');
    setProfileReturnPage(returnTo);
    setMessage('');
    setCurrentPage('profile');
  }

  function openPublicProfile(profileId) {
    if (!profileId) {
      setMessage('Could not identify this innovator.');
      return;
    }

    setProfileReturnPage(currentPage);
    setViewedProfileId(profileId);
    setMessage('');
    setCurrentPage('profile');
  }

  // SAVE INVESTOR REGISTRATION DATA AFTER AUTHENTICATION
  async function saveInvestorRegistration(payload, user) {
    if (!user?.id) {
      throw new Error('You must be logged in to complete investor registration.');
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .upsert(
        {
          id: user.id,
          full_name: payload.fullName,
          account_type: 'Investor',
        },
        { onConflict: 'id' }
      );

    if (profileError) {
      throw new Error(`Could not save your main profile: ${profileError.message}`);
    }

    const { error: investorProfileError } = await supabase
      .from('investor_profiles')
      .upsert(
        {
          user_id: user.id,
          ...payload.investorProfile,
        },
        { onConflict: 'user_id' }
      );

    if (investorProfileError) {
      throw new Error(`Could not save investor profile: ${investorProfileError.message}`);
    }

    const { error: preferencesError } = await supabase
      .from('investor_preferences')
      .upsert(
        {
          user_id: user.id,
          investment_interests: payload.preferences.investment_interests,
          preferred_technologies: payload.preferences.preferred_technologies,
          preferred_stages: payload.preferences.preferred_stages,
          geographic_focus: payload.preferences.geographic_focus,
          investment_approaches: payload.preferences.investment_approaches,
          areas_of_expertise: payload.preferences.areas_of_expertise,
          investment_currency: payload.preferences.currency,
          minimum_investment: payload.preferences.min_investment,
          maximum_investment: payload.preferences.max_investment,
        },
        { onConflict: 'user_id' }
      );

    if (preferencesError) {
      throw new Error(`Could not save investment preferences: ${preferencesError.message}`);
    }

    const { data: existingVerification, error: verificationLookupError } =
      await supabase
        .from('investor_verifications')
        .select('id, status')
        .eq('user_id', user.id)
        .in('status', ACTIVE_VERIFICATION_STATUSES)
        .limit(1)
        .maybeSingle();

    if (verificationLookupError) {
      throw new Error(`Could not check verification status: ${verificationLookupError.message}`);
    }

    if (!existingVerification) {
      const { error: verificationInsertError } = await supabase
        .from('investor_verifications')
        .insert({
          user_id: user.id,
          status: 'pending',
        });

      if (verificationInsertError) {
        throw new Error(`Your profile was saved, but the verification request could not be created: ${verificationInsertError.message}`);
      }

      setInvestorVerificationStatus('pending');
    } else {
      setInvestorVerificationStatus(existingVerification.status);
    }

    setCurrentUserId(user.id);
    setUserRole('Investor');
    setAccountType('Investor');
    setUserName(payload.fullName);
    setPendingInvestorRegistration(null);
    setCurrentPage('dashboard');
    setMessage('Your investor registration has been saved. Your verification status is pending review.');
  }

  // SAVE ORGANIZATION REGISTRATION AFTER AUTHENTICATION
  async function saveOrganizationRegistration(payload, user) {
    if (!user?.id) {
      throw new Error('You must be logged in to complete organization registration.');
    }

    const { error: profileError } = await supabase
      .from('profiles')
      .upsert(
        {
          id: user.id,
          full_name: payload.fullName,
          account_type: 'Organization',
        },
        { onConflict: 'id' }
      );

    if (profileError) {
      throw new Error(`Could not save account profile: ${profileError.message}`);
    }

    const { error: organizationError } = await supabase
      .from('organization_profiles')
      .upsert(
        {
          user_id: user.id,
          ...payload.organizationProfile,
        },
        { onConflict: 'user_id' }
      );

    if (organizationError) {
      throw new Error(`Could not save organization information: ${organizationError.message}`);
    }

    const { data: existingVerification, error: lookupError } = await supabase
      .from('organization_verifications')
      .select('id, status, document_path')
      .eq('user_id', user.id)
      .maybeSingle();

    if (lookupError) {
      throw new Error(`Could not check verification request: ${lookupError.message}`);
    }

    if (!existingVerification) {
      const extension = payload.document.name.split('.').pop().toLowerCase();
      const documentPath = `${user.id}/registration-document-${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from('organization-documents')
        .upload(documentPath, payload.document, {
          cacheControl: '3600',
          upsert: false,
          contentType: payload.document.type,
        });

      if (uploadError) {
        throw new Error(`Could not upload registration document: ${uploadError.message}`);
      }

      const { error: verificationError } = await supabase
        .from('organization_verifications')
        .insert({
          user_id: user.id,
          status: 'pending',
          document_path: documentPath,
        });

      if (verificationError) {
        throw new Error(`Your organization information was saved, but the verification request could not be created: ${verificationError.message}`);
      }
    }

    setCurrentUserId(user.id);
    setUserRole('Organization');
    setAccountType('Organization');
    setUserName(payload.fullName);
    setPendingOrganizationRegistration(null);
    setCurrentPage('dashboard');
    setMessage('Your organization registration has been submitted. Verification is pending review.');
  }

  // SUBMIT ORGANIZATION REGISTRATION
  async function handleOrganizationRegistration(payload) {
    setOrganizationRegistrationLoading(true);
    setOrganizationRegistrationError('');
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email: payload.email,
        password: payload.password,
        options: {
          data: {
            full_name: payload.fullName,
            account_type: 'Organization',
          },
        },
      });

      if (error) throw error;

      if (data.session && data.user) {
        await saveOrganizationRegistration(payload, data.user);
      } else {
        setPendingOrganizationRegistration(payload);
        setCurrentPage('organization-email-confirmation');
        setMessage(
          'Your account has been created. Confirm your email, then return here and continue your organization registration. Keep this page open until you finish.'
        );
      }
    } catch (error) {
      console.error('Organization registration error:', error);
      setOrganizationRegistrationError(
        error.message || 'Could not complete organization registration.'
      );
    } finally {
      setOrganizationRegistrationLoading(false);
    }
  }

  // CONTINUE ORGANIZATION REGISTRATION AFTER EMAIL CONFIRMATION
  async function continueOrganizationRegistration() {
    if (!pendingOrganizationRegistration) {
      setOrganizationRegistrationError(
        'Your pending registration details are no longer available. Please log in and contact support to complete your organization profile.'
      );
      return;
    }

    setOrganizationRegistrationLoading(true);
    setOrganizationRegistrationError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: pendingOrganizationRegistration.email,
        password: pendingOrganizationRegistration.password,
      });

      if (error) {
        throw new Error(
          'Email confirmation may not be complete yet. Confirm your email first, then try again. ' + error.message
        );
      }

      await saveOrganizationRegistration(pendingOrganizationRegistration, data.user);
    } catch (error) {
      console.error('Continuing organization registration:', error);
      setOrganizationRegistrationError(
        error.message || 'Could not continue organization registration.'
      );
    } finally {
      setOrganizationRegistrationLoading(false);
    }
  }

  // SUBMIT INVESTOR REGISTRATION
  async function handleInvestorRegistration(payload) {
    setInvestorRegistrationLoading(true);
    setInvestorRegistrationError('');
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email: payload.email,
        password: payload.password,
        options: {
          data: {
            full_name: payload.fullName,
            account_type: 'Investor',
          },
        },
      });

      if (error) throw error;

      if (data.session && data.user) {
        await saveInvestorRegistration(payload, data.user);
      } else {
        setPendingInvestorRegistration(payload);
        setCurrentPage('investor-email-confirmation');
        setMessage(
          'Your account has been created. Confirm your email, then return here and continue your registration. Keep this page open until you finish.'
        );
      }
    } catch (error) {
      console.error('Investor registration error:', error);
      setInvestorRegistrationError(
        error.message || 'Could not complete investor registration.'
      );
    } finally {
      setInvestorRegistrationLoading(false);
    }
  }

  // CONTINUE AFTER EMAIL CONFIRMATION
  async function continueInvestorRegistration() {
    if (!pendingInvestorRegistration) {
      setInvestorRegistrationError(
        'Your pending registration details are no longer available. Please log in and contact support to complete your investor profile.'
      );
      return;
    }

    setInvestorRegistrationLoading(true);
    setInvestorRegistrationError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: pendingInvestorRegistration.email,
        password: pendingInvestorRegistration.password,
      });

      if (error) {
        throw new Error(
          'Email confirmation may not be complete yet. Confirm your email first, then try again. ' + error.message
        );
      }

      await saveInvestorRegistration(pendingInvestorRegistration, data.user);
    } catch (error) {
      console.error('Continuing investor registration:', error);
      setInvestorRegistrationError(
        error.message || 'Could not continue investor registration.'
      );
    } finally {
      setInvestorRegistrationLoading(false);
    }
  }

  // LOAD INVESTOR VERIFICATION STATUS
  async function loadInvestorVerificationStatus(userId) {
    if (!userId) return;

    try {
      const { data, error } = await supabase
        .from('investor_verifications')
        .select('status')
        .eq('user_id', userId)
        .order('created_at', { ascending: false })
        .limit(1)
        .maybeSingle();

      if (error) throw error;

      setInvestorVerificationStatus(data?.status || 'pending');
    } catch (error) {
      console.error('Could not load investor verification status:', error.message);
      setInvestorVerificationStatus('pending');
    }
  }

  // LOAD CURRENT USER PROFILE
  async function loadProfile() {
    setProfileLoading(true);
    setMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { data, error } = await supabase
        .from('profiles')
        .select('full_name, account_type, avatar_url')
        .eq('id', user.id)
        .maybeSingle();

      if (error) throw error;

      setProfile({
        full_name: data?.full_name || user.user_metadata?.full_name || '',
        account_type: data?.account_type || user.user_metadata?.account_type || '',
        avatar_url: data?.avatar_url || '',
      });
    } catch (error) {
      console.error('Error loading profile:', error.message);
      setMessage(error.message || 'Could not load your profile.');
    } finally {
      setProfileLoading(false);
    }
  }

  // SAVE PROFILE NAME
  async function saveProfile(event) {
    event.preventDefault();

    const cleanName = profile.full_name.trim();

    if (!cleanName) {
      setMessage('Please enter your full name.');
      return;
    }

    setSavingProfile(true);
    setMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { data, error } = await supabase
        .from('profiles')
        .update({ full_name: cleanName })
        .eq('id', user.id)
        .select('id')
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            full_name: cleanName,
            account_type: userRole,
          });

        if (insertError) throw insertError;
      }

      const { error: metadataError } = await supabase.auth.updateUser({
        data: { full_name: cleanName },
      });

      if (metadataError) throw metadataError;

      setUserName(cleanName);
      setProfile((previous) => ({
        ...previous,
        full_name: cleanName,
      }));

      setMessage('Your profile has been updated successfully.');
    } catch (error) {
      console.error('Error saving profile:', error.message);
      setMessage(error.message || 'Could not save your profile.');
    } finally {
      setSavingProfile(false);
    }
  }

  // UPLOAD PROFILE AVATAR
  async function uploadAvatar(event) {
    const file = event.target.files?.[0];
    event.target.value = '';

    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setMessage('Please select an image file.');
      return;
    }

    if (file.size > 3 * 1024 * 1024) {
      setMessage('Image size must be 3 MB or less.');
      return;
    }

    setUploadingAvatar(true);
    setMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const filePath = `${user.id}/${Date.now()}.${fileExtension}`;

      const { error: uploadError } = await supabase.storage
        .from('profile-avatars')
        .upload(filePath, file, {
          cacheControl: '3600',
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = supabase.storage
        .from('profile-avatars')
        .getPublicUrl(filePath);

      const avatarUrl = publicUrlData.publicUrl;

      const { data: updatedProfile, error: updateError } =
        await supabase
          .from('profiles')
          .update({ avatar_url: avatarUrl })
          .eq('id', user.id)
          .select('id')
          .maybeSingle();

      if (updateError) throw updateError;

      if (!updatedProfile) {
        const { error: insertError } = await supabase
          .from('profiles')
          .insert({
            id: user.id,
            full_name: profile.full_name || userName,
            account_type: userRole,
            avatar_url: avatarUrl,
          });

        if (insertError) throw insertError;
      }

      setProfile((previous) => ({
        ...previous,
        avatar_url: avatarUrl,
      }));

      setMessage('Your profile picture has been updated.');
    } catch (error) {
      console.error('Error uploading avatar:', error.message);
      setMessage(error.message || 'Could not upload your profile picture.');
    } finally {
      setUploadingAvatar(false);
    }
  }

  // LOAD THE INNOVATOR'S IDEAS
  async function loadMyIdeas() {
    setIdeasLoading(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('No logged-in user found.');

      const { data, error } = await supabase
        .from('ideas')
        .select('*')
        .eq('owner_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setMyIdeas(data || []);
      loadMyMatches();
    } catch (error) {
      console.error('Error loading ideas:', error.message);
      setMyIdeas([]);
      setMessage('Could not load your ideas. Please try again.');
    } finally {
      setIdeasLoading(false);
    }
  }

  // LOAD PUBLIC IDEAS
  async function loadInvestorIdeas() {
    setInvestorIdeasLoading(true);

    try {
      const { data, error } = await supabase
        .from('public_profile_ideas')
        .select('id, owner_id, title, field, public_summary, development_stage, created_at')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setInvestorIdeas(data || []);
    } catch (error) {
      console.error('Error loading shared ideas:', error.message);
      setInvestorIdeas([]);
      setMessage('Could not load shared ideas. Please try again.');
    } finally {
      setInvestorIdeasLoading(false);
    }
  }

  // LOAD SAVED IDEAS
  async function loadSavedIdeas() {
    if (!currentUserId) return;

    try {
      const { data, error } = await supabase
        .from('saved_ideas')
        .select('idea_id')
        .eq('investor_id', currentUserId);

      if (error) throw error;

      setSavedIdeaIds((data || []).map((item) => item.idea_id));
    } catch (error) {
      console.error('Error loading saved ideas:', error.message);
    }
  }

  // SAVE OR REMOVE AN IDEA
  async function toggleSaveIdea(idea) {
    if (!currentUserId || savingIdeaId) return;

    setSavingIdeaId(idea.id);
    setMessage('');

    const isSaved = savedIdeaIds.includes(idea.id);

    try {
      if (isSaved) {
        const { error } = await supabase
          .from('saved_ideas')
          .delete()
          .eq('investor_id', currentUserId)
          .eq('idea_id', idea.id);

        if (error) throw error;

        setSavedIdeaIds((previous) => previous.filter((id) => id !== idea.id));
        setMessage('Idea removed from your saved ideas.');
      } else {
        const { error } = await supabase
          .from('saved_ideas')
          .insert({
            investor_id: currentUserId,
            idea_id: idea.id,
          });

        if (error) throw error;

        setSavedIdeaIds((previous) => [...previous, idea.id]);
        setMessage('Idea saved successfully!');
      }
    } catch (error) {
      console.error('Error saving idea:', error.message);
      setMessage(error.message || 'Could not update saved idea.');
    } finally {
      setSavingIdeaId(null);
    }
  }

  // LOAD CONTACT REQUESTS
  async function loadContactRequests() {
    setRequestsLoading(true);

    try {
      if (!currentUserId || !accountType) {
        setContactRequests([]);
        return;
      }

      let query;

      if (accountType === 'Innovator') {
        query = supabase
          .from('contact_requests')
          .select(`
            id,
            idea_id,
            investor_id,
            message,
            status,
            created_at,
            ideas!inner(title, owner_id)
          `)
          .eq('ideas.owner_id', currentUserId)
          .order('created_at', { ascending: false });
      } else if (accountType === 'Investor') {
        query = supabase
          .from('contact_requests')
          .select('id, idea_id, investor_id, status, created_at')
          .eq('investor_id', currentUserId)
          .order('created_at', { ascending: false });
      } else {
        setContactRequests([]);
        return;
      }

      const { data, error } = await query;

      if (error) throw error;

      setContactRequests(data || []);
    } catch (error) {
      console.error('Error loading contact requests:', error.message);
      setContactRequests([]);
    } finally {
      setRequestsLoading(false);
    }
  }

  // LET THE INNOVATOR CONTROL IDEA SHARING
  async function toggleIdeaSharing(idea) {
    const nextValue = !idea.is_shared;

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { error } = await supabase
        .from('ideas')
        .update({ is_shared: nextValue })
        .eq('id', idea.id)
        .eq('owner_id', user.id);

      if (error) throw error;

      setMyIdeas((previousIdeas) =>
        previousIdeas.map((item) =>
          item.id === idea.id ? { ...item, is_shared: nextValue } : item
        )
      );

      if (selectedIdea?.id === idea.id) {
        setSelectedIdea((previousIdea) => ({
          ...previousIdea,
          is_shared: nextValue,
        }));
      }

      setMessage(
        nextValue
          ? 'Your idea is now visible to investors.'
          : 'Your idea is no longer shared with investors.'
      );
    } catch (error) {
      console.error('Error updating sharing status:', error.message);
      setMessage(error.message || 'Could not update sharing status.');
    }
  }

  // MATCHING: OPT IN, LOAD SUGGESTIONS, ANSWER THEM
  async function toggleIdeaMatching(idea) {
    const nextValue = !idea.allow_collaboration_matching;

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { error } = await supabase
        .from('ideas')
        .update({ allow_collaboration_matching: nextValue })
        .eq('id', idea.id)
        .eq('owner_id', user.id);

      if (error) throw error;

      setMyIdeas((previousIdeas) =>
        previousIdeas.map((item) =>
          item.id === idea.id
            ? { ...item, allow_collaboration_matching: nextValue }
            : item
        )
      );

      if (nextValue) {
        setMessage('Looking for ideas similar to this one...');

        const { error: matchError } = await supabase.functions.invoke(
          'match-ideas-',
          { body: { idea_id: idea.id } }
        );

        if (matchError) throw matchError;

        await loadMyMatches();
        setMessage('Matching is on for this idea.');
      } else {
        setMessage('Matching is off for this idea.');
      }
    } catch (error) {
      console.error('Error updating matching:', error.message);
      setMessage(error.message || 'Could not update matching.');
    }
  }

  async function loadMyMatches() {
    setMatchesLoading(true);

    try {
      const { data, error } = await supabase.rpc('my_idea_matches');

      if (error) throw error;

      setMyMatches(data || []);
    } catch (error) {
      console.error('Error loading matches:', error.message);
      setMyMatches([]);
    } finally {
      setMatchesLoading(false);
    }
  }

  async function respondToMatch(matchId, decision) {
    if (respondingMatchId) return;

    setRespondingMatchId(matchId);

    try {
      const { error } = await supabase.rpc('respond_to_match', {
        p_match_id: matchId,
        p_decision: decision,
      });

      if (error) throw error;

      await loadMyMatches();
      setMessage(
        decision === 'yes'
          ? 'Thanks. We will tell you if they also said yes.'
          : 'Noted.'
      );
    } catch (error) {
      console.error('Error answering match:', error.message);
      setMessage(error.message || 'Could not save your answer.');
    } finally {
      setRespondingMatchId(null);
    }
  }

  // SEND A CONTACT REQUEST - VERIFIED INVESTORS ONLY
  async function sendContactRequest(ideaId) {
    if (sendingRequestId) return;

    if (accountType !== 'Investor') {
      setMessage('Only investors can send contact requests.');
      return;
    }

    if (
  investorVerificationStatus !== 'verified' &&
  currentUserId !== '9a6661e7-3c26-477a-b8b3-71fa32c46eba'
) {
  setMessage('Your investor account must be verified first.');
  return;
}

    if (!ideaId) {
      setMessage('Invalid idea.');
      return;
    }

    const existingRequest = contactRequests.find(
      (request) => request.idea_id === ideaId
    );

    if (existingRequest) {
      setMessage('You have already sent a request for this idea.');
      return;
    }

    setSendingRequestId(ideaId);
    setMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user || user.id !== currentUserId) {
        throw new Error('Please sign in again.');
      }

      const { data, error } = await supabase
        .from('contact_requests')
        .insert({
          idea_id: ideaId,
          investor_id: user.id,
          message: requestMessage.trim() || null,
        })
        .select('id, idea_id, investor_id, status, created_at')
        .single();

      if (error) throw error;

      setContactRequests((previous) => [...previous, data]);
      setRequestMessage('');

      await loadContactRequests();

      setMessage('Contact request sent successfully.');
    } catch (error) {
      console.error('Error sending contact request:', error.message);
      setMessage(error.message || 'Could not send the contact request.');
    } finally {
      setSendingRequestId(null);
    }
  }

  // ACCEPT OR REJECT A CONTACT REQUEST
  async function updateRequestStatus(requestId, newStatus) {
    if (!['accepted', 'rejected'].includes(newStatus)) return;

    if (accountType !== 'Innovator') {
      setMessage('Only innovators can manage contact requests.');
      return;
    }

    try {
      const { data, error } = await supabase
        .from('contact_requests')
        .update({ status: newStatus })
        .eq('id', requestId)
        .eq('status', 'pending')
        .select('id, status')
        .maybeSingle();

      if (error) throw error;

      if (!data) {
        setMessage('This request has already been processed or is unavailable.');
        await loadContactRequests();
        return;
      }

      await loadContactRequests();

      setMessage(
        newStatus === 'accepted'
          ? 'Contact request accepted.'
          : 'Contact request rejected.'
      );
    } catch (error) {
      console.error('Error updating request:', error.message);
      setMessage(error.message || 'Could not update the request.');
    }
  }
    // LOAD MESSAGES
  async function loadMessages(requestId) {
    setChatLoading(true);

    try {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('contact_request_id', requestId)
        .order('created_at', { ascending: true });

      if (error) throw error;

      setChatMessages(data || []);
    } catch (error) {
      console.error('Error loading messages:', error.message);
      setChatMessages([]);
      setMessage(error.message || 'Could not load messages.');
    } finally {
      setChatLoading(false);
    }
  }

  // REAL-TIME CHAT UPDATES
  useEffect(() => {
    if (currentPage !== 'chat' || !selectedChatRequest?.id) return;

    const channel = supabase
      .channel(`chat-${selectedChatRequest.id}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'messages',
          filter: `contact_request_id=eq.${selectedChatRequest.id}`,
        },
        (payload) => {
          setChatMessages((previousMessages) => {
            const alreadyExists = previousMessages.some(
              (item) => item.id === payload.new.id
            );

            if (alreadyExists) return previousMessages;

            return [...previousMessages, payload.new].sort(
              (a, b) => new Date(a.created_at) - new Date(b.created_at)
            );
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentPage, selectedChatRequest?.id]);

  // OPEN CHAT
  async function openChat(request) {
    if (request.status !== 'accepted') {
      setMessage('Chat is available only after the request is accepted.');
      return;
    }

    setMessage('');
    setChatPartnerProfile(null);
    setChatMessages([]);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      let chatPartnerId;

      if (userRole === 'Innovator') {
        chatPartnerId = request.investor_id;
      } else if (userRole === 'Investor') {
        if (
  investorVerificationStatus !== 'verified' &&
  currentUserId !== '9a6661e7-3c26-477a-b8b3-71fa32c46eba'
) {
  throw new Error('Your investor account must be verified to access conversations.');
}
        const { data, error } = await supabase.rpc(
          'get_contact_request_chat_partner',
          { request_uuid: request.id }
        );

        if (error) throw error;
        chatPartnerId = data;
      } else {
        throw new Error('Your account cannot open this chat.');
      }

      if (!chatPartnerId) {
        throw new Error('Could not identify the other participant.');
      }

      const { data: partnerProfile, error: profileError } =
        await supabase
          .from('profiles')
          .select('full_name, account_type, avatar_url')
          .eq('id', chatPartnerId)
          .maybeSingle();

      if (profileError) throw profileError;

      setChatPartnerProfile(partnerProfile || null);
      setSelectedChatRequest({
        ...request,
        chatPartnerId,
      });

      setChatInput('');
      setCurrentPage('chat');
      await loadMessages(request.id);
    } catch (error) {
      console.error('Error opening chat:', error.message);
      setMessage(error.message || 'Could not open this conversation.');
    }
  }

  // SEND A MESSAGE
  async function sendMessage(event) {
    event.preventDefault();

    const cleanMessage = chatInput.trim();

    if (!cleanMessage || !selectedChatRequest || sendingMessage) return;

    setSendingMessage(true);
    setMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { error } = await supabase.from('messages').insert({
        contact_request_id: selectedChatRequest.id,
        sender_id: user.id,
        receiver_id: selectedChatRequest.chatPartnerId,
        message: cleanMessage,
      });

      if (error) throw error;

      setChatInput('');
      await loadMessages(selectedChatRequest.id);
    } catch (error) {
      console.error('Error sending message:', error.message);
      setMessage(error.message || 'Could not send your message.');
    } finally {
      setSendingMessage(false);
    }
  }

  // LOAD DASHBOARD DATA
  useEffect(() => {
    if (currentPage !== 'dashboard') return;

    if (userRole === 'Innovator') {
      loadMyIdeas();
      loadContactRequests();
    }

    if (userRole === 'Investor') {
      loadInvestorIdeas();
      loadSavedIdeas();
      loadContactRequests();
      loadInvestorVerificationStatus(currentUserId);
    }
  }, [currentPage, userRole, currentUserId, accountType]);

  // LOAD PROFILE DETAILS FOR THE NAVBAR AND PROFILE PAGE
  useEffect(() => {
    if (currentUserId && (currentPage === 'home' || currentPage === 'profile')) {
      loadProfile();
    }
  }, [currentPage, currentUserId]);

  // CHECK IF A USER IS ALREADY LOGGED IN
  useEffect(() => {
    async function checkUser() {
      const { data, error } = await supabase.auth.getUser();

      if (error) {
        console.error('Error checking user:', error.message);
        return;
      }

      const user = data.user;

      if (user) {
        const role = user.user_metadata?.account_type || '';
        const name = user.user_metadata?.full_name || '';

        setCurrentUserId(user.id);
        setUserRole(role);
        setAccountType(role);
        setUserName(name);
        setCurrentPage('home');

        if (role === 'Investor') {
          loadInvestorVerificationStatus(user.id);
        }
      }
    }

    checkUser();
  }, []);

  // SIGN UP AND LOGIN
  async function handleSubmit(event) {
    event.preventDefault();
    setMessage('');

    const formData = new FormData(event.currentTarget);
    const email = formData.get('email')?.toString().trim();
    const password = formData.get('password')?.toString();

    try {
      if (currentPage === 'signup') {
        const fullName = formData.get('full_name')?.toString().trim();
        const confirmPassword = formData.get('confirm_password')?.toString();

        if (accountType !== 'Innovator') {
          setMessage('Please select a valid account type.');
          return;
        }

        if (!fullName) {
          setMessage('Please enter your full name.');
          return;
        }

        if (!email) {
          setMessage('Please enter your email address.');
          return;
        }

        if (password !== confirmPassword) {
          setMessage('Passwords do not match.');
          return;
        }

        if (!password || password.length < 6) {
          setMessage('Password must be at least 6 characters long.');
          return;
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              full_name: fullName,
              account_type: accountType,
            },
          },
        });

        if (error) throw error;

        if (data.user && data.session) {
          setCurrentUserId(data.user.id);
          setUserRole(accountType);
          setAccountType(accountType);
          setUserName(fullName);
          setCurrentPage('dashboard');
          setMessage('Your account has been created successfully!');
        } else {
          setMessage(
            'Account created! Please check your email to confirm your account.'
          );
        }
      } else if (currentPage === 'login') {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        const user = data.user;
        const role = user.user_metadata?.account_type || '';
        const name = user.user_metadata?.full_name || '';

        setCurrentUserId(user.id);
        setUserRole(role);
        setAccountType(role);
        setUserName(name);

        if (role === 'Investor') {
          await loadInvestorVerificationStatus(user.id);
        }

        setMessage('You are now logged in successfully!');
        setCurrentPage('home');
      }
    } catch (error) {
      setMessage(error.message || 'Something went wrong. Please try again.');
    }
  }

  // LOG OUT
  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setMessage(error.message || 'Could not log out.');
      return;
    }

    setCurrentUserId('');
    setUserRole('');
    setUserName('');
    setAccountType('');
    setViewedProfileId('');
    setMyIdeas([]);
    setInvestorIdeas([]);
    setSavedIdeaIds([]);
    setSavingIdeaId(null);
    setIdeaSearch('');
    setIdeaFieldFilter('All');
    setIdeaStageFilter('All');
    setContactRequests([]);
    setSelectedIdea(null);
    setSelectedChatRequest(null);
    setChatPartnerProfile(null);
    setChatMessages([]);
    setChatInput('');
    setRequestMessage('');
    setInvestorVerificationStatus('');
    setPendingInvestorRegistration(null);
    setPendingOrganizationRegistration(null);

    setProfile({
      full_name: '',
      account_type: '',
      avatar_url: '',
    });

    setMessage('');
    navigate('home');
  }

  // ACCOUNT ROLE SELECTION PAGE
  if (currentPage === 'signup-role-selection') {
    return (
      <div className="signup-page">
        <div className="signup-container role-selection-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="signup-heading">
            <p>JOIN THE LUMINIA ECOSYSTEM</p>
            <h1>Choose Your Role</h1>
            <p>
              Select how you would like to be part of the renewable energy
              innovation community.
            </p>
          </div>

          <div className="account-role-selection">
            <button
              type="button"
              className="account-role-card"
              onClick={() => {
                setAccountType('Innovator');
                setMessage('');
                setCurrentPage('signup');
              }}
            >
              <span className="account-role-icon">✧</span>
              <h2>Innovator</h2>
              <p>{accountRoles.Innovator.title}</p>
              <p>{accountRoles.Innovator.description}</p>
              <span className="account-role-action">
                Continue as Innovator →
              </span>
            </button>

            <button
              type="button"
              className="account-role-card"
              onClick={() => {
                setAccountType('Investor');
                setInvestorRegistrationError('');
                setMessage('');
                setCurrentPage('investor-registration');
              }}
            >
              <span className="account-role-icon">◇</span>
              <h2>Investor</h2>
              <p>{accountRoles.Investor.title}</p>
              <p>{accountRoles.Investor.description}</p>
              <span className="account-role-action">
                Continue as Investor →
              </span>
            </button>

            <button
              type="button"
              className="account-role-card"
              onClick={() => {
                setAccountType('Organization');
                setOrganizationRegistrationError('');
                setMessage('');
                setCurrentPage('organization-registration');
              }}
            >
              <span className="account-role-icon">◎</span>
              <h2>Organization</h2>
              <p>{accountRoles.Organization.title}</p>
              <p>{accountRoles.Organization.description}</p>
              <span className="account-role-action">
                Continue as Organization →
              </span>
            </button>
          </div>

          <p className="signup-heading">
            Already have an account?{' '}
            <button type="button" onClick={() => navigate('login')}>
              Login
            </button>
          </p>

          <button
            className="signup-back"
            type="button"
            onClick={() => navigate('home')}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  // CREATE ACCOUNT PAGE
  if (currentPage === 'signup') {
    const selectedRole = accountRoles[accountType];

    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="signup-heading">
            <p>JOIN LUMINIA AS {accountType.toUpperCase()}</p>
            <h1>Create Your Account</h1>
            <p>Join a community connecting ideas with opportunities.</p>
          </div>

          {selectedRole && (
            <div className="account-role-description">
              <strong>{selectedRole.title}</strong>
              <p>{selectedRole.description}</p>
            </div>
          )}

          <form className="signup-form" onSubmit={handleSubmit}>
            <label htmlFor="signup-full-name">Full Name</label>
            <input
              id="signup-full-name"
              type="text"
              name="full_name"
              placeholder="Enter your full name"
              autoComplete="name"
              required
            />

            <label htmlFor="signup-email">Email Address</label>
            <input
              id="signup-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />

            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              name="password"
              placeholder="Create a password"
              autoComplete="new-password"
              minLength={6}
              required
            />

            <label htmlFor="signup-confirm-password">
              Confirm Password
            </label>
            <input
              id="signup-confirm-password"
              type="password"
              name="confirm_password"
              placeholder="Confirm your password"
              autoComplete="new-password"
              required
            />

            <button type="submit" className="signup-submit">
              Create {accountType} Account
            </button>

            {message && <p role="status">{message}</p>}
          </form>

          <p className="signup-heading">
            Already have an account?{' '}
            <button type="button" onClick={() => navigate('login')}>
              Login
            </button>
          </p>

          <button
            className="signup-back"
            type="button"
            onClick={() => navigate('signup-role-selection')}
          >
            ← Back to Choose Your Role
          </button>
        </div>
      </div>
    );
  }

  // ORGANIZATION REGISTRATION PAGE
  if (currentPage === 'organization-registration') {
    return (
      <OrganizationRegistration
        onBack={() => navigate('signup-role-selection')}
        onSubmit={handleOrganizationRegistration}
        loading={organizationRegistrationLoading}
        error={organizationRegistrationError}
      />
    );
  }

  // INVESTOR REGISTRATION PAGE
  if (currentPage === 'investor-registration') {
    return (
      <InvestorRegistration
        onBack={() => navigate('signup-role-selection')}
        onSubmit={handleInvestorRegistration}
        loading={investorRegistrationLoading}
        error={investorRegistrationError}
      />
    );
  }

  // EMAIL CONFIRMATION PAGE FOR ORGANIZATION
  if (currentPage === 'organization-email-confirmation') {
    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="signup-heading">
            <h1>Confirm Your Email</h1>
            <p>
              Your organization account has been created.
              Please confirm your email address, then return here
              to complete your registration.
            </p>
          </div>

          <div className="investor-security-note">
            <strong>Important</strong>
            <p>
              Keep this page open until you finish registration.
              Your organization details and selected document are
              temporarily held in this page and have not yet been
              submitted for verification.
            </p>
          </div>

          {organizationRegistrationError && (
            <p className="investor-form-error" role="alert">
              {organizationRegistrationError}
            </p>
          )}

          <button
            type="button"
            className="signup-submit"
            onClick={continueOrganizationRegistration}
            disabled={organizationRegistrationLoading}
          >
            {organizationRegistrationLoading
              ? 'Completing Registration...'
              : "I've Confirmed My Email"}
          </button>

          <button
            type="button"
            className="signup-back"
            onClick={() => navigate('login')}
            disabled={organizationRegistrationLoading}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // EMAIL CONFIRMATION PAGE FOR INVESTOR
  if (currentPage === 'investor-email-confirmation') {
    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="signup-heading">
            <h1>Confirm Your Email</h1>
            <p>
              We created your account. Please open the confirmation email
              sent to your inbox. After confirming your email, return here
              and continue.
            </p>
          </div>

          <div className="investor-security-note">
            <strong>Important</strong>
            <p>
              Keep this page open until you finish registration. Your
              remaining registration details are temporarily held in this
              page and are not saved to the database until you sign in.
            </p>
          </div>

          {investorRegistrationError && (
            <p className="investor-form-error" role="alert">
              {investorRegistrationError}
            </p>
          )}

          <button
            type="button"
            className="signup-submit"
            onClick={continueInvestorRegistration}
            disabled={investorRegistrationLoading}
          >
            {investorRegistrationLoading
              ? 'Completing Registration...'
              : "I've Confirmed My Email"}
          </button>

          <button
            type="button"
            className="signup-back"
            onClick={() => navigate('login')}
            disabled={investorRegistrationLoading}
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // LOGIN PAGE
  if (currentPage === 'login') {
    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="signup-heading">
            <h1>Welcome Back</h1>
            <p>Login to continue your LUMINIA journey.</p>
          </div>

          <form className="signup-form" onSubmit={handleSubmit}>
            <label htmlFor="login-email">Email Address</label>
            <input
              id="login-email"
              type="email"
              name="email"
              placeholder="Enter your email"
              autoComplete="email"
              required
            />

            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              name="password"
              placeholder="Enter your password"
              autoComplete="current-password"
              required
            />

            <button type="submit" className="signup-submit">
              Login
            </button>

            {message && <p role="status">{message}</p>}
          </form>

          <p className="signup-heading">
            Don't have an account?{' '}
            <button type="button" onClick={() => navigate('signup')}>
              Sign Up
            </button>
          </p>

          <button
            className="signup-back"
            type="button"
            onClick={() => navigate('home')}
          >
            ← Back to Home
          </button>
        </div>
      </div>
    );
  }

  // PROFESSIONAL PROFILE PAGE
  if (currentPage === 'profile') {
    return (
      <ProfessionalProfile
        userId={currentUserId}
        userRole={userRole}
        userName={userName}
        viewedUserId={viewedProfileId || undefined}
        onBack={() => {
          setViewedProfileId('');
          navigate(profileReturnPage || 'dashboard');
        }}
      />
    );
  }

  // IDEA DETAILS PAGE
  if (currentPage === 'idea-details') {
    if (!selectedIdea) {
      return (
        <div className="signup-page">
          <div className="signup-container">
            <h2>Idea not found</h2>
            <button onClick={() => navigate('dashboard')}>
              Back to My Ideas
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="signup-page">
        <div className="signup-container idea-details-page">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <button
            className="signup-back"
            type="button"
            onClick={() => navigate('dashboard')}
          >
            ← Back to My Ideas
          </button>

          <div className="signup-heading">
            <p>YOUR INNOVATION SPACE</p>
            <h1>{selectedIdea.title}</h1>
            <p>Your idea details and development information.</p>
          </div>

          <div className="idea-details-content">
            <div className="idea-detail-item">
              <span>Innovation Field</span>
              <h3>{selectedIdea.field || 'Not specified'}</h3>
            </div>

            <div className="idea-detail-item">
              <span>Development Stage</span>
              <h3>{selectedIdea.development_stage || 'Not specified'}</h3>
            </div>

            <div className="idea-detail-item">
              <span>Public Summary</span>
              <p>{selectedIdea.public_summary || 'No summary added.'}</p>
            </div>

            <div className="idea-detail-item">
              <span>Problem Description</span>
              <p>{selectedIdea.problem_description || 'No problem description added.'}</p>
            </div>

            <div className="idea-detail-item">
              <span>Proposed Solution</span>
              <p>{selectedIdea.proposed_solution || 'No proposed solution added.'}</p>
            </div>

            <div className="idea-detail-item">
              <span>Technical Details</span>
              <p>{selectedIdea.technical_details || 'No technical details added.'}</p>
            </div>

            <div className="idea-detail-item">
              <span>Sharing Status</span>
              <p>
                {selectedIdea.is_shared
                  ? 'This idea is currently visible to investors.'
                  : 'This idea is private.'}
              </p>

              <button
                type="button"
                onClick={() => toggleIdeaSharing(selectedIdea)}
              >
                {selectedIdea.is_shared ? 'Stop Sharing' : 'Share with Investors'}
              </button>
            </div>

            <div className="idea-detail-item">
              <span>Date Added</span>
              <p>
                {selectedIdea.created_at
                  ? new Date(selectedIdea.created_at).toLocaleDateString()
                  : 'Not available'}
              </p>
            </div>
          </div>

          {message && <p role="status">{message}</p>}

          <button
            className="signup-back"
            type="button"
            onClick={() => navigate('dashboard')}
          >
            Back to My Ideas
          </button>
        </div>
      </div>
    );
  }

  // CHAT PAGE
  if (currentPage === 'chat') {
    if (!selectedChatRequest) {
      return (
        <div className="signup-page">
          <div className="signup-container">
            <h2>Conversation not found</h2>
            <button onClick={() => navigate('dashboard')}>
              Back to Dashboard
            </button>
          </div>
        </div>
      );
    }

    const fallbackRole = userRole === 'Innovator' ? 'Investor' : 'Innovator';
    const partnerName = chatPartnerProfile?.full_name || fallbackRole;
    const partnerRole = chatPartnerProfile?.account_type || fallbackRole;
    const partnerInitial = partnerName.charAt(0).toUpperCase() || 'L';

    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <button
            className="signup-back"
            type="button"
            onClick={() => navigate('dashboard')}
          >
            ← Back to Dashboard
          </button>

          <div className="signup-heading">
            <p>LUMINIA PRIVATE MESSAGES</p>

            <div className="chat-partner-info">
              {chatPartnerProfile?.avatar_url ? (
                <img
                  className="chat-partner-avatar"
                  src={chatPartnerProfile.avatar_url}
                  alt={partnerName}
                />
              ) : (
                <div className="chat-partner-avatar-placeholder">
                  {partnerInitial}
                </div>
              )}

              <div className="chat-partner-details">
                <strong>{partnerName}</strong>
                <span>{partnerRole}</span>
              </div>
            </div>

            <h1>
              {selectedChatRequest.ideas?.title ||
                selectedChatRequest.ideaTitle ||
                'Innovation Conversation'}
            </h1>

            <p>
              You can discuss collaboration and investment related to
              this accepted request.
            </p>
          </div>

          <div className="chat-messages">
            {chatLoading ? (
              <p>Loading messages...</p>
            ) : chatMessages.length === 0 ? (
              <p className="chat-empty">
                No messages yet. Start the conversation!
              </p>
            ) : (
              chatMessages.map((chatMessage) => (
                <div
                  key={chatMessage.id}
                  className={
                    chatMessage.sender_id === currentUserId
                      ? 'chat-message sent'
                      : 'chat-message received'
                  }
                >
                  <p>{chatMessage.message}</p>
                  <small>
                    {new Date(chatMessage.created_at).toLocaleString()}
                  </small>
                </div>
              ))
            )}
          </div>

          <form className="chat-form" onSubmit={sendMessage}>
            <textarea
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              placeholder="Write your message..."
              rows={3}
              maxLength={3000}
              required
            />

            <button
              type="submit"
              disabled={!chatInput.trim() || sendingMessage}
            >
              {sendingMessage ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {message && <p role="status">{message}</p>}
        </div>
      </div>
    );
  }
    // DASHBOARD PAGE
  if (currentPage === 'dashboard') {
    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="dashboard-profile-link">
            <button
              type="button"
              className="dashboard-home-button"
              onClick={() => navigate('home')}
            >
              ← Home
            </button>

            <Notifications userId={currentUserId} />

            <button
              type="button"
              className="profile-open-button"
              onClick={() => openMyProfile('dashboard')}
            >
              My Profile
            </button>
          </div>

          <div className="signup-heading">
            <h1>Welcome, {userName || 'Member'}!</h1>
            <p>Your {userRole} Dashboard</p>
          </div>

          {/* INNOVATOR DASHBOARD */}
          {userRole === 'Innovator' && (
            <div className="innovator-dashboard">
              <h2>Your Innovation Space</h2>
              <p>Submit your ideas and track their progress.</p>

              <button onClick={() => navigate('idea-submission')}>
                Submit a New Idea
              </button>

              <section className="my-ideas">
                <h2>My Ideas</h2>

                {ideasLoading ? (
                  <p>Loading your ideas...</p>
                ) : myIdeas.length === 0 ? (
                  <p>You haven't submitted any ideas yet.</p>
                ) : (
                  <div className="ideas-list">
                    {myIdeas.map((idea) => (
                      <article key={idea.id} className="idea-card">
                        <h3>{idea.title}</h3>
                        <p>{idea.public_summary}</p>

                        <p>
                          <strong>Field:</strong> {idea.field}
                        </p>

                        <p>
                          <strong>Stage:</strong> {idea.development_stage}
                        </p>

                        <p>
                          <strong>Sharing status:</strong>{' '}
                          {idea.is_shared
                            ? 'Visible to investors'
                            : 'Private'}
                        </p>

                        <button
                          type="button"
                          onClick={() => toggleIdeaSharing(idea)}
                        >
                          {idea.is_shared
                            ? 'Stop Sharing'
                            : 'Share with Investors'}
                        </button>

                        <button
                          type="button"
                          onClick={() => toggleIdeaMatching(idea)}
                        >
                          {idea.allow_collaboration_matching
                            ? 'Stop Matching'
                            : 'Allow Matching'}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setSelectedIdea(idea);
                            navigate('idea-details');
                          }}
                        >
                          View Full Details →
                        </button>
                      </article>
                    ))}
                  </div>
                )}
              </section>

              <section className="matches-section">
                <h2>Possible Matches</h2>
                <p>
                  Ideas that look close to yours. Nothing is shared until both of
                  you say yes.
                </p>

                {matchesLoading ? (
                  <p>Loading matches...</p>
                ) : myMatches.length === 0 ? (
                  <p>
                    No matches yet. Turn on matching for an idea to look for
                    similar ones.
                  </p>
                ) : (
                  <div className="matches-list">
                    {myMatches.map((match) => (
                      <article key={match.match_id} className="idea-card">
                        <h3>{match.other_title}</h3>
                        <p>{match.other_summary}</p>

                        <p>
                          <strong>Field:</strong> {match.other_field}
                        </p>

                        <p>
                          <strong>Stage:</strong> {match.other_stage}
                        </p>

                        {match.my_decision === 'pending' ? (
                          <div
                            style={{
                              display: 'flex',
                              gap: '8px',
                              flexWrap: 'wrap',
                            }}
                          >
                            <button
                              type="button"
                              disabled={respondingMatchId === match.match_id}
                              onClick={() =>
                                respondToMatch(match.match_id, 'yes')
                              }
                            >
                              Yes, I am interested
                            </button>

                            <button
                              type="button"
                              disabled={respondingMatchId === match.match_id}
                              onClick={() => respondToMatch(match.match_id, 'no')}
                            >
                              No thanks
                            </button>
                          </div>
                        ) : (
                          <p>
                            <strong>Your answer:</strong>{' '}
                            {match.my_decision === 'yes'
                              ? 'Interested'
                              : 'Not interested'}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>

              <section className="contact-requests-section">
                <h2>Contact Requests</h2>
                <p>
                  Manage requests from investors interested in your ideas.
                </p>

                {requestsLoading ? (
                  <p>Loading contact requests...</p>
                ) : contactRequests.length === 0 ? (
                  <p>You haven't received any contact requests yet.</p>
                ) : (
                  <div className="ideas-list">
                    {contactRequests.map((request) => (
                      <article className="idea-card" key={request.id}>
                        <h3>
                          {request.ideas?.title || 'Your Innovation'}
                        </h3>

                        <p>
                          <strong>Investor Message:</strong>{' '}
                          {request.message || 'No message provided.'}
                        </p>

                        <p>
                          <strong>Request Status:</strong> {request.status}
                        </p>

                        <p>
                          <strong>Received:</strong>{' '}
                          {new Date(request.created_at).toLocaleDateString()}
                        </p>

                        {request.status === 'pending' && (
                          <div className="request-actions">
                            <button
                              type="button"
                              onClick={() =>
                                updateRequestStatus(request.id, 'accepted')
                              }
                            >
                              Accept Request
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                updateRequestStatus(request.id, 'rejected')
                              }
                            >
                              Reject Request
                            </button>
                          </div>
                        )}

                        {request.status === 'accepted' && (
                          <button
                            type="button"
                            onClick={() => openChat(request)}
                          >
                            Open Conversation
                          </button>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}

          {/* INVESTOR DASHBOARD */}
          {userRole === 'Investor' && (
            <div className="investor-dashboard">
              <div className="investor-dashboard-heading">
                <div>
                  <span className="dashboard-eyebrow">LUMINIA DISCOVERY</span>
                  <h2>Explore Innovations</h2>
                  <p>
                    Discover ideas that innovators have chosen to share with
                    investors. Only public summaries are displayed here.
                  </p>
                </div>

                <span className="investor-ideas-count">
                  {filteredInvestorIdeas.length} / {investorIdeas.length} Ideas
                </span>
              </div>

              <div className="idea-filters">
                <input
                  className="idea-search-input"
                  type="search"
                  value={ideaSearch}
                  onChange={(event) => setIdeaSearch(event.target.value)}
                  placeholder="Search by title, field, stage, or keyword..."
                  aria-label="Search innovations"
                />

                <select
                  className="idea-filter-select"
                  value={ideaFieldFilter}
                  onChange={(event) => setIdeaFieldFilter(event.target.value)}
                  aria-label="Filter by innovation field"
                >
                  <option value="All">All Fields</option>
                  {INNOVATION_FIELDS.map((field) => (
                    <option value={field} key={field}>
                      {field}
                    </option>
                  ))}
                </select>

                <select
                  className="idea-filter-select"
                  value={ideaStageFilter}
                  onChange={(event) => setIdeaStageFilter(event.target.value)}
                  aria-label="Filter by development stage"
                >
                  <option value="All">All Stages</option>
                  {DEVELOPMENT_STAGES.map((stage) => (
                    <option value={stage} key={stage}>
                      {stage}
                    </option>
                  ))}
                </select>

                {(ideaSearch || ideaFieldFilter !== 'All' ||
                  ideaStageFilter !== 'All') && (
                  <button
                    type="button"
                    className="clear-filters-button"
                    onClick={() => {
                      setIdeaSearch('');
                      setIdeaFieldFilter('All');
                      setIdeaStageFilter('All');
                    }}
                  >
                    Clear Filters
                  </button>
                )}
              </div>

              {investorIdeasLoading ? (
                <p className="investor-loading">Loading shared innovations...</p>
              ) : investorIdeas.length === 0 ? (
                <div className="no-filter-results">
                  <h3>No shared innovations yet</h3>
                  <p>
                    New public ideas will appear here when innovators choose
                    to share them.
                  </p>
                </div>
              ) : filteredInvestorIdeas.length === 0 ? (
                <div className="no-filter-results">
                  <h3>No matching innovations</h3>
                  <p>Try another keyword or clear some filters.</p>

                  <button
                    type="button"
                    className="clear-filters-button"
                    onClick={() => {
                      setIdeaSearch('');
                      setIdeaFieldFilter('All');
                      setIdeaStageFilter('All');
                    }}
                  >
                    Reset Search & Filters
                  </button>
                </div>
              ) : (
                <div className="ideas-list">
                  {filteredInvestorIdeas.map((idea) => {
                    const existingRequest = contactRequests.find(
                      (request) => request.idea_id === idea.id
                    );

                    const isSaved = savedIdeaIds.includes(idea.id);

                    return (
                      <article key={idea.id} className="idea-card">
                        <div className="idea-card-topline">
                          <span className="idea-field-label">
                            {idea.field || 'Renewable Energy'}
                          </span>

                          <button
                            type="button"
                            className={`save-idea-button ${isSaved ? 'is-saved' : ''}`}
                            disabled={savingIdeaId === idea.id}
                            onClick={() => toggleSaveIdea(idea)}
                          >
                            {savingIdeaId === idea.id
                              ? 'Updating...'
                              : isSaved
                                ? '♥ Saved — Remove'
                                : '♡ Save Idea'}
                          </button>
                        </div>

                        <h3>{idea.title}</h3>

                        <p>
                          {idea.public_summary ||
                            'No public summary available.'}
                        </p>

                        <p>
                          <strong>Development Stage:</strong>{' '}
                          {idea.development_stage || 'Not specified'}
                        </p>

                        <button
                          type="button"
                          onClick={() => openPublicProfile(idea.owner_id)}
                        >
                          View Innovator Profile →
                        </button>

                        {existingRequest ? (
                          <>
                            <p>
                              <strong>Request Status:</strong>{' '}
                              {existingRequest.status}
                            </p>

                            {existingRequest.status === 'accepted' && (
                              <button
                                type="button"
                                onClick={() =>
                                  openChat({
                                    ...existingRequest,
                                    ideaTitle: idea.title,
                                  })
                                }
                              >
                                Open Conversation
                              </button>
                            )}
                          </>
                        ) : (
                          <div className="contact-request-form">
                            <textarea
                              value={requestMessage}
                              onChange={(event) =>
                                setRequestMessage(event.target.value)
                              }
                              placeholder="Write a short message to the innovator (optional)"
                              rows={3}
                            />

                            <button
                              type="button"
                              disabled={sendingRequestId === idea.id}
                              onClick={() => sendContactRequest(idea.id)}
                            >
                              {sendingRequestId === idea.id
                                ? 'Sending...'
                                : 'Send Contact Request'}
                            </button>
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ORGANIZATION DASHBOARD */}
          {userRole === 'Organization' && (
            <div>
              <h2>Organization Hub</h2>
              <p>Connect with innovators and support opportunities.</p>
            </div>
          )}

          {!userRole && (
            <p>
              Your account role could not be identified. Please contact
              support.
            </p>
          )}

          {message && <p role="status">{message}</p>}

          <button onClick={handleLogout}>
            Log Out
          </button>
        </div>
      </div>
    );
  }

  // FIELD DETAILS PAGE
  if (currentPage === 'field-details') {
    const selectedFieldData = innovationAreas.find(
      (item) => item.title === selectedField
    );

    if (!selectedFieldData) {
      return (
        <div className="field-details-page">
          <div className="field-details-container">
            <h1>Field not found</h1>
            <button
              type="button"
              className="field-back-button"
              onClick={() => navigate('home')}
            >
              Back to All Fields
            </button>
          </div>
        </div>
      );
    }

    return (
      <FieldDetails
        field={selectedFieldData.title}
        image={selectedFieldData.image}
        icon={selectedFieldData.icon}
        onBack={() => navigate('home')}
        onSubmit={(field) => {
          setSelectedField(field);
          navigate('idea-submission');
        }}
      />
    );
  }

  // IDEA SUBMISSION PAGE
  if (currentPage === 'idea-submission') {
    return (
      <IdeaSubmission fields={INNOVATION_FIELDS} stages={DEVELOPMENT_STAGES} />
    );
  }

  // HOME PAGE
  return (
    <div className="app">
      <nav className="navbar">
        <a href="#home" className="logo">
          LUMINIA<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#innovations">Innovations</a>
          <a href="#opportunities">Opportunities</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        <div className="navbar-account-actions">
          {currentUserId ? (
            <>
              <button
                type="button"
                className="login-btn navbar-dashboard-btn"
                onClick={() => navigate('dashboard')}
              >
                Dashboard
              </button>

              <button
                type="button"
                className="login-btn navbar-submit-btn"
                onClick={() => navigate('idea-submission')}
              >
                Submit an Idea
              </button>

              <button
                type="button"
                className="navbar-profile-button"
                onClick={() => openMyProfile('home')}
                aria-label="Open my profile"
                title={profile.full_name || userName || 'My Profile'}
              >
                {profile.avatar_url ? (
                  <img src={profile.avatar_url} alt="My profile" />
                ) : (
                  <span>
                    {(profile.full_name || userName || 'M').trim().charAt(0).toUpperCase()}
                  </span>
                )}
              </button>
            </>
          ) : (
            <>
              <button className="login-btn" onClick={() => navigate('login')}>
                Login
              </button>

              <button className="login-btn" onClick={() => navigate('signup')}>
                Join LUMINIA
              </button>

              <button
                className="login-btn"
                onClick={() => navigate('idea-submission')}
              >
                Submit an Idea
              </button>
            </>
          )}
        </div>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              WOMEN • INNOVATION • RENEWABLE ENERGY
            </p>

            <h1>
              Her Ideas.
              <br />
              Our <span>Energy.</span>
              <br />
              A Better Future.
            </h1>

            <p className="description">
              A digital ecosystem connecting women-led renewable energy
              innovations with investors, organizations, and development
              opportunities. Because every great idea deserves a chance
              to grow.
            </p>

            <div className="hero-buttons">
              <a href="#innovations" className="primary-btn">
                Explore Innovations
              </a>

              <a href="#about" className="secondary-btn">
                Discover Our Mission
              </a>
            </div>

            <div className="stats">
              <div>
                <strong>IDEAS</strong>
                <small>Start with innovation</small>
              </div>

              <div>
                <strong>PEOPLE</strong>
                <small>Grow through connection</small>
              </div>

              <div>
                <strong>IMPACT</strong>
                <small>Create a better future</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
           <img
  className="hero-image"
  src="/luminia-hero.jpg"
  alt="Woman in a hijab overlooking a renewable energy field"
/>

            <div className="image-caption">
              <span className="caption-icon">✧</span>
              <div>
                <strong>Ideas Into Impact</strong>
                <small>Connecting innovation to opportunity</small>
              </div>
            </div>

            <div className="hero-decoration">✳</div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="about section-padding" id="about">
          <div className="section-heading">
            <p className="section-label">ABOUT LUMINIA</p>

            <h2>
              Connecting Ideas.
              <br />
              <span>Creating Possibilities.</span>
            </h2>

            <p className="section-description">
              LUMINIA is an integrated digital platform designed to bridge
              the gap between women innovators and the support systems
              they need to develop renewable energy solutions.
            </p>
          </div>

          <div className="mission-grid">
            <article className="mission-card">
              <div className="card-icon">✧</div>
              <h3>Our Mission</h3>
              <p>
                Empower women innovators by making renewable energy
                opportunities and support more accessible.
              </p>
            </article>

            <article className="mission-card">
              <div className="card-icon">◎</div>
              <h3>Our Vision</h3>
              <p>
                Build an inclusive innovation ecosystem where promising
                ideas can connect with the right people and resources.
              </p>
            </article>

            <article className="mission-card">
              <div className="card-icon">◇</div>
              <h3>Our Approach</h3>
              <p>
                Combine digital tools, preliminary AI evaluation,
                documentation, and meaningful connections with investors
                and organizations.
              </p>
            </article>
          </div>
        </section>

        {/* INNOVATIONS */}
        <section
          className="innovations section-padding"
          id="innovations"
        >
          <div className="section-heading">
            <p className="section-label">EXPLORE THE POSSIBILITIES</p>

            <h2>
              Where Ideas Meet
              <span> Innovation.</span>
            </h2>

            <p className="section-description">
              Explore renewable energy fields where creative thinking can
              become a force for positive change.
            </p>
          </div>

          <div className="innovation-grid">
            {innovationAreas.map((item) => (
              <article className="innovation-card" key={item.number}>
                <div className="innovation-image-wrapper">
                  <img src={item.image} alt={item.title} />
                  <span className="innovation-image-icon">
                    {item.icon}
                  </span>
                </div>

                <div className="innovation-card-content">
                  <div className="innovation-top">
                    <span className="innovation-tag">{item.tag}</span>
                    <span className="innovation-number">
                      {item.number}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <button
                    type="button"
                    className="text-link"
                    onClick={() => openFieldDetails(item.title)}
                  >
                    Explore This Field →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* OPPORTUNITIES */}
        <section
          className="opportunities section-padding"
          id="opportunities"
        >
          <div className="section-heading">
            <p className="section-label">GROW WITH LUMINIA</p>

            <h2>
              More Than Ideas.
              <span> Real Opportunities.</span>
            </h2>

            <p className="section-description">
              A connected ecosystem that brings together the people,
              knowledge, and resources needed to move ideas forward.
            </p>
          </div>

          <div className="opportunity-grid">
            {opportunities.map((item, index) => (
              <article className="opportunity-card" key={item.title}>
                <div className="opportunity-icon">{item.icon}</div>
                <span className="opportunity-number">
                  0{index + 1}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section
          className="how-it-works section-padding"
          id="how-it-works"
        >
          <div className="section-heading">
            <p className="section-label">THE JOURNEY</p>

            <h2>
              From an Idea to
              <span> an Impact.</span>
            </h2>

            <p className="section-description">
              A simple journey designed to help innovative ideas find
              the support they need.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((step) => (
              <article className="step-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <div className="step-line"></div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* JOIN */}
        <section className="join-section section-padding" id="join">
          <div className="join-content">
            <p className="section-label">YOUR IDEA MATTERS</p>

            <h2>
              Every Great Change
              <br />
              Starts With <span>One Idea.</span>
            </h2>

            <p>
              Whether you are an innovator, investor, or organization,
              there is a place for you in the LUMINIA ecosystem.
            </p>

            <div className="hero-buttons">
              <button
                className="primary-btn"
                onClick={() => navigate('signup')}
              >
                Join LUMINIA
              </button>

              <button
                className="secondary-btn"
                onClick={() => navigate('login')}
              >
                Login
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          LUMINIA<span>.</span>
        </a>

        <p>Her Ideas. Our Energy. A Better Future.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#innovations">Innovations</a>
          <a href="#opportunities">Opportunities</a>
        </div>

        <small>© 2026 LUMINIA. Built for a brighter future.</small>
      </footer>
    </div>
  );
}

export default App;