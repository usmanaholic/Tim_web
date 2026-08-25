
const db = globalThis.__B44_DB__ || {
  auth: {
    isAuthenticated: async () => false,
    me: async () => null
  },
  entities: new Proxy(
    {},
    {
      get: () => ({
        filter: async () => [],
        get: async () => null,
        create: async () => ({}),
        update: async () => ({}),
        delete: async () => ({})
      })
    }
  ),
  integrations: {
    Core: {
      UploadFile: async () => ({ file_url: '' })
    }
  }
};

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, Clock, Phone, Send } from 'lucide-react';

import useScrollReveal from '@/hooks/useScrollReveal';

const LOGO_URL =
  "https://k9avsy0cdt90rsfb.public.blob.vercel-storage.com/logo-.jpg";

const CONTACT_EMAIL = "Tweathers92@icloud.com";

export default function ContactSection() {
  const ref = useScrollReveal();

  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    vehicleType: '',
    preferredDate: '',
    package: '',
    message: ''
  });

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);

    try {
      const formData = new FormData();

      // Web3Forms access key
      formData.append(
        "access_key",
        "119b2111-a852-4015-ba6e-d1282e16119f"
      );

      // Email subject
      formData.append(
        "subject",
        `New Quote Request from ${form.name}`
      );

      // Sender name shown in the email
      formData.append(
        "from_name",
        "Tim's Auto Detailing Website"
      );

      // Form fields
      formData.append("name", form.name);
      formData.append("phone", form.phone);
      formData.append("email", form.email);
      formData.append("vehicleType", form.vehicleType);
      formData.append("preferredDate", form.preferredDate);
      formData.append("package", form.package);
      formData.append("message", form.message);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData
        }
      );

      const data = await response.json();

      if (data.success) {
        setSent(true);

        setForm({
          name: '',
          phone: '',
          email: '',
          vehicleType: '',
          preferredDate: '',
          package: '',
          message: ''
        });
      } else {
        throw new Error(
          data.message || "Form submission failed"
        );
      }
    } catch (error) {
      console.error("Form submission error:", error);

      alert(
        `Something went wrong. Please email us directly at ${CONTACT_EMAIL}`
      );
    } finally {
      setSending(false);
    }
  };

  const inputClass =
    "w-full bg-carbon border border-black/10 rounded-xl px-4 py-3 text-gray-900 placeholder-steel/50 focus:border-electric/50 focus:outline-none focus:ring-1 focus:ring-electric/30 transition-all text-sm";

  return (
    <section
      id="contact"
      className="py-24 bg-obsidian relative"
    >
      <div
        ref={ref}
        className="reveal-up max-w-7xl mx-auto px-4 sm:px-6"
      >
        {/* Section Heading */}
        <div className="text-center mb-16">
          <p className="text-electric font-heading font-semibold tracking-widest text-sm mb-3 uppercase">
            Get In Touch
          </p>

          <h2
            className="font-heading font-extrabold text-3xl lg:text-4xl text-[hsl(var(--foreground))]"
            style={{ letterSpacing: '-0.03em' }}
          >
            Contact Us
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">

          {/* Info Card */}
          <div className="lg:col-span-2">
            <div className="glass rounded-2xl p-8 h-full">

              {/* Logo + Company */}
              <div className="flex items-center gap-3 mb-8">
                <img
                  src={LOGO_URL}
                  alt="Tim's Auto Detailing"
                  className="h-12 w-12 rounded-full object-cover"
                />

                <div>
                  <h3 className="font-heading font-bold text-gray-900">
                    Tim's Auto Detailing LLC
                  </h3>

                  <p className="text-electric text-sm">
                    Drive Clean. Drive Proud.
                  </p>
                </div>
              </div>

              {/* Contact Information */}
              <div className="space-y-6">

                {/* Location */}
                <div className="flex items-start gap-4">
                  <MapPin
                    size={20}
                    className="text-electric mt-0.5 flex-shrink-0"
                  />

                  <div>
                    <p className="text-gray-900 font-semibold text-sm">
                      Location
                    </p>

                    <p className="text-steel text-sm">
                      Seneca, South Carolina
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <Mail
                    size={20}
                    className="text-electric mt-0.5 flex-shrink-0"
                  />

                  <div>
                    <p className="text-gray-900 font-semibold text-sm">
                      Email
                    </p>

                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-steel text-sm hover:text-electric transition-colors"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <Clock
                    size={20}
                    className="text-electric mt-0.5 flex-shrink-0"
                  />

                  <div>
                    <p className="text-gray-900 font-semibold text-sm">
                      Business Hours
                    </p>

                    <p className="text-steel text-sm">
                      Monday – Saturday
                    </p>

                    <p className="text-steel text-sm">
                      8:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>

                {/* Mobile Service */}
                <div className="flex items-start gap-4">
                  <Phone
                    size={20}
                    className="text-electric mt-0.5 flex-shrink-0"
                  />

                  <div>
                    <p className="text-gray-900 font-semibold text-sm">
                      Mobile Service
                    </p>

                    <p className="text-steel text-sm">
                      By Appointment
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">

            {sent ? (

              /* Success Message */
              <div className="glass rounded-2xl p-12 text-center h-full flex flex-col items-center justify-center">

                <div className="w-16 h-16 rounded-full bg-electric/20 flex items-center justify-center mb-6">
                  <Send
                    size={28}
                    className="text-electric"
                  />
                </div>

                <h3 className="font-heading font-bold text-gray-900 text-2xl mb-3">
                  Quote Request Sent!
                </h3>

                <p className="text-steel mb-6">
                  Thank you! We'll get back to you within 24 hours.
                </p>

                <button
                  onClick={() => setSent(false)}
                  className="text-electric font-heading font-semibold text-sm hover:underline"
                >
                  Send Another Request
                </button>

              </div>

            ) : (

              /* Contact Form */
              <form
                onSubmit={handleSubmit}
                className="glass rounded-2xl p-8 space-y-4"
              >

                {/* Name + Phone */}
                <div className="grid sm:grid-cols-2 gap-4">

                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name *"
                    required
                    className={inputClass}
                  />

                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Phone *"
                    required
                    className={inputClass}
                  />

                </div>

                {/* Email + Vehicle */}
                <div className="grid sm:grid-cols-2 gap-4">

                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email *"
                    required
                    className={inputClass}
                  />

                  <select
                    name="vehicleType"
                    value={form.vehicleType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">
                      Vehicle Type
                    </option>

                    <option value="Sedan">
                      Sedan
                    </option>

                    <option value="SUV">
                      SUV
                    </option>

                    <option value="Truck">
                      Truck
                    </option>

                    <option value="Coupe">
                      Coupe
                    </option>

                    <option value="Van">
                      Van
                    </option>

                    <option value="Other">
                      Other
                    </option>
                  </select>

                </div>

                {/* Date + Package */}
                <div className="grid sm:grid-cols-2 gap-4">

                  <input
                    name="preferredDate"
                    type="date"
                    value={form.preferredDate}
                    onChange={handleChange}
                    className={inputClass}
                  />

                  <select
                    name="package"
                    value={form.package}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="">
                      Select Package
                    </option>

                    <option value="Bronze">
                      Bronze
                    </option>

                    <option value="Silver">
                      Silver
                    </option>

                    <option value="Gold">
                      Gold
                    </option>

                    <option value="VIP">
                      VIP
                    </option>

                    <option value="Not Sure">
                      Not Sure Yet
                    </option>
                  </select>

                </div>

                {/* Message */}
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us about your vehicle and any specific concerns..."
                  rows={4}
                  className={inputClass + " resize-none"}
                />

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={sending}
                  className="w-full py-4 bg-electric text-white font-heading font-bold rounded-full hover:shadow-2xl hover:shadow-electric/30 hover:scale-[1.02] transition-all duration-300 text-sm tracking-wide disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {sending
                    ? "Sending..."
                    : "REQUEST MY QUOTE"}
                </button>

              </form>
            )}

          </div>
        </div>
      </div>
    </section>
  );
}
