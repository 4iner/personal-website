import React, { useState } from 'react';
import styled from './styled';

const FormContainer = styled('section')`
  background: ${props => props.theme.color.surface};
  border: 1px solid ${props => props.theme.color.border};
  border-radius: 20px;
  padding: 48px;
  display: flex;
  flex-wrap: wrap;
  gap: 32px 56px;

  .intro {
    flex: 1 1 280px;
    min-width: 0;
  }

  h2 {
    margin: 0 0 12px;
    font-size: 36px;
  }

  .intro p {
    margin: 0;
    font-size: 17px;
    color: ${props => props.theme.color.textSecondary};
  }

  @media (max-width: ${props => props.theme.size.mobile.breakpoint}) {
    padding: 28px 20px;

    h2 {
      font-size: 28px;
    }
  }
`;

const Form = styled('form')`
  flex: 2 1 420px;
  min-width: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 20px 16px;

  .field {
    flex: 1 1 220px;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .field.full {
    flex-basis: 100%;
  }
`;

const fieldCss = theme => `
  background: ${theme.color.bg};
  border: 1px solid ${theme.color.borderStrong};
  border-radius: 10px;
  padding: 12px 14px;
  color: ${theme.color.textLight};
  font: inherit;
  width: 100%;
  transition: border-color 0.15s ease;

  &:focus {
    outline: none;
    border-color: ${theme.color.accent};
  }

  &::placeholder {
    color: ${theme.color.textMuted};
  }
`;

const Input = styled('input')`
  ${props => fieldCss(props.theme)}
`;

const TextArea = styled('textarea')`
  ${props => fieldCss(props.theme)}
  min-height: 140px;
  resize: vertical;
`;

const Label = styled('label')`
  font-size: 14px;
  font-weight: 600;
  color: ${props => props.theme.color.textSecondary};
`;

const Button = styled('button')`
  min-height: 48px;
  padding: 0 24px;
  border: none;
  border-radius: 10px;
  background: ${props => props.theme.color.accent};
  color: #141414;
  font: inherit;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover {
    background: ${props => props.theme.color.accentLight};
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
  }
`;

// Spam trap: hidden from people, filled in by bots. Formspree drops submissions with _gotcha set.
const Honeypot = styled('input')`
  display: none;
`;

const Message = styled('p')`
  flex-basis: 100%;
  margin: 0;
  padding: 12px 14px;
  border-radius: 10px;
  font-size: 15px;
  border: 1px solid;

  &.success {
    color: #7ED6A0;
    background: #7ED6A014;
  }

  &.error {
    color: #FF8A8A;
    background: #FF8A8A14;
  }
`;

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    _gotcha: ''
  });
  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    try {
      const response = await fetch('https://formspree.io/f/mvgkpgoq', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setStatus({ type: 'success', message: 'Message sent successfully!' });
        setFormData({ name: '', email: '', message: '', _gotcha: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch {
      setStatus({
        type: 'error', 
        message: 'Something went wrong. Please try again.' 
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <FormContainer id="contact" aria-labelledby="contact-heading">
      <div className="intro">
        <h2 id="contact-heading">Send me a message</h2>
        <p>Have a role, a project or a question? Send it here and I will get back to you.</p>
      </div>
      <Form onSubmit={handleSubmit}>
        <div className="field">
          <Label htmlFor="contact-name">Name</Label>
          <Input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="field">
          <Label htmlFor="contact-email">Email</Label>
          <Input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="field full">
          <Label htmlFor="contact-message">Message</Label>
          <TextArea
            id="contact-message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
          />
        </div>
        <Honeypot
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          value={formData._gotcha}
          onChange={handleChange}
          aria-hidden="true"
        />
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send message'}
        </Button>
        <div role="status" style={{ flexBasis: '100%' }}>
          {status && <Message className={status.type}>{status.message}</Message>}
        </div>
      </Form>
    </FormContainer>
  );
};

export default ContactForm; 