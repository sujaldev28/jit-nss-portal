"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { 
  UserCheck, AlertCircle, CheckCircle, ArrowLeft, 
  Send, User, Mail, Phone, BookOpen, GraduationCap, ShieldAlert 
} from "lucide-react";
import useNssData from "@/hooks/use-nss-data";
import Link from "next/link";
import { JoinRequest } from "@/lib/data/db";

// Form Validation Schema
const joinSchema = zod.object({
  name: zod.string().min(2, "Full Name is required (minimum 2 characters)"),
  department: zod.string().min(1, "Please choose your department"),
  year: zod.string().min(1, "Please choose your academic year"),
  email: zod.string().email("Please specify a valid email address"),
  phone: zod.string().regex(/^[6-9]\d{9}$/, "Please specify a valid 10-digit mobile number starting with 6-9"),
  skills: zod.string().min(2, "Please specify your skills (e.g., teaching, photography, design)"),
  interests: zod.array(zod.string()).min(1, "Please choose at least one social service interest area"),
  availability: zod.string().min(1, "Please specify your availability"),
  whyJoin: zod.string().min(10, "Please provide a brief justification (minimum 10 characters)"),
  photoUrl: zod.string().optional() // simulated photo path
});

type JoinFormData = zod.infer<typeof joinSchema>;

