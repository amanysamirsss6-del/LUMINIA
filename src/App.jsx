
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import './App.css';
import IdeaSubmission from './IdeaSubmission';
import ProfessionalProfile from './ProfessionalProfile';
import Notifications from './Notifications';
import FieldDetails from './FieldDetails';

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
    image:
      'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=900',
    description:
      'Discover innovative solar energy ideas and connect with people who can help bring them to life.',
    icon: '☀️',
  },
  {
    title: 'Wind Energy',
    tag: 'RENEWABLE POWER',
    number: '02',
    image:
      'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=900',
    description:
      'Explore wind energy innovations and build collaborations for a more sustainable future.',
    icon: '🌬️',
  },
  {
    title: 'Hydropower',
    tag: 'WATER ENERGY',
    number: '03',
    image:
      'https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=900',
    description:
      'Explore innovative technologies that transform the power of flowing water into clean electricity.',
    icon: '💧',
  },
  {
    title: 'Biomass Energy',
    tag: 'BIOENERGY',
    number: '04',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=900',
    description:
      'Discover ways to convert organic materials into useful and sustainable energy.',
    icon: '🌿',
  },
  {
    title: 'Geothermal Energy',
    tag: 'EARTH POWER',
    number: '05',
    image:
      'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=900',
    description:
      'Explore technologies that use the natural heat beneath the Earth for clean energy.',
    icon: '🌋',
  },
  {
    title: 'Hydrogen Energy',
    tag: 'FUTURE FUEL',
    number: '06',
    image:
      'https://images.unsplash.com/photo-1516937941344-00b4e0337589?w=900',
    description:
      'Discover innovative hydrogen technologies and their potential in the clean energy transition.',
    icon: '⚡',
  },
  {
    title: 'Ocean Energy',
    tag: 'BLUE ENERGY',
    number: '07',
    image:
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=900',
    description:
      'Explore solutions that capture energy from ocean waves, tides, and marine resources.',
    icon: '🌊',
  },
  {
    title: 'Energy Storage',
    tag: 'ENERGY SYSTEMS',
    number: '08',
    image:
      'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900',
    description:
      'Discover technologies that store renewable electricity and make energy more reliable.',
    icon: '🔋',
  },
  {
    title: 'Smart Grids',
    tag: 'SMART TECHNOLOGY',
    number: '09',
    image:
      'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900',
    description:
      'Explore intelligent electricity networks that improve energy distribution and management.',
    icon: '🔌',
  },
  {
    title: 'Energy Efficiency',
    tag: 'SMART CONSUMPTION',
    number: '10',
    image:
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900',
    description:
      'Discover ideas that reduce energy waste and improve the efficiency of everyday systems.',
    icon: '💡',
  },
  {
    title: 'Waste-to-Energy',
    tag: 'CIRCULAR ENERGY',
    number: '11',
    image:
      'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=900',
    description:
      'Explore innovative solutions that transform waste materials into useful energy resources.',
    icon: '♻️',
  },
  {
    title: 'Hybrid Renewable Systems',
    tag: 'INTEGRATED ENERGY',
    number: '12',
    image:
      'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=900',
    description:
      'Discover integrated systems that combine renewable energy sources for better performance.',
    icon: '🌍',
  },
];

const opportunities = [
  {
    icon: '✧',
    title: 'Investment',
    description:
      'Connect promising ideas with investors interested in renewable energy.',
  },
  {
    icon: '◎',
    title: 'Organizational Support',
    description:
      'Discover incubation programs, training, grants, and institutional support.',
  },
  {
    icon: '↗',
    title: 'Collaboration',
    description:
      'Build partnerships between innovators, investors, and organizations.',
  },
  {
    icon: '◇',
    title: 'Development',
    description:
      'Find resources and opportunities to move renewable energy ideas forward.',
  },
];

const steps = [
  {
    number: '01',
    title: 'Share Your Idea',
    description:
      'Submit your renewable energy innovation to the platform.',
  },
  {
    number: '02',
    title: 'Evaluate & Develop',
    description:
      'Receive preliminary AI-assisted evaluation and guidance.',
  },
  {
    number: '03',
    title: 'Connect',
    description:
      'Discover investors and organizations that match your innovation.',
  },
  {
    number: '04',
    title: 'Make an Impact',
    description:
      'Move your idea toward real-world implementation.',
  },
];

