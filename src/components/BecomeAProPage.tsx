import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ServiceCategoryType } from '../types';
import { 
  Briefcase, 
  ShieldCheck, 
  IndianRupee, 
  CheckCircle2, 
  Upload, 
  Sparkles, 
  ArrowRight, 
  ArrowLeft, 
  User, 
  Phone, 
  MapPin, 
  Award, 
  Calendar, 
  FileText, 
  Clock, 
  HelpCircle, 
  Star, 
  Check, 
  TrendingUp, 
  BadgeCheck, 
  PhoneCall,
  FileCheck,
  AlertCircle
} from 'lucide-react';

export const BecomeAProPage: React.FC = () => {
  const { 
    setIsBecomeProPageOpen, 
    submitPartnerApplication, 
    services, 
    cities, 
    selectedCity,
    showToast 
  } = useApp();

  // Form State
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [category, setCategory] = useState<ServiceCategoryType>('electrician');
  const [experience, setExperience] = useState<number>(3);
  const [city, setCity] = useState(selectedCity || 'Delhi NCR');
  const [areasServed, setAreasServed] = useState('');
  const [idType, setIdType] = useState('Aadhaar Card');
  const [idNumber, setIdNumber] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{ name: string; size: string } | null>({
    name: 'aadhaar_card_front_back.pdf',
    size: '1.4 MB'
  });
  
  // UI states
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedApplicationId, setSubmittedApplicationId] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setUploadedFile({
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      });
      showToast(`Uploaded ${file.name}`, 'info');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      setError('Please enter your full name');
      return;
    }
    
    const cleanPhone = phone.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setError('Please enter a valid 10-digit mobile number');
      return;
    }

    if (!areasServed.trim()) {
      setError('Please specify the areas or localities you can serve');
      return;
    }

    if (!idNumber.trim()) {
      setError('Please enter your government ID number');
      return;
    }

    if (!uploadedFile) {
      setError('Please upload your ID verification document');
      return;
    }

    setError('');
    setIsSubmitting(true);

    setTimeout(() => {
      submitPartnerApplication({
        name: name.trim(),
        phone: cleanPhone,
        serviceCategory: category,
        experienceYears: Number(experience) || 1,
        city,
        areasServed: areasServed.trim(),
        idProofType: idType,
        idProofNumber: idNumber.trim(),
        idProofFileName: uploadedFile.name
      });

      const newId = `PRO-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
      setSubmittedApplicationId(newId);
      setIsSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 600);
  };

  const partnerBenefits = [
    {
      icon: IndianRupee,
      title: 'High & Guaranteed Earnings',
      desc: 'Earn ₹35,000 to ₹80,000+ every month with timely weekly direct bank transfers.'
    },
    {
      icon: TrendingUp,
      title: 'Consistent Daily Bookings',
      desc: 'Get regular customer bookings in your nearby localities without commission cuts.'
    },
    {
      icon: ShieldCheck,
      title: 'Free Accident Insurance',
      desc: 'Up to ₹5,00,000 accidental & health insurance coverage for you and your family.'
    },
    {
      icon: BadgeCheck,
      title: 'HomeFix Verified Pro Badge',
      desc: 'Free official uniform, toolkit training, and customer trust verification badge.'
    }
  ];

  const partnerTestimonials = [
    {
      name: 'Rameshwar Pal',
      trade: 'Master Electrician',
      city: 'Delhi NCR',
      exp: '8 Yrs Experience',
      income: '₹68,500/mo',
      comment: 'Joining HomeFix changed my life. I get 4-6 verified bookings daily near Noida & East Delhi with direct bank payouts every Tuesday.'
    },
    {
      name: 'Santosh Kumar',
      trade: 'AC Technician',
      city: 'Bengaluru',
      exp: '6 Yrs Experience',
      income: '₹85,000/mo',
      comment: 'During peak summer, I easily complete 60+ AC services a month. Transparent payout system with zero harassment.'
    },
    {
      name: 'Mohd. Imran',
      trade: 'Plumbing Expert',
      city: 'Mumbai',
      exp: '10 Yrs Experience',
      income: '₹72,000/mo',
      comment: 'HomeFix respects technicians. Customers are genuine and payment is transferred directly without deductions.'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col selection:bg-blue-600 selection:text-white">
      
      {/* Top Header Navigation */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsBecomeProPageOpen(false)}
              className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-1.5 text-xs font-bold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Home</span>
            </button>
            <div className="h-6 w-px bg-slate-200" />
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
                H
              </div>
              <span className="text-xl font-black tracking-tight text-slate-900">
                Home<span className="text-blue-600">Fix</span> <span className="text-xs text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 font-bold uppercase tracking-wider">Partner Portal</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:18004663349"
              className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-blue-600 transition-colors"
            >
              <PhoneCall className="w-3.5 h-3.5 text-blue-600" />
              <span>Partner Helpline: 1800-466-3349</span>
            </a>
            <button
              onClick={() => {
                const el = document.getElementById('application-form');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 transition-all cursor-pointer"
            >
              Apply Now
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1">
        
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-slate-900 via-slate-900 to-slate-800 text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-blue-400" />
                <span>Join 8,500+ Verified Service Professionals in India</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                Grow Your Income with <span className="text-blue-400">HomeFix</span>
              </h1>

              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Whether you are an electrician, plumber, cleaner, or AC technician, join India’s fastest-growing home services platform. Get guaranteed daily bookings, weekly payouts, and zero middlemen.
              </p>

              {/* Stat Highlights */}
              <div className="grid grid-cols-3 gap-3 pt-2 max-w-lg">
                <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700 text-center">
                  <p className="text-xl sm:text-2xl font-black text-blue-400">₹45k-85k</p>
                  <p className="text-[11px] text-slate-400 font-medium">Monthly Earnings</p>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700 text-center">
                  <p className="text-xl sm:text-2xl font-black text-emerald-400">₹0</p>
                  <p className="text-[11px] text-slate-400 font-medium">Joining Fee</p>
                </div>
                <div className="p-3 bg-slate-800/80 rounded-2xl border border-slate-700 text-center">
                  <p className="text-xl sm:text-2xl font-black text-amber-400">24 Hrs</p>
                  <p className="text-[11px] text-slate-400 font-medium">Fast Approval</p>
                </div>
              </div>
            </div>

            {/* Quick Benefits Card */}
            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-3xl p-6 border border-white/10 space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-400" />
                <span>Why Professionals Choose HomeFix</span>
              </h3>

              <ul className="space-y-3 text-xs text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Weekly Payouts</strong> directly to your bank account or UPI every Tuesday.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Work in Your Local Area</strong> - Set your preferred radius and working hours.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Free Safety Kits & Tools</strong> with training to upgrade your skills.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Full Insurance Coverage</strong> up to ₹5 Lakhs for accidental protection.</span>
                </li>
              </ul>

              <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                <span>Partner Support:</span>
                <span className="font-bold text-white">9 AM - 9 PM Daily</span>
              </div>
            </div>

          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
          <div className="text-center max-w-xl mx-auto space-y-1 mb-8">
            <h2 className="text-2xl font-extrabold text-slate-900">Partner Advantage</h2>
            <p className="text-xs text-slate-600">Everything you need to run a high-earning service business</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {partnerBenefits.map((benefit, i) => {
              const Icon = benefit.icon;
              return (
                <div key={i} className="p-5 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900">{benefit.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{benefit.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* APPLICATION FORM SECTION */}
        <section id="application-form" className="py-10 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto scroll-mt-24">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
            
            {/* Form Top Banner */}
            <div className="bg-blue-600 text-white p-6 sm:p-8">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-200 uppercase tracking-wider mb-1">
                <Briefcase className="w-4 h-4" />
                <span>Partner Registration</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                Become a Verified HomeFix Professional
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-1 max-w-2xl">
                Fill out the application form below. Our local onboarding coordinator will verify your details and activate your account within 24 hours.
              </p>
            </div>

            {submittedApplicationId ? (
              /* Success Submission Card */
              <div className="p-8 sm:p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-50 text-emerald-600 border-2 border-emerald-200 rounded-full flex items-center justify-center mx-auto animate-in zoom-in-75 duration-300">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2 max-w-lg mx-auto">
                  <span className="text-xs font-extrabold uppercase text-emerald-600 tracking-wider bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                    Application Received Successfully
                  </span>
                  <h3 className="text-2xl font-black text-slate-900">
                    Welcome to the HomeFix Family, {name}!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Your partner application has been assigned reference ID <strong className="text-blue-600">{submittedApplicationId}</strong>. Our city operations manager in <strong className="text-slate-900">{city}</strong> will call you at <strong className="text-slate-900">+91 {phone}</strong> for document verification.
                  </p>
                </div>

                {/* Summary Box */}
                <div className="p-5 bg-slate-50 border border-slate-200 rounded-2xl max-w-md mx-auto text-left space-y-2.5 text-xs">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Application ID:</span>
                    <span className="font-bold text-slate-900">{submittedApplicationId}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Service Trade:</span>
                    <span className="font-bold text-blue-700 capitalize">{category}</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Operating City & Areas:</span>
                    <span className="font-bold text-slate-900">{city} ({areasServed})</span>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="text-slate-500 font-medium">Experience:</span>
                    <span className="font-bold text-slate-900">{experience}+ Years</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Document Uploaded:</span>
                    <span className="font-bold text-emerald-700 flex items-center gap-1">
                      <FileCheck className="w-3.5 h-3.5" />
                      {uploadedFile?.name}
                    </span>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                  <button
                    onClick={() => {
                      setSubmittedApplicationId(null);
                      setName('');
                      setPhone('');
                      setAreasServed('');
                      setIdNumber('');
                    }}
                    className="px-6 py-2.5 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                  <button
                    onClick={() => setIsBecomeProPageOpen(false)}
                    className="px-8 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-200 cursor-pointer"
                  >
                    Back to HomeFix
                  </button>
                </div>
              </div>
            ) : (
              /* Application Form Fields */
              <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-6">
                
                {error && (
                  <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 font-semibold">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{error}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  
                  {/* Field 1: Name */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Full Name <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        placeholder="e.g. Rajesh Sharma"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Field 2: Phone */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Mobile Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-2.5 text-xs font-bold text-slate-500">
                        +91
                      </span>
                      <input
                        type="tel"
                        maxLength={10}
                        placeholder="9876543210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                        className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Field 3: Service Category */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Service Category (Primary Trade) <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as ServiceCategoryType)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      {services.map(s => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                      ))}
                    </select>
                  </div>

                  {/* Field 4: Experience */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Experience in Years <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={experience}
                      onChange={(e) => setExperience(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value={1}>1 - 2 Years (Junior Technician)</option>
                      <option value={3}>3 - 5 Years (Skilled Pro)</option>
                      <option value={7}>6 - 10 Years (Senior Pro)</option>
                      <option value={12}>10+ Years (Master Technician)</option>
                    </select>
                  </div>

                  {/* Field 5: City */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Operating City <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      {cities.map(c => (
                        <option key={c.id} value={c.name}>{c.name} ({c.state})</option>
                      ))}
                    </select>
                  </div>

                  {/* Field 6: Areas Served */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Areas / Localities Served <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        placeholder="e.g. Indirapuram, Noida Sec 62, Vaishali, Crossing Republik"
                        value={areasServed}
                        onChange={(e) => setAreasServed(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                  {/* Field 7a: ID Proof Type */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      Government ID Type <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={idType}
                      onChange={(e) => setIdType(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 cursor-pointer"
                    >
                      <option value="Aadhaar Card">Aadhaar Card</option>
                      <option value="PAN Card">PAN Card</option>
                      <option value="Driving License">Driving License</option>
                      <option value="Voter ID Card">Voter ID Card</option>
                      <option value="ITI / Vocational Skill Certificate">ITI / Vocational Skill Certificate</option>
                    </select>
                  </div>

                  {/* Field 7b: ID Number */}
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-700">
                      ID Document Number <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <FileText className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                      <input
                        type="text"
                        placeholder="e.g. 12-digit Aadhaar or 10-digit PAN"
                        value={idNumber}
                        onChange={(e) => setIdNumber(e.target.value)}
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                      />
                    </div>
                  </div>

                </div>

                {/* Field 7c: ID Verification Upload */}
                <div className="space-y-2 pt-2">
                  <label className="block text-xs font-bold text-slate-700">
                    ID Verification Upload (Photo or PDF) <span className="text-rose-500">*</span>
                  </label>
                  
                  <div className="p-4 rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 hover:bg-slate-100/70 transition-colors flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-slate-900">
                          {uploadedFile ? uploadedFile.name : 'Upload Aadhaar / PAN / Skill Certificate'}
                        </p>
                        <p className="text-[11px] text-slate-500">
                          {uploadedFile ? `File attached (${uploadedFile.size})` : 'Supports JPG, PNG, PDF up to 10MB'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <label className="px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 shadow-xs cursor-pointer">
                        <span>Browse File</span>
                        <input
                          type="file"
                          accept=".jpg,.jpeg,.png,.pdf"
                          onChange={handleFileUpload}
                          className="hidden"
                        />
                      </label>
                      {uploadedFile && (
                        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-xl flex items-center gap-1">
                          <Check className="w-3.5 h-3.5" />
                          Ready
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Terms agreement */}
                <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-[11px] text-slate-600 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>
                    By submitting, you agree to HomeFix’s Partner Terms & Code of Conduct. Your documents will be used exclusively for government ID and police background verification.
                  </span>
                </div>

                {/* Field 8: Submit Application Button */}
                <div className="pt-2 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsBecomeProPageOpen(false)}
                    className="px-5 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-8 py-3 rounded-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 disabled:opacity-50 text-white font-extrabold text-xs shadow-lg shadow-blue-200 transition-all cursor-pointer flex items-center gap-2"
                  >
                    {isSubmitting ? (
                      <span>Submitting Application...</span>
                    ) : (
                      <>
                        <span>Submit Application</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>

              </form>
            )}

          </div>
        </section>

        {/* Real Partner Testimonials */}
        <section className="py-14 bg-slate-100/60 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center max-w-xl mx-auto space-y-1">
              <h2 className="text-2xl font-extrabold text-slate-900">Success Stories from Our Partners</h2>
              <p className="text-xs text-slate-600">Hear from verified technicians working full-time with HomeFix</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {partnerTestimonials.map((t, idx) => (
                <div key={idx} className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed italic">
                      "{t.comment}"
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-slate-900">{t.name}</p>
                      <p className="text-[11px] text-slate-500">{t.trade} • {t.city}</p>
                    </div>
                    <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xl border border-emerald-200">
                      {t.income}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partner FAQ */}
        <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">Frequently Asked Questions</h2>
            <p className="text-xs text-slate-600">Everything you need to know about joining HomeFix as a pro</p>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <h4 className="font-bold text-slate-900">How long does the verification process take?</h4>
              <p className="text-slate-600">Our local city coordinator verifies your skill certificate and ID within 24 hours. You can start receiving bookings immediately after onboarding.</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <h4 className="font-bold text-slate-900">How and when do I get paid?</h4>
              <p className="text-slate-600">For cash payments, you collect directly from the customer. For online UPI payments, earnings are transferred directly to your bank account every Tuesday.</p>
            </div>
            <div className="p-4 bg-white rounded-2xl border border-slate-200 shadow-xs space-y-1">
              <h4 className="font-bold text-slate-900">Do I need to pay any upfront security deposit?</h4>
              <p className="text-slate-600">No, HomeFix has ₹0 joining fee and ₹0 security deposit. We only partner with honest, verified professionals.</p>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} HomeFix Technologies India Pvt Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={() => setIsBecomeProPageOpen(false)} className="hover:text-white cursor-pointer">Customer Home</button>
            <a href="tel:18004663349" className="hover:text-white">Partner Helpline</a>
          </div>
        </div>
      </footer>

    </div>
  );
};
