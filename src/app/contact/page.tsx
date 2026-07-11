'use client';

import { useState, type FormEvent } from 'react';
import { Card, Input, TextArea, Button, TextField, Label, FieldError } from '@heroui/react';
import { Mail, Phone, MapPin } from 'lucide-react';
import { api } from '@/lib/api';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);

  function validate(): FormErrors {
    const errs: FormErrors = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email address';
    if (!form.subject.trim()) errs.subject = 'Subject is required';
    if (!form.message.trim()) errs.message = 'Message is required';
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSending(true);
      try {
        await api.contact.send(form);
        setSubmitted(true);
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch {
        /* handled by api */
      } finally {
        setSending(false);
      }
    }
  }

  function handleChange(field: keyof FormData, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <section className="text-center mb-12">
        <h1 className="text-4xl font-bold tracking-tight mb-3">Get in Touch</h1>
        <p className="text-lg text-muted-foreground max-w-xl mx-auto">
          Have a question, a custom order request, or just want to say hello? We&apos;d love to hear from you.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {submitted ? (
            <Card className="border shadow-sm">
              <Card.Content className="p-8 text-center">
                <div className="text-4xl mb-3">&#127802;</div>
                <h2 className="text-xl font-semibold mb-2">Thank You!</h2>
                <p className="text-muted-foreground">
                  Your message has been sent. We&apos;ll get back to you within 24 hours.
                </p>
                <Button
                  className="mt-6"
                  variant="ghost"
                  onPress={() => setSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </Card.Content>
            </Card>
          ) : (
            <Card className="border shadow-sm">
              <Card.Content className="p-6">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <TextField isRequired isInvalid={!!errors.name}>
                    <Label>Name</Label>
                    <Input
                      placeholder="Your name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && <FieldError>{errors.name}</FieldError>}
                  </TextField>
                  <TextField isRequired isInvalid={!!errors.email}>
                    <Label>Email</Label>
                    <Input
                      placeholder="you@example.com"
                      type="email"
                      value={form.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && <FieldError>{errors.email}</FieldError>}
                  </TextField>
                  <TextField isRequired isInvalid={!!errors.subject}>
                    <Label>Subject</Label>
                    <Input
                      placeholder="What is this about?"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                    />
                    {errors.subject && <FieldError>{errors.subject}</FieldError>}
                  </TextField>
                  <TextField isRequired isInvalid={!!errors.message}>
                    <Label>Message</Label>
                    <TextArea
                      placeholder="Tell us more..."
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      rows={4}
                    />
                    {errors.message && <FieldError>{errors.message}</FieldError>}
                  </TextField>
                  <Button type="submit" variant="primary" className="self-start mt-2" isDisabled={sending}>
                    {sending ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </Card.Content>
            </Card>
          )}
        </div>

        <div className="flex flex-col gap-5">
          <Card className="border shadow-sm">
            <Card.Content className="p-5 flex flex-col gap-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-pink-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-sm">Email</h3>
                  <p className="text-sm text-muted-foreground">contact@petalandnote.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-pink-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-sm">Phone</h3>
                  <p className="text-sm text-muted-foreground">+880-1700-000000</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-pink-600 mt-0.5 shrink-0" />
                <div>
                  <h3 className="font-medium text-sm">Address</h3>
                  <p className="text-sm text-muted-foreground">
                    42 Gulshan Avenue<br />
                    Dhaka 1212, Bangladesh
                  </p>
                </div>
              </div>
            </Card.Content>
          </Card>

          <Card className="border shadow-sm bg-muted/30">
            <Card.Content className="p-5">
              <h3 className="font-medium mb-2">Business Hours</h3>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>Mon–Fri: 9 AM – 8 PM</p>
                <p>Saturday: 10 AM – 6 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </Card.Content>
          </Card>
        </div>
      </div>
    </div>
  );
}