const accountRoles = {
  Innovator: {
    title: 'For women with renewable energy ideas',
    description:
      'Submit and manage your ideas, receive preliminary AI-assisted evaluation, track their progress, and decide when to share confidential details or discuss collaboration and licensing.',
  },
  Investor: {
    title: 'For individuals or entities interested in investing',
    description:
      'Explore public idea summaries, discover innovations by field and development stage, and send collaboration or investment requests. Confidential details require the innovator’s permission.',
  },
  Organization: {
    title: 'For companies, universities, and support institutions',
    description:
      'Publish incubation programs, training, grants, competitions, and other opportunities. Discover relevant public ideas and request collaboration with their innovators.',
  },
};

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedField, setSelectedField] = useState('');
  const [accountType, setAccountType] = useState('');
  const [message, setMessage] = useState('');
  const [userRole, setUserRole] = useState('');
  const [userName, setUserName] = useState('');
  const [currentUserId, setCurrentUserId] = useState('');

  // PUBLIC PROFILE STATE
  const [viewedProfileId, setViewedProfileId] = useState('');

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

  // FILTER INVESTOR IDEAS
  const filteredInvestorIdeas = investorIdeas.filter((idea) => {
    const search = ideaSearch.trim().toLowerCase();

    const searchableText = [
      idea.title,
      idea.public_summary,
      idea.field,
      idea.development_stage,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const matchesSearch =
      !search || searchableText.includes(search);

    const matchesField =
      ideaFieldFilter === 'All' ||
      idea.field === ideaFieldFilter;

    const matchesStage =
      ideaStageFilter === 'All' ||
      idea.development_stage === ideaStageFilter;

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

  function navigate(page) {
    setMessage('');
    setCurrentPage(page);
  }
function openFieldDetails(fieldTitle) {
  setSelectedField(fieldTitle);
  setMessage('');
  setCurrentPage('field-details');
}
  // OPEN A PUBLIC INNOVATOR PROFILE
  function openPublicProfile(profileId) {
    if (!profileId) {
      setMessage('Could not identify this innovator.');
      return;
    }

    setViewedProfileId(profileId);
    setMessage('');
    setCurrentPage('profile');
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
        full_name:
          data?.full_name || user.user_metadata?.full_name || '',
        account_type:
          data?.account_type || user.user_metadata?.account_type || '',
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

      const fileExtension =
        file.name.split('.').pop()?.toLowerCase() || 'jpg';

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
      setMessage(
        error.message || 'Could not upload your profile picture.'
      );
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
    } catch (error) {
      console.error('Error loading ideas:', error.message);
      setMyIdeas([]);
      setMessage('Could not load your ideas. Please try again.');
    } finally {
      setIdeasLoading(false);
    }
  }

  // LOAD PUBLIC IDEAS WITH THEIR INNOVATOR IDS
  async function loadInvestorIdeas() {
    setInvestorIdeasLoading(true);

    try {
      const { data, error } = await supabase
        .from('public_profile_ideas')
        .select(
          'id, owner_id, title, field, public_summary, development_stage, created_at'
        )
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

  // LOAD THE INVESTOR'S SAVED IDEAS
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

        setSavedIdeaIds((previous) =>
          previous.filter((id) => id !== idea.id)
        );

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

  // LOAD CONTACT REQUESTS BASED ON ACCOUNT ROLE
  async function loadContactRequests() {
    setRequestsLoading(true);

    try {
      let query;

      if (userRole === 'Innovator') {
        query = supabase
          .from('contact_requests')
          .select(`
            id,
            idea_id,
            investor_id,
            message,
            status,
            created_at,
            ideas (title)
          `)
          .order('created_at', { ascending: false });
      } else if (userRole === 'Investor') {
        query = supabase
          .from('contact_requests')
          .select('id, idea_id, status, created_at')
          .order('created_at', { ascending: false });
      } else {
        setContactRequests([]);
        setRequestsLoading(false);
        return;
      }

      const { data, error } = await query;

      if (error) throw error;

      setContactRequests(data || []);
    } catch (error) {
      console.error('Error loading contact requests:', error.message);
      setContactRequests([]);
      setMessage('Could not load contact requests.');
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
          item.id === idea.id
            ? { ...item, is_shared: nextValue }
            : item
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

  // SEND A CONTACT REQUEST
  async function sendContactRequest(ideaId) {
    if (sendingRequestId) return;

    setSendingRequestId(ideaId);
    setMessage('');

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;
      if (!user) throw new Error('Please log in again.');

      const { error } = await supabase
        .from('contact_requests')
        .insert({
          idea_id: ideaId,
          investor_id: user.id,
          message: requestMessage.trim() || null,
        });

      if (error) throw error;

      setRequestMessage('');
      setMessage('Your contact request has been sent successfully!');

      await loadContactRequests();
    } catch (error) {
      console.error('Error sending request:', error.message);
      setMessage(error.message || 'Could not send your request.');
    } finally {
      setSendingRequestId(null);
    }
  }

  // ACCEPT OR REJECT A CONTACT REQUEST
  async function updateRequestStatus(requestId, newStatus) {
    if (!['accepted', 'rejected'].includes(newStatus)) return;

    try {
      const { error } = await supabase
        .from('contact_requests')
        .update({ status: newStatus })
        .eq('id', requestId)
        .eq('status', 'pending');

      if (error) throw error;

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

  // LOAD MESSAGES FOR ONE ACCEPTED REQUEST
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
    if (currentPage !== 'chat' || !selectedChatRequest?.id) {
      return;
    }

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
              (a, b) =>
                new Date(a.created_at) - new Date(b.created_at)
            );
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentPage, selectedChatRequest?.id]);

  // OPEN CHAT AND LOAD THE OTHER PARTICIPANT'S PROFILE
  async function openChat(request) {
    if (request.status !== 'accepted') {
      setMessage(
        'Chat is available only after the request is accepted.'
      );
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

    if (!cleanMessage || !selectedChatRequest || sendingMessage) {
      return;
    }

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

  // LOAD DASHBOARD DATA ACCORDING TO ACCOUNT ROLE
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
    }
  }, [currentPage, userRole, currentUserId]);

  // LOAD PROFILE WHEN PROFILE PAGE OPENS
  useEffect(() => {
    if (currentPage === 'profile') {
      loadProfile();
    }
  }, [currentPage]);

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
        setUserName(name);
        setCurrentPage('dashboard');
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

        const confirmPassword = formData
          .get('confirm_password')
          ?.toString();

        if (!accountType) {
          setMessage('Please select an account type.');
          return;
        }

        if (password !== confirmPassword) {
          setMessage('Passwords do not match.');
          return;
        }

        if (!password || password.length < 6) {
          setMessage(
            'Password must be at least 6 characters long.'
          );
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
          setUserName(fullName || '');
          setCurrentPage('dashboard');
          setMessage('Your account has been created successfully!');
        } else {
          setMessage(
            'Account created! Please check your email to confirm your account.'
          );
        }
      } else if (currentPage === 'login') {
        const { data, error } =
          await supabase.auth.signInWithPassword({
            email,
            password,
          });

        if (error) throw error;

        const user = data.user;
        const role = user.user_metadata?.account_type || '';
        const name = user.user_metadata?.full_name || '';

        setCurrentUserId(user.id);
        setUserRole(role);
        setUserName(name);
        setMessage('You are now logged in successfully!');
        setCurrentPage('dashboard');
      }
    } catch (error) {
      setMessage(
        error.message || 'Something went wrong. Please try again.'
      );
    }
  }

  // LOG OUT
  async function handleLogout() {
    await supabase.auth.signOut();

    setCurrentUserId('');
    setUserRole('');
    setUserName('');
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
    setAccountType('');

    setProfile({
      full_name: '',
      account_type: '',
      avatar_url: '',
    });

    setMessage('');
    navigate('home');
  }

  // CREATE ACCOUNT PAGE
  if (currentPage === 'signup') {
    return (
      <div className="signup-page">
        <div className="signup-container">
          <div className="signup-logo">
            LUMINIA<span>.</span>
          </div>

          <div className="signup-heading">
            <h1>Create Your Account</h1>
            <p>
              Join a community connecting ideas with opportunities.
            </p>
          </div>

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

            <label htmlFor="account-type">I want to join as</label>
            <select
              id="account-type"
              name="account_type"
              value={accountType}
              onChange={(event) =>
                setAccountType(event.target.value)
              }
              required
            >
              <option value="">Select your account type</option>
              <option value="Innovator">Innovator</option>
              <option value="Investor">Investor</option>
              <option value="Organization">Organization</option>
            </select>

            {accountType && (
              <div
                className="account-role-description"
                aria-live="polite"
              >
                <strong>{accountRoles[accountType].title}</strong>
                <p>{accountRoles[accountType].description}</p>
              </div>
            )}

            <button type="submit" className="signup-submit">
              Create Account
            </button>

            {message && <p role="status">{message}</p>}
          </form>

          <p className="signup-heading">
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('login')}
            >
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
            <button
              type="button"
              onClick={() => navigate('signup')}
            >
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
          navigate('dashboard');
        }}
      />
    );
  }

  // INDIVIDUAL IDEA DETAILS PAGE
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
              <h3>
                {selectedIdea.development_stage || 'Not specified'}
              </h3>
            </div>

            <div className="idea-detail-item">
              <span>Public Summary</span>
              <p>
                {selectedIdea.public_summary || 'No summary added.'}
              </p>
            </div>

            <div className="idea-detail-item">
              <span>Problem Description</span>
              <p>
                {selectedIdea.problem_description ||
                  'No problem description added.'}
              </p>
            </div>

            <div className="idea-detail-item">
              <span>Proposed Solution</span>
              <p>
                {selectedIdea.proposed_solution ||
                  'No proposed solution added.'}
              </p>
            </div>

            <div className="idea-detail-item">
              <span>Technical Details</span>
              <p>
                {selectedIdea.technical_details ||
                  'No technical details added.'}
              </p>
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
                {selectedIdea.is_shared
                  ? 'Stop Sharing'
                  : 'Share with Investors'}
              </button>
            </div>

            <div className="idea-detail-item">
              <span>Date Added</span>
              <p>
                {selectedIdea.created_at
                  ? new Date(
                      selectedIdea.created_at
                    ).toLocaleDateString()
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

    const fallbackRole =
      userRole === 'Innovator' ? 'Investor' : 'Innovator';

    const partnerName =
      chatPartnerProfile?.full_name || fallbackRole;

    const partnerRole =
      chatPartnerProfile?.account_type || fallbackRole;

    const partnerInitial =
      partnerName.charAt(0).toUpperCase() || 'L';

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
                    {new Date(
                      chatMessage.created_at
                    ).toLocaleString()}
                  </small>
                </div>
              ))
            )}
          </div>

          <form className="chat-form" onSubmit={sendMessage}>
            <textarea
              value={chatInput}
              onChange={(event) =>
                setChatInput(event.target.value)
              }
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
            <Notifications userId={currentUserId} />

            <button
              type="button"
              className="profile-open-button"
              onClick={() => {
                setViewedProfileId('');
                navigate('profile');
              }}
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
                      <article
                        key={idea.id}
                        className="idea-card"
                      >
                        <h3>{idea.title}</h3>
                        <p>{idea.public_summary}</p>

                        <p>
                          <strong>Field:</strong> {idea.field}
                        </p>

                        <p>
                          <strong>Stage:</strong>{' '}
                          {idea.development_stage}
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

              <section className="contact-requests-section">
                <h2>Contact Requests</h2>
                <p>
                  Manage requests from investors interested in your ideas.
                </p>

                {requestsLoading ? (
                  <p>Loading contact requests...</p>
                ) : contactRequests.length === 0 ? (
                  <p>
                    You haven't received any contact requests yet.
                  </p>
                ) : (
                  <div className="ideas-list">
                    {contactRequests.map((request) => (
                      <article
                        className="idea-card"
                        key={request.id}
                      >
                        <h3>
                          {request.ideas?.title || 'Your Innovation'}
                        </h3>

                        <p>
                          <strong>Investor Message:</strong>{' '}
                          {request.message || 'No message provided.'}
                        </p>

                        <p>
                          <strong>Request Status:</strong>{' '}
                          {request.status}
                        </p>

                        <p>
                          <strong>Received:</strong>{' '}
                          {new Date(
                            request.created_at
                          ).toLocaleDateString()}
                        </p>

                        {request.status === 'pending' && (
                          <div className="request-actions">
                            <button
                              type="button"
                              onClick={() =>
                                updateRequestStatus(
                                  request.id,
                                  'accepted'
                                )
                              }
                            >
                              Accept Request
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                updateRequestStatus(
                                  request.id,
                                  'rejected'
                                )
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
                  <span className="dashboard-eyebrow">
                    LUMINIA DISCOVERY
                  </span>

                  <h2>Explore Innovations</h2>

                  <p>
                    Discover ideas that innovators have chosen to share
                    with investors. Only public summaries are displayed
                    here.
                  </p>
                </div>

                <span className="investor-ideas-count">
                  {filteredInvestorIdeas.length} / {investorIdeas.length}{' '}
                  Ideas
                </span>
              </div>

              <div className="idea-filters">
                <input
                  className="idea-search-input"
                  type="search"
                  value={ideaSearch}
                  onChange={(event) =>
                    setIdeaSearch(event.target.value)
                  }
                  placeholder="Search by title, field, stage, or keyword..."
                  aria-label="Search innovations"
                />

                <select
                  className="idea-filter-select"
                  value={ideaFieldFilter}
                  onChange={(event) =>
                    setIdeaFieldFilter(event.target.value)
                  }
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
                  onChange={(event) =>
                    setIdeaStageFilter(event.target.value)
                  }
                  aria-label="Filter by development stage"
                >
                  <option value="All">All Stages</option>

                  {DEVELOPMENT_STAGES.map((stage) => (
                    <option value={stage} key={stage}>
                      {stage}
                    </option>
                  ))}
                </select>

                {(ideaSearch ||
                  ideaFieldFilter !== 'All' ||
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
                <p className="investor-loading">
                  Loading shared innovations...
                </p>
              ) : investorIdeas.length === 0 ? (
                <div className="no-filter-results">
                  <h3>No shared innovations yet</h3>
                  <p>
                    New public ideas will appear here when innovators
                    choose to share them.
                  </p>
                </div>
              ) : filteredInvestorIdeas.length === 0 ? (
                <div className="no-filter-results">
                  <h3>No matching innovations</h3>
                  <p>
                    Try another keyword or clear some filters.
                  </p>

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
                      <article
                        key={idea.id}
                        className="idea-card"
                      >
                        <div className="idea-card-topline">
                          <span className="idea-field-label">
                            {idea.field || 'Renewable Energy'}
                          </span>

                          <button
                            type="button"
                            className={`save-idea-button ${
                              isSaved ? 'is-saved' : ''
                            }`}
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
                          onClick={() =>
                            openPublicProfile(idea.owner_id)
                          }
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
                              onClick={() =>
                                sendContactRequest(idea.id)
                              }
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
              <p>
                Connect with innovators and support opportunities.
              </p>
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

  return (
    <FieldDetails
      field={selectedField}
      image={selectedFieldData?.image}
      icon={selectedFieldData?.icon}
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
    <IdeaSubmission
      fields={INNOVATION_FIELDS}
      stages={DEVELOPMENT_STAGES}
      initialField={selectedField}
      onBack={() => {
        if (selectedField) {
          navigate('field-details');
        } else {
          navigate(userRole ? 'dashboard' : 'home');
        }
      }}
    />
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

        <div>
          <button
            className="login-btn"
            onClick={() => navigate('login')}
          >
            Login
          </button>

          <button
            className="login-btn"
            onClick={() => navigate('signup')}
          >
            Join LUMINIA
          </button>

          <button
            className="login-btn"
            onClick={() => navigate('idea-submission')}
          >
            Submit an Idea
          </button>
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
                <small>
                  Connecting innovation to opportunity
                </small>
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
              LUMINIA is an integrated digital platform designed to
              bridge the gap between women innovators and the support
              systems they need to develop renewable energy solutions.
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
            <p className="section-label">
              EXPLORE THE POSSIBILITIES
            </p>

            <h2>
              Where Ideas Meet
              <span> Innovation.</span>
            </h2>

            <p className="section-description">
              Explore renewable energy fields where creative thinking
              can become a force for positive change.
            </p>
          </div>

          <div className="innovation-grid">
            {innovationAreas.map((item) => (
              <article
                className="innovation-card"
                key={item.number}
              >
                <div className="innovation-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                  />

                  <span className="innovation-image-icon">
                    {item.icon}
                  </span>
                </div>

                <div className="innovation-card-content">
                  <div className="innovation-top">
                    <span className="innovation-tag">
                      {item.tag}
                    </span>

                    <span className="innovation-number">
                      {item.number}
                    </span>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <button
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
              <article
                className="opportunity-card"
                key={item.title}
              >
                <div className="opportunity-icon">
                  {item.icon}
                </div>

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
              <article
                className="step-card"
                key={step.number}
              >
                <span className="step-number">
                  {step.number}
                </span>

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

        <small>
          © 2026 LUMINIA. Built for a brighter future.
        </small>
      </footer>
    </div>
  );
}

export default App;
