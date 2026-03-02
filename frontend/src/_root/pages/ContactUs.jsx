import React, { useState } from 'react'
import { Phone, Mail, MapPin, Clock, Send, MessageCircle, Instagram, Facebook, Twitter, Linkedin, CheckCircle, Loader2, Calendar, Users } from 'lucide-react'
import { CONTACT_INFO, SOCIAL_LINKS, QUICK_CONTACTS } from '@/constants/mockPackages'
import { submitEnquiry } from '@/services/enquiry'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import '@/components/phoneInput.css'
import { SEOHead } from '@/components'
import { PAGE_SEO } from '@/utils/seo'

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: '',
    travelDate: '',
    travelersCount: 1,
    message: ''
  });
  const [phoneValue, setPhoneValue] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (error) setError('');
  };

  const handlePhoneChange = (value) => {
    setPhoneValue(value || '');
    // Extract just the numbers for backend storage
    const phoneNumber = value ? value.replace(/\D/g, '') : '';
    setFormData({
      ...formData,
      phone: phoneNumber,
    });
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    // Validation
    if (!formData.name.trim()) {
      setError('Name is required');
      return;
    }
    if (!formData.email.trim()) {
      setError('Email is required');
      return;
    }
    if (!formData.phone.trim()) {
      setError('Phone number is required');
      return;
    }
    if (!formData.destination.trim()) {
      setError('Destination is required');
      return;
    }
    if (!formData.travelDate) {
      setError('Travel date is required');
      return;
    }
    if (!formData.travelersCount || formData.travelersCount < 1) {
      setError('Number of travelers must be at least 1');
      return;
    }

    // Validate travel date is in the future
    const selectedDate = new Date(formData.travelDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    if (selectedDate <= today) {
      setError('Travel date must be in the future');
      return;
    }

    setLoading(true);

    try {
      const response = await submitEnquiry(formData);

      if (response.success) {
        setIsSubmitted(true);
        // Reset form after 3 seconds
        setTimeout(() => {
          setIsSubmitted(false);
          setFormData({
            name: '',
            email: '',
            phone: '',
            destination: '',
            travelDate: '',
            travelersCount: 1,
            message: ''
          });
          setPhoneValue('');
        }, 3000);
      } else {
        setError(response.message || 'Failed to submit enquiry');
      }
    } catch (err) {
      console.error('Enquiry submission error:', err);
      const errorMessage = err.response?.data?.message || err.message || 'Failed to submit enquiry. Please try again.';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Map icon names to actual icon components
  const iconMap = { Phone, Mail, MapPin, Clock, Facebook, Instagram, Twitter, Linkedin, MessageCircle };

  // Add icon components to contact info
  const contactInfo = CONTACT_INFO.map(info => ({
    ...info,
    icon: iconMap[info.icon]
  }));

  // Add icon components to social links
  const socialLinks = SOCIAL_LINKS.map(link => ({
    ...link,
    icon: iconMap[link.icon]
  }));

  return (
    <div className='min-h-screen bg-gradient-to-b from-white to-neutral-50 dark:from-black dark:to-neutral-950'>
      <SEOHead title={PAGE_SEO['/contact-us'].title} description={PAGE_SEO['/contact-us'].description} canonical='https://1solutiontravel.com/contact-us' />
      {/* Hero Section */}
      <section className='relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden pt-16'>
        <div
          className='absolute inset-0 z-0'
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <div className='absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70' />
        </div>

        <div className='relative z-10 container mx-auto px-4 text-center text-white'>
          <h1 className='text-3xl md:text-4xl lg:text-5xl font-bold mb-3'>
            Get In Touch
          </h1>
          <p className='text-base md:text-lg lg:text-xl max-w-2xl mx-auto text-gray-200'>
            We're here to help you plan your perfect journey
          </p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className='container mx-auto px-4 py-12 md:py-16'>
        <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-6'>
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className='group rounded-xl p-5 hover:shadow-2xl hover:shadow-green-500/30 transition-all duration-300 hover:-translate-y-2 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800 text-center'
              >
                <div className='w-12 h-12 mx-auto bg-primary/10 dark:bg-primary/20 rounded-xl flex items-center justify-center mb-3 group-hover:bg-primary/20 dark:group-hover:bg-primary/30 transition-colors'>
                  <Icon className='w-6 h-6 text-primary' />
                </div>
                <h3 className='text-base font-semibold mb-2 dark:text-white'>{info.title}</h3>
                {info.link ? (
                  <a
                    href={info.link}
                    className='text-primary font-medium hover:underline block mb-1'
                  >
                    {info.details}
                  </a>
                ) : (
                  <p className='text-primary font-medium mb-1'>{info.details}</p>
                )}
                <p className='text-sm text-muted-foreground'>{info.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Contact Section */}
      <section className='container mx-auto px-4 py-8 md:py-12'>
        <div className='grid lg:grid-cols-2 gap-8'>
          {/* Contact Form */}
          <div>
            <h2 className='text-2xl md:text-3xl font-bold mb-3 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
              Send Us a Message
            </h2>
            <p className='text-muted-foreground mb-6 text-base'>
              Fill out the form below and we'll get back to you as soon as possible
            </p>

            <form onSubmit={handleSubmit} className='space-y-6'>
              {/* Error Message */}
              {error && (
                <div className='bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg text-sm'>
                  {error}
                </div>
              )}

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium mb-2 dark:text-white'>Your Name *</label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                    placeholder='John Doe'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2 dark:text-white'>Email Address *</label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                    placeholder='john@example.com'
                  />
                </div>
              </div>

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium mb-2 dark:text-white'>Phone Number *</label>
                  <div className='w-full border border-neutral-300 dark:border-neutral-700 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-primary'>
                    <PhoneInput
                      international
                      defaultCountry="IN"
                      value={phoneValue}
                      onChange={handlePhoneChange}
                      placeholder="Enter phone number"
                      disabled={loading}
                      className="phone-input-custom"
                      numberInputProps={{
                        className: 'PhoneInputInput',
                      }}
                    />
                  </div>
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2 dark:text-white'>Destination *</label>
                  <input
                    type='text'
                    name='destination'
                    value={formData.destination}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                    placeholder='e.g., Darjeeling, Sikkim'
                  />
                </div>
              </div>

              <div className='grid md:grid-cols-2 gap-6'>
                <div>
                  <label className='block text-sm font-medium mb-2 dark:text-white'>
                    <Calendar className='inline w-4 h-4 mr-1' />
                    Travel Date *
                  </label>
                  <input
                    type='date'
                    name='travelDate'
                    value={formData.travelDate}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    min={new Date().toISOString().split('T')[0]}
                    className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                  />
                </div>
                <div>
                  <label className='block text-sm font-medium mb-2 dark:text-white'>
                    <Users className='inline w-4 h-4 mr-1' />
                    Number of Travelers *
                  </label>
                  <input
                    type='number'
                    name='travelersCount'
                    value={formData.travelersCount}
                    onChange={handleChange}
                    required
                    disabled={loading}
                    min='1'
                    max='50'
                    className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all dark:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                    placeholder='1'
                  />
                </div>
              </div>

              <div>
                <label className='block text-sm font-medium mb-2 dark:text-white'>Your Message</label>
                <textarea
                  name='message'
                  value={formData.message}
                  onChange={handleChange}
                  disabled={loading}
                  rows='6'
                  className='w-full px-4 py-3 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all resize-none dark:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                  placeholder='Tell us about your travel plans, preferences, budget, etc...'
                ></textarea>
              </div>

              <button
                type='submit'
                disabled={isSubmitted || loading}
                className='group w-full px-6 py-3 text-white rounded-lg text-base font-semibold shadow-xl transition-all hover:scale-105 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100'
                style={{
                  backdropFilter: 'blur(8px) saturate(200%)',
                  WebkitBackdropFilter: 'blur(8px) saturate(200%)',
                  backgroundColor: 'rgba(17, 25, 40, 0.8)',
                  borderRadius: '12px',
                  border: '1px solid rgba(255, 255, 255, 0.125)'
                }}
              >
                {loading ? (
                  <>
                    <Loader2 className='w-4 h-4 animate-spin' />
                    Submitting...
                  </>
                ) : isSubmitted ? (
                  <>
                    <CheckCircle className='w-4 h-4' />
                    Message Sent Successfully!
                  </>
                ) : (
                  <>
                    <Send className='w-4 h-4 group-hover:translate-x-1 transition-transform' />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Right Side - Info & Quick Actions */}
          <div className='space-y-6'>
            {/* Why Contact Us */}
            <div className='rounded-xl p-6 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800'>
              <h3 className='text-lg font-bold mb-4 dark:text-white'>Ready to Plan Your Journey?</h3>
              <ul className='space-y-3'>
                {[
                  'Get personalized travel recommendations',
                  'Inquire about exclusive package deals',
                  'Request custom itinerary planning',
                  'Ask about group booking discounts',
                  'Receive expert destination advice',
                  'Get instant travel date availability'
                ].map((item, index) => (
                  <li key={index} className='flex items-start gap-2'>
                    <CheckCircle className='w-4 h-4 text-primary flex-shrink-0 mt-0.5' />
                    <span className='text-muted-foreground text-sm'>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Contact Options */}
            <div className='rounded-xl p-6 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800'>
              <h3 className='text-lg font-bold mb-4 dark:text-white'>Quick Actions</h3>
              <div className='space-y-3'>
                {QUICK_CONTACTS.map((contact, index) => (
                  <a
                    key={index}
                    href={contact.link}
                    className='flex items-center justify-between p-3 rounded-lg bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors border border-neutral-200 dark:border-neutral-700'
                  >
                    <div>
                      <p className='font-semibold text-sm dark:text-white'>{contact.title}</p>
                      <p className='text-xs text-primary'>{contact.action}</p>
                    </div>
                    <Phone className='w-4 h-4 text-primary' />
                  </a>
                ))}
              </div>
            </div>

            {/* Social Media */}
            <div className='rounded-xl p-6 bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-black dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800'>
              <h3 className='text-lg font-bold mb-4 dark:text-white'>Connect With Us</h3>
              <div className='flex gap-3'>
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.link}
                      target='_blank'
                      rel='noopener noreferrer'
                      className={`w-10 h-10 rounded-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 flex items-center justify-center transition-all hover:scale-110 ${social.color}`}
                    >
                      <Icon className='w-4 h-4' />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className='container mx-auto px-4 py-12 md:py-16'>
        <h2 className='text-2xl md:text-3xl font-bold mb-6 text-center bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent'>
          Find Us on Map
        </h2>
        <div className='rounded-2xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-800' id='map'>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d227749.45239058568!2d88.21823329999999!3d26.7271012!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39e441df0f5969a5%3A0x812ea89d82d6a5cc!2sSiliguri%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Office Location"
          ></iframe>
        </div>
      </section>
    </div>
  )
}

export default ContactUs