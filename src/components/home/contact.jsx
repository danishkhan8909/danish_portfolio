'use client';

import React, { useState } from 'react';
import { FaPaperPlane, FaSpinner, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { EditorialMark } from '@/components/layout/navbar';

const Contact = () => {
  const [status, setStatus] = useState(null); // 'sending' | 'success' | 'error'
  const [errorMessage, setErrorMessage] = useState('');

  const sendEmail = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    const form = e.target;
    const formData = new FormData(form);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Failed to send message');
      }

      setStatus('success');
      form.reset();

      setTimeout(() => {
        setStatus(null);
      }, 5000);
    } catch (error) {
      console.error('❌ Contact Form Error:', error);
      setErrorMessage(
        error.message || 'Something went wrong. Please try again or email me directly.'
      );
      setStatus('error');

      setTimeout(() => {
        setStatus(null);
        setErrorMessage('');
      }, 6000);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0E110E] text-[#E9E4DB] py-20 sm:py-28 px-4 sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        {/* Top Metadata Row */}
        <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-12">
          <div className="flex items-center gap-3 font-mono-label text-xs uppercase tracking-[0.2em] text-[#9BA39B]">
            <EditorialMark className="w-4 h-4 text-[#E9E4DB]" />
            <span>05 // Get In Touch</span>
          </div>
          <span className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#9BA39B]">
            Direct Inquiry
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Editorial Statement & Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div>
              <h2 className="font-display text-6xl sm:text-7xl md:text-8xl leading-[0.86] text-[#E9E4DB]">
                LET&apos;S
                <br />
                WORK
                <br />
                TOGETHER
              </h2>
              <p className="mt-6 text-sm sm:text-base text-[#9BA39B] leading-relaxed max-w-md">
                Got a project idea, want to collaborate, or looking for a Full-Stack &amp; DevOps
                engineer? Drop a message and I&apos;ll reply promptly.
              </p>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/15">
              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#9BA39B] block">
                  Email
                </span>
                <a
                  href="mailto:khandanish909577@gmail.com"
                  className="text-base sm:text-lg text-[#E9E4DB] hover:underline mt-1 inline-block"
                >
                  khandanish909577@gmail.com
                </a>
              </div>

              <div>
                <span className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#9BA39B] block">
                  Location
                </span>
                <p className="text-base text-[#E9E4DB] mt-1">Mumbai, India</p>
              </div>

              <div className="flex items-center gap-4 pt-2">
                <a
                  href="https://github.com/danishkhan8909"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/20 p-2.5 text-[#E9E4DB] hover:bg-[#E9E4DB] hover:text-[#0E110E] transition-colors"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/20 p-2.5 text-[#E9E4DB] hover:bg-[#E9E4DB] hover:text-[#0E110E] transition-colors"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
                <a
                  href="mailto:khandanish909577@gmail.com"
                  className="border border-white/20 p-2.5 text-[#E9E4DB] hover:bg-[#E9E4DB] hover:text-[#0E110E] transition-colors"
                  aria-label="Email"
                >
                  <FaEnvelope />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Panel */}
          <div className="lg:col-span-7">
            <form
              className="space-y-5 border border-white/15 bg-white/[0.03] p-6 sm:p-10"
              onSubmit={sendEmail}
            >
              {/* Status Messages */}
              {status === 'success' && (
                <div className="p-4 border border-emerald-400/40 bg-emerald-500/10 text-emerald-300 text-sm font-medium">
                  Message sent successfully! I will get back to you soon. ✅
                </div>
              )}
              {status === 'error' && (
                <div className="p-4 border border-rose-400/40 bg-rose-500/10 text-rose-300 text-sm font-medium">
                  {errorMessage || 'Something went wrong. Please try again or email me directly.'} ❌
                </div>
              )}

              {/* Name */}
              <div>
                <label className="block mb-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#9BA39B]">
                  Your Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your name"
                  className="w-full p-3.5 border border-white/20 bg-[#0E110E] text-[#E9E4DB] placeholder-[#686e68] focus:outline-none focus:border-[#E9E4DB] transition-colors"
                  required
                  disabled={status === 'sending'}
                />
              </div>

              {/* Email */}
              <div>
                <label className="block mb-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#9BA39B]">
                  Your Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  className="w-full p-3.5 border border-white/20 bg-[#0E110E] text-[#E9E4DB] placeholder-[#686e68] focus:outline-none focus:border-[#E9E4DB] transition-colors"
                  required
                  disabled={status === 'sending'}
                />
              </div>

              {/* Message */}
              <div>
                <label className="block mb-2 font-mono-label text-xs uppercase tracking-[0.18em] text-[#9BA39B]">
                  Your Message
                </label>
                <textarea
                  name="message"
                  rows="5"
                  placeholder="Write your message..."
                  className="w-full p-3.5 border border-white/20 bg-[#0E110E] text-[#E9E4DB] placeholder-[#686e68] focus:outline-none focus:border-[#E9E4DB] transition-colors"
                  required
                  disabled={status === 'sending'}
                />
              </div>

              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#E9E4DB] text-[#0E110E] px-8 py-4 font-mono-label text-xs uppercase tracking-[0.18em] font-semibold hover:bg-white transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <>
                    <FaSpinner className="animate-spin text-sm" /> Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane className="text-xs" /> Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
