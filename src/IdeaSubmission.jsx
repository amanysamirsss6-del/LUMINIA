
import { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';

function IdeaSubmission({
  fields = [],
  stages = [],
  initialField = '',
  onBack,
}) {
  const [form, setForm] = useState({
    title: '',
    field: initialField,
    summary: '',
    problem: '',
    solution: '',
    details: '',
    stage: '',
  });

  const [message, setMessage] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (initialField && fields.includes(initialField)) {
      setForm((previous) => ({
        ...previous,
        field: initialField,
      }));
    }
  }, [initialField, fields]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    if (!fields.includes(form.field)) {
      setMessage('Please select a valid innovation field.');
      return;
    }

    if (!stages.includes(form.stage)) {
      setMessage('Please select a valid development stage.');
      return;
    }

    setIsSaving(true);

    try {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError) throw userError;

      if (!user) {
        throw new Error('Please log in before submitting an idea.');
      }

      const { error } = await supabase
        .from('ideas')
        .insert({
          owner_id: user.id,
          title: form.title.trim(),
          field: form.field,
          public_summary: form.summary.trim(),
          development_stage: form.stage,
          problem_description: form.problem.trim(),
          proposed_solution: form.solution.trim(),
          technical_details: form.details.trim(),
        });

      if (error) throw error;

      setMessage('Your idea has been saved successfully!');

      setForm({
        title: '',
        field: initialField || '',
        summary: '',
        problem: '',
        solution: '',
        details: '',
        stage: '',
      });
    } catch (error) {
      console.error('Idea submission error:', error);
      setMessage(error.message || 'Unable to save your idea.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="idea-submission-page">
      <div className="idea-submission-container">

        {onBack && (
          <button
            type="button"
            className="signup-back"
            onClick={onBack}
          >
            ← Back
          </button>
        )}

        <h1>Submit Your Idea</h1>

        <p>
          Share your renewable energy innovation with LUMINIA.
        </p>

        <form onSubmit={handleSubmit}>
          <h2>01. Public Preview</h2>

          <p>
            This information is intended for a limited idea preview.
          </p>

          <label htmlFor="idea-title">Idea Title</label>

          <input
            id="idea-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Enter your idea title"
            maxLength={150}
            required
          />

          <label htmlFor="idea-field">Innovation Field</label>

          <select
            id="idea-field"
            name="field"
            value={form.field}
            onChange={handleChange}
            required
          >
            <option value="">Choose a field</option>

            {fields.map((field) => (
              <option key={field} value={field}>
                {field}
              </option>
            ))}
          </select>

          <label htmlFor="idea-summary">
            Short Public Summary
          </label>

          <textarea
            id="idea-summary"
            name="summary"
            value={form.summary}
            onChange={handleChange}
            placeholder="Describe your idea without revealing confidential details"
            maxLength={1000}
            required
          />

          <label htmlFor="idea-stage">Development Stage</label>

          <select
            id="idea-stage"
            name="stage"
            value={form.stage}
            onChange={handleChange}
            required
          >
            <option value="">Choose development stage</option>

            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>

          <div className="idea-private-section">
            <h2>02. Confidential Idea Details</h2>

            <p>
              These details are intended to remain private and should
              not be included in the public preview.
            </p>

            <label htmlFor="idea-problem">
              Problem Description
            </label>

            <textarea
              id="idea-problem"
              name="problem"
              value={form.problem}
              onChange={handleChange}
              placeholder="Explain the problem in detail"
            />

            <label htmlFor="idea-solution">
              Proposed Solution
            </label>

            <textarea
              id="idea-solution"
              name="solution"
              value={form.solution}
              onChange={handleChange}
              placeholder="Explain how your solution works"
            />

            <label htmlFor="idea-details">
              Technical Details
            </label>

            <textarea
              id="idea-details"
              name="details"
              value={form.details}
              onChange={handleChange}
              placeholder="Add technical information and implementation details"
            />
          </div>

          <button type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save Idea'}
          </button>
        </form>

        {message && (
          <p className="idea-message" role="status">
            {message}
          </p>
        )}
      </div>
    </div>
  );
}

export default IdeaSubmission;
