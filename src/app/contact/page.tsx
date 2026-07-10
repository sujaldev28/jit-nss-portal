"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle, AlertCircle } from "lucide-react";

// Form Validation Schema
const contactSchema = zod.object({
  name: zod.string().min(2, "Full Name is required (minimum 2 characters)"),
  email: zod.string().email("Please specify a valid email address"),
  phone: zod.string().regex(/^[6-9]\d{9}$/, "Please specify a valid 10-digit mobile number starting with 6-9"),
  subject: zod.string().min(3, "Subject must be at least 3 characters"),
  message: zod.string().min(10, "Message must be at least 10 characters long")
});

type ContactFormData = zod.infer<typeof contactSchema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async () => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitted(true);
    reset();
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent("Hello JIT NSS Team, I would like to enquire about your social service activities.");
    window.open(`https://wa.me/918208639771?text=${text}`, "_blank");
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            Office Contacts
          </span>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-foreground">
            Contact JIT NSS Unit
          </h1>
          <p className="text-sm text-muted-foreground">
            Connect with the Program Office regarding registrations, rural camps, or certificate checks.
          </p>
        </div>

        {/* Info & Form Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Column 1: Info and Maps */}
          <div className="space-y-8">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-6">
              <h2 className="text-lg font-bold text-foreground">Office Contact Details</h2>
              
              <ul className="space-y-4 text-xs text-muted-foreground">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-nss-red flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-0.5">Address</h3>
                    <p className="leading-relaxed">
                      Jhulelal Institute of Technology, Kh. No. 68/1/2/3/72, Off Koradi Road, Lonara, Nagpur &ndash; 441111, Maharashtra, India.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-nss-blue flex-shrink-0 mt-0.5 dark:text-blue-400" />
                  <div>
                    <h3 className="font-bold text-foreground mb-0.5">Contact Phone</h3>
                    <p className="leading-relaxed">+91 8208639771</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-nss-gold flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-0.5">Email</h3>
                    <a href="mailto:principal@jitnagpur.edu.in" className="leading-relaxed hover:underline text-nss-blue dark:text-blue-400 font-semibold">
                      principal@jitnagpur.edu.in
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-nss-blue flex-shrink-0 mt-0.5 dark:text-blue-400" />
                  <div>
                    <h3 className="font-bold text-foreground mb-0.5">Office Hours</h3>
                    <p className="leading-relaxed">Monday &ndash; Saturday: 09:30 AM &ndash; 04:30 PM (Closed on Sundays)</p>
                  </div>
                </li>
              </ul>

              <div className="pt-4 border-t border-muted">
                <button
                  onClick={handleWhatsApp}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-3 text-xs font-bold text-white shadow hover:bg-emerald-700 transition-colors"
                >
                  <MessageSquare className="h-4.5 w-4.5" />
                  Chat on WhatsApp Support
                </button>
              </div>
            </div>

            {/* Simulated Google Map */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-sm h-64 relative">
              <iframe
                title="JIT Campus Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3718.397637841566!2d79.08272997604558!3d21.255734980287955!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1m3!1d0!3d21.255735!2sJhulelal+Institute+of+Technology!5e0!3m2!1sen!2sin!4v1700000000000"
                className="w-full h-full border-0 grayscale dark:invert"
                allowFullScreen={false}
                loading="lazy"
              />
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-foreground">Send Message</h2>

            {submitted && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3 text-emerald-700 dark:text-emerald-400">
                <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-extrabold text-sm leading-none">Message Sent Successfully</p>
                  <p className="text-[10px] opacity-80 mt-1">Thank you. The Program Office will contact you shortly.</p>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-[10px] font-bold underline mt-2.5 block hover:opacity-80"
                  >
                    Send another query
                  </button>
                </div>
              </div>
            )}

            {!submitted && (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                
                {/* Name */}
                <div className="space-y-1">
                  <label htmlFor="name" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Full Name</label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.name && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.name.message}</p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1">
                  <label htmlFor="email" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Email ID</label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.email && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label htmlFor="phone" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Contact Phone</label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.phone && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone.message}</p>
                  )}
                </div>

                {/* Subject */}
                <div className="space-y-1">
                  <label htmlFor="subject" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Subject / Query Topic</label>
                  <input
                    id="subject"
                    type="text"
                    {...register("subject")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.subject && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.subject.message}</p>
                  )}
                </div>

                {/* Message */}
                <div className="space-y-1">
                  <label htmlFor="message" className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Message / details</label>
                  <textarea
                    id="message"
                    rows={4}
                    {...register("message")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                  {errors.message && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-nss-red py-3 text-xs font-bold text-white shadow hover:bg-red-700 disabled:opacity-50 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "Sending Query..." : "Submit Enquire"}
                </button>

              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