export default function JoinNssPage() {
  const { submitJoinRequest } = useNssData();
  const [submitted, setSubmitted] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const departments = [
    "Computer Science & Engineering",
    "Electronics & Telecommunication",
    "Mechanical Engineering",
    "Information Technology",
    "Applied Sciences & Humanities",
    "MBA / Management Studies",
    "Polytechnic / Diploma"
  ];

  const years = ["1st Year", "2nd Year", "3rd Year", "4th Year"];

  const interestOptions = [
    "Blood Donation Camps",
    "Tree Plantation & Ecology",
    "Cleanliness Campaigns (Swachh Bharat)",
    "Village Adoption & Rural Upliftment",
    "Digital Literacy & Education",
    "Women Empowerment & Seminars",
    "Disaster Management & Relief",
    "Yoga & Health Awareness"
  ];

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<JoinFormData>({
    resolver: zodResolver(joinSchema),
    defaultValues: {
      interests: [],
      photoUrl: ""
    }
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Simulate photo upload by creating local object URL
      const previewUrl = URL.createObjectURL(file);
      setImagePreview(previewUrl);
      setValue("photoUrl", previewUrl);
    }
  };

  const onSubmit = async (data: JoinFormData) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    // Create new join request
    const newReq: JoinRequest = {
      id: `req-${Date.now()}`,
      name: data.name,
      department: data.department,
      year: data.year,
      email: data.email,
      phone: data.phone,
      skills: data.skills,
      interests: data.interests,
      availability: data.availability,
      whyJoin: data.whyJoin,
      photoUrl: data.photoUrl || "https://ui-avatars.com/api/?name=" + encodeURIComponent(data.name) + "&background=0f172a&color=fff&size=256",
      submittedAt: new Date().toISOString().split("T")[0],
      status: "Pending"
    };

    submitJoinRequest(newReq);
    setSubmitted(true);
    reset();
    setImagePreview(null);
  };

  return (
    <div className="py-12 bg-background min-h-screen">
      <div className="mx-auto max-w-2xl px-4 sm:px-6 space-y-8">
        
        {/* Header */}
        <div className="text-center space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-nss-red bg-nss-red/10 px-4 py-1.5 rounded-full">
            Enrollment
          </span>
          <h1 className="text-4xl font-extrabold text-foreground">
            Join the NSS Unit
          </h1>
          <p className="text-sm text-muted-foreground">
            Complete this online enrollment form. Selected candidates will be notified via email to attend the orientation session.
          </p>
        </div>

        {/* Form Container */}
        <div className="bg-card border border-border rounded-2xl p-6 sm:p-8 shadow-sm space-y-6">
          
          {submitted ? (
            <div className="text-center py-10 space-y-6">
              <div className="mx-auto h-16 w-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-600">
                <CheckCircle className="h-10 w-10" />
              </div>
              
              <div className="space-y-2">
                <h2 className="text-2xl font-extrabold text-foreground">Application Received</h2>
                <p className="text-xs text-muted-foreground leading-relaxed max-w-md mx-auto">
                  Thank you for applying to the Jhulelal Institute of Technology NSS Unit! Your application has been logged. The Program Officer will review details and send an email verification.
                </p>
              </div>

              <div className="pt-4 flex gap-4 justify-center">
                <button
                  onClick={() => setSubmitted(false)}
                  className="rounded-full bg-nss-blue px-6 py-2.5 text-xs font-bold text-white hover:bg-blue-800"
                >
                  Register Another Student
                </button>
                <Link
                  href="/"
                  className="rounded-full border border-border px-6 py-2.5 text-xs font-bold text-foreground hover:bg-muted"
                >
                  Back to Homepage
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              
              <h2 className="text-sm font-bold text-foreground border-b border-muted pb-2 uppercase tracking-wider">
                Personal & College Details
              </h2>

              {/* Name */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Student Name</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    type="text"
                    {...register("name")}
                    placeholder="e.g. Sujal Dev"
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 pl-10 pr-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
                {errors.name && (
                  <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.name.message}</p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Department */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Department</label>
                  <select
                    {...register("department")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select Department</option>
                    {departments.map((dept) => (
                      <option key={dept} value={dept}>{dept}</option>
                    ))}
                  </select>
                  {errors.department && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.department.message}</p>
                  )}
                </div>

                {/* Year */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Year of Study</label>
                  <select
                    {...register("year")}
                    className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                  >
                    <option value="">Select Year</option>
                    {years.map((y) => (
                      <option key={y} value={y}>{y}</option>
                    ))}
                  </select>
                  {errors.year && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.year.message}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Email */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      {...register("email")}
                      placeholder="e.g. sujal@gmail.com"
                      className="w-full rounded-xl border border-border bg-muted/20 py-2.5 pl-10 pr-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.email.message}</p>
                  )}
                </div>

                {/* Phone */}
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Contact Phone</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                      type="tel"
                      {...register("phone")}
                      placeholder="e.g. 9876543210"
                      className="w-full rounded-xl border border-border bg-muted/20 py-2.5 pl-10 pr-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.phone.message}</p>
                  )}
                </div>
              </div>

              <h2 className="text-sm font-bold text-foreground border-b border-muted pb-2 uppercase tracking-wider pt-4">
                Skills & Volunteer Interests
              </h2>

              {/* Skills */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Special Skills / Hobbies</label>
                <input
                  type="text"
                  {...register("skills")}
                  placeholder="e.g. Public speaking, graphic design, content writing, event coordination"
                  className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.skills && (
                  <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.skills.message}</p>
                )}
              </div>

              {/* Availability */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Availability for Campaigns</label>
                <select
                  {...register("availability")}
                  className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">Choose Availability</option>
                  <option value="Only Weekends">Only Weekends (Saturdays & Sundays)</option>
                  <option value="Weekdays & Weekends">Both Weekdays & Weekends</option>
                  <option value="Only during Special Residential Camps">Only during 7-Day Residential Camps</option>
                </select>
                {errors.availability && (
                  <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.availability.message}</p>
                )}
              </div>

              {/* Interest Areas (Checkboxes) */}
              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                  Campaign Interest Areas (Select all that apply)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {interestOptions.map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer p-2 rounded-lg bg-muted/30 border border-transparent hover:border-border">
                      <input
                        type="checkbox"
                        value={option}
                        {...register("interests")}
                        className="h-4 w-4 rounded border-border text-primary focus:ring-ring"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
                {errors.interests && (
                  <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.interests.message}</p>
                )}
              </div>

              {/* Why join essay statement */}
              <div className="space-y-1">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Why do you want to join JIT NSS?</label>
                <textarea
                  rows={4}
                  {...register("whyJoin")}
                  placeholder="Explain why you wish to join the NSS Unit and what you expect to contribute..."
                  className="w-full rounded-xl border border-border bg-muted/20 py-2.5 px-3 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-ring"
                />
                {errors.whyJoin && (
                  <p className="text-[10px] text-red-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.whyJoin.message}</p>
                )}
              </div>

              {/* Photo Upload with preview */}
              <div className="space-y-2 pt-2">
                <label className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Passport size Photo</label>
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-lg bg-muted border border-border flex items-center justify-center overflow-hidden flex-shrink-0">
                    {imagePreview ? (
                      <img src={imagePreview} alt="Preview" className="h-full w-full object-cover" />
                    ) : (
                      <User className="h-6 w-6 text-slate-400" />
                    )}
                  </div>
                  <div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="text-xs file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-muted file:text-foreground hover:file:bg-slate-200 cursor-pointer"
                    />
                    <p className="text-[10px] text-muted-foreground mt-1">Accepts PNG, JPG, or JPEG up to 2MB.</p>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-nss-red py-3.5 text-sm font-bold text-white shadow-lg hover:bg-red-700 disabled:opacity-50 transition-colors"
              >
                <Send className="h-4 w-4" />
                {isSubmitting ? "Submitting Registration..." : "Submit NSS Registration"}
              </button>

            </form>
          )}

        </div>

      </div>
    </div>
  );
}
