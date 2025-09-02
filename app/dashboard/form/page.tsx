'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Calendar as CalendarIcon } from 'lucide-react';
import { format } from 'date-fns';

// Helper function to count words
const countWords = (text: string) => {
  return text?.trim().split(/\s+/).filter(word => word.length > 0).length || 0;
};

// Custom validation for word count
const wordCountValidation = (minWords: number, message: string) => 
  z.string().refine((text) => countWords(text) >= minWords, message);

// Zod validation schema
const registrationSchema = z.object({
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  institution: z.string().min(2, "Institution name is required"),
  yearOfStudy: z.string().min(1, "Please select your year of study"),
  phoneNumber: z.string().min(10, "Please enter a valid phone number"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  city: z.string().min(2, "City is required"),
  primaryTrack: z.string().min(1, "Please select a primary track"),
  gender: z.string().min(1, "Please select your gender"),
  attendedBefore: z.string().min(1, "Please select an option"),
  howDidYouHear: z.string().min(1, "Please select how you heard about RBH"),
  background: z.string().min(50, "Please provide at least 50 characters about your background"),
  gitLink: z.string().optional(),
  realWorldProblem: wordCountValidation(80, "Please write at least 80 words"),
  uniquePerspective: z.string().min(50, "Please describe your unique perspective"),
  proposedSolution: wordCountValidation(120, "Please provide at least 120 words"),
  risks: wordCountValidation(50, "Please provide at least 50 words describing three risks"),
  socialImpact: z.string().min(50, "Please describe how you'll measure social impact"),
  pitchVideoLink: z.string().url("Please provide a valid video URL"),
  availableForBothPhases: z.boolean().refine(val => val === true, "You must be available for both phases"),
  agreeToConduct: z.boolean().refine(val => val === true, "You must agree to the code of conduct"),
  consentToMarketing: z.boolean(),
  hypotheticalResponse: wordCountValidation(200, "Please provide at least 200 words")
});

type FormData = z.infer<typeof registrationSchema>;

export default function RBHRegistrationForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>();

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch
  } = useForm<FormData>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      availableForBothPhases: false,
      agreeToConduct: false,
      consentToMarketing: false,
    }
  });

  const watchedFields = watch();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log('Registration submitted:', data);
      setSubmitSuccess(true);
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
    }
    // Note: We don't set isSubmitting to false on success to keep form disabled
  };

  const wordCount = (text: string) => {
    return countWords(text);
  };

  const handleDateSelect = (date: Date | undefined) => {
    if (submitSuccess) return; // Prevent interaction after submission
    setSelectedDate(date);
    if (date) {
      const formattedDate = format(date, 'dd/MM/yyyy');
      setValue('dateOfBirth', formattedDate);
    }
  };

  const isFormDisabled = submitSuccess || isSubmitting;

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl font-bold text-center">
            Registration Form
            </CardTitle>
            <CardDescription className="text-center text-lg">
              {/* Join us in building solutions for India's challenges */}
            </CardDescription>
          </CardHeader>
          
          <CardContent className="p-8">
            {submitSuccess && (
              <Alert className="mb-6">
                <AlertDescription className="text-lg">
                  🎉 Registration submitted successfully! We'll review your application and get back to you soon.
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Basic Information */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">1</span>
                  Basic Information
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      {...register('fullName')}
                      className={errors.fullName ? 'border-red-500' : ''}
                      placeholder="Enter your full name"
                      disabled={isFormDisabled}
                    />
                    {errors.fullName && <p className="text-sm text-red-600">{errors.fullName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register('email')}
                      className={errors.email ? 'border-red-500' : ''}
                      placeholder="your.email@example.com"
                      disabled={isFormDisabled}
                    />
                    {errors.email && <p className="text-sm text-red-600">{errors.email.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="institution">Institution *</Label>
                    <Input
                      id="institution"
                      {...register('institution')}
                      className={errors.institution ? 'border-red-500' : ''}
                      placeholder="Your university/college name"
                      disabled={isFormDisabled}
                    />
                    {errors.institution && <p className="text-sm text-red-600">{errors.institution.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="yearOfStudy">Year of Study / Graduation *</Label>
                    <Select onValueChange={(value) => setValue('yearOfStudy', value)} disabled={isFormDisabled}>
                      <SelectTrigger className={errors.yearOfStudy ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select your year" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1st-year">1st Year</SelectItem>
                        <SelectItem value="2nd-year">2nd Year</SelectItem>
                        <SelectItem value="3rd-year">3rd Year</SelectItem>
                        <SelectItem value="4th-year">4th Year</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.yearOfStudy && <p className="text-sm text-red-600">{errors.yearOfStudy.message}</p>}
                  </div>
                </div>
              </section>

              <Separator className="my-8" />

              {/* Personal Details */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">2</span>
                  Personal Details
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="phoneNumber">Phone Number *</Label>
                    <Input
                      id="phoneNumber"
                      {...register('phoneNumber')}
                      className={errors.phoneNumber ? 'border-red-500' : ''}
                      placeholder="+91 9876543210"
                      disabled={isFormDisabled}
                    />
                    {errors.phoneNumber && <p className="text-sm text-red-600">{errors.phoneNumber.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="dateOfBirth">Date of Birth / Age *</Label>
                    <div className="flex gap-2">
                      <Input
                        id="dateOfBirth"
                        {...register('dateOfBirth')}
                        className={errors.dateOfBirth ? 'border-red-500' : ''}
                        placeholder="DD/MM/YYYY"
                        value={watchedFields.dateOfBirth || ''}
                        onChange={(e) => setValue('dateOfBirth', e.target.value)}
                        disabled={isFormDisabled}
                      />
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            size="icon"
                            className={errors.dateOfBirth ? 'border-red-500' : ''}
                            disabled={isFormDisabled}
                          >
                            <CalendarIcon className="h-4 w-4" />
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            mode="single"
                            selected={selectedDate}
                            onSelect={handleDateSelect}
                            disabled={(date) =>
                              date > new Date() || date < new Date("1900-01-01") || isFormDisabled
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    {errors.dateOfBirth && <p className="text-sm text-red-600">{errors.dateOfBirth.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="city">City (where you'll be traveling from) *</Label>
                    <Input
                      id="city"
                      {...register('city')}
                      className={errors.city ? 'border-red-500' : ''}
                      placeholder="Enter your city"
                      disabled={isFormDisabled}
                    />
                    {errors.city && <p className="text-sm text-red-600">{errors.city.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="primaryTrack">Primary Track Choice *</Label>
                    <Select onValueChange={(value) => setValue('primaryTrack', value)} disabled={isFormDisabled}>
                      <SelectTrigger className={errors.primaryTrack ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select your primary track" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="education-for-all">Education for All</SelectItem>
                        <SelectItem value="sustainable-livelihoods">Sustainable Livelihoods</SelectItem>
                        <SelectItem value="health-wellbeing">Health & Well‑being</SelectItem>
                        <SelectItem value="climate-action">Climate Action</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.primaryTrack && <p className="text-sm text-red-600">{errors.primaryTrack.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender *</Label>
                    <Select onValueChange={(value) => setValue('gender', value)} disabled={isFormDisabled}>
                      <SelectTrigger className={errors.gender ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Male</SelectItem>
                        <SelectItem value="female">Female</SelectItem>
                        <SelectItem value="non-binary">Non-binary</SelectItem>
                        <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.gender && <p className="text-sm text-red-600">{errors.gender.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="attendedBefore">Have you attended RBH before? *</Label>
                    <Select onValueChange={(value) => setValue('attendedBefore', value)} disabled={isFormDisabled}>
                      <SelectTrigger className={errors.attendedBefore ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="no">No, first time</SelectItem>
                        <SelectItem value="2024">2024</SelectItem>
                        <SelectItem value="2023">2023</SelectItem>
                        <SelectItem value="2022">2022</SelectItem>
                        <SelectItem value="multiple">Multiple years</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.attendedBefore && <p className="text-sm text-red-600">{errors.attendedBefore.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="howDidYouHear">How did you hear about RBH? *</Label>
                    <Select onValueChange={(value) => setValue('howDidYouHear', value)} disabled={isFormDisabled}>
                      <SelectTrigger className={errors.howDidYouHear ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="social-media">Social Media</SelectItem>
                        <SelectItem value="friend-referral">Friend Referral</SelectItem>
                        <SelectItem value="university">University/College</SelectItem>
                        <SelectItem value="previous-participant">Previous Participant</SelectItem>
                        <SelectItem value="website">Website</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.howDidYouHear && <p className="text-sm text-red-600">{errors.howDidYouHear.message}</p>}
                  </div>
                </div>
              </section>

              <Separator className="my-8" />

              {/* Background & Experience */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">3</span>
                  Background & Experience
                </h2>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="background">Tell us about your background *</Label>
                    <p className="text-sm text-muted-foreground">What are you currently studying and what experience do you have?</p>
                    <Textarea
                      id="background"
                      {...register('background')}
                      className={errors.background ? 'border-destructive' : ''}
                      placeholder="Describe your current studies, relevant experience, hackathon participation, projects..."
                      rows={4}
                      disabled={isFormDisabled}
                    />
                    {errors.background && <p className="text-sm text-destructive">{errors.background.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="gitLink">Link to Git / projects / portfolio (Optional)</Label>
                    <Input
                      id="gitLink"
                      {...register('gitLink')}
                      placeholder="https://github.com/yourusername"
                      disabled={isFormDisabled}
                    />
                  </div>
                </div>
              </section>

              <Separator className="my-8" />

              {/* Motivation & Context */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">4</span>
                  Motivation & Context 
                </h2>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="realWorldProblem">In 100 words, describe a real-world problem in India you care about and why? *</Label>
                    <Textarea
                      id="realWorldProblem"
                      {...register('realWorldProblem')}
                      className={errors.realWorldProblem ? 'border-red-500' : ''}
                      placeholder="Describe the problem and why it matters to you..."
                      rows={4}
                      disabled={isFormDisabled}
                    />
                    <div className="flex justify-between items-center">
                      {errors.realWorldProblem && <p className="text-sm text-red-600">{errors.realWorldProblem.message}</p>}
                      <p className="text-sm text-gray-500">Words: {wordCount(watchedFields.realWorldProblem)}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="uniquePerspective">What unique perspective do you bring? *</Label>
                    <Textarea
                      id="uniquePerspective"
                      {...register('uniquePerspective')}
                      className={errors.uniquePerspective ? 'border-red-500' : ''}
                      placeholder="Describe your unique perspective..."
                      rows={3}
                      disabled={isFormDisabled}
                    />
                    {errors.uniquePerspective && <p className="text-sm text-red-600">{errors.uniquePerspective.message}</p>}
                  </div>
                </div>
              </section>

              <Separator className="my-8" />

              {/* Idea & Innovation */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">5</span>
                  Idea & Innovation
                </h2>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="proposedSolution">Summarize your proposed solution in 150 words *</Label>
                    <Textarea
                      id="proposedSolution"
                      {...register('proposedSolution')}
                      className={errors.proposedSolution ? 'border-red-500' : ''}
                      placeholder="Describe your solution and innovation..."
                      rows={5}
                      disabled={isFormDisabled}
                    />
                    <div className="flex justify-between items-center">
                      {errors.proposedSolution && <p className="text-sm text-red-600">{errors.proposedSolution.message}</p>}
                      <p className="text-sm text-gray-500">Words: {wordCount(watchedFields.proposedSolution)}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="risks">List three risks and how you'd address them *</Label>
                    <Textarea
                      id="risks"
                      {...register('risks')}
                      className={errors.risks ? 'border-red-500' : ''}
                      placeholder="1. Risk: ... Solution: ..."
                      rows={4}
                      disabled={isFormDisabled}
                    />
                    {errors.risks && <p className="text-sm text-red-600">{errors.risks.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="socialImpact">How will you measure social impact? *</Label>
                    <Textarea
                      id="socialImpact"
                      {...register('socialImpact')}
                      className={errors.socialImpact ? 'border-red-500' : ''}
                      placeholder="Describe your impact measurement strategy..."
                      rows={3}
                      disabled={isFormDisabled}
                    />
                    {errors.socialImpact && <p className="text-sm text-red-600">{errors.socialImpact.message}</p>}
                  </div>
                </div>
              </section>

              <Separator className="my-8" />

              {/* Technical & Logistics */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">6</span>
                  Technical & Logistics
                </h2>
                
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="pitchVideoLink">1-minute pitch video link (YouTube/Vimeo) *</Label>
                    <Input
                      id="pitchVideoLink"
                      {...register('pitchVideoLink')}
                      className={errors.pitchVideoLink ? 'border-destructive' : ''}
                      placeholder="https://youtube.com/watch?v=..."
                      disabled={isFormDisabled}
                    />
                    {errors.pitchVideoLink && <p className="text-sm text-destructive">{errors.pitchVideoLink.message}</p>}
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="availableForBothPhases"
                        onCheckedChange={(checked) => setValue('availableForBothPhases', Boolean(checked))}
                        disabled={isFormDisabled}
                      />
                      <Label htmlFor="availableForBothPhases">
                        Available for both phases (Sept 11 – Oct 11, 2025 online; Jan 17 – 19, 2026 onsite)? *
                      </Label>
                    </div>
                    {errors.availableForBothPhases && <p className="text-sm text-destructive">{errors.availableForBothPhases.message}</p>}

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="agreeToConduct"
                        onCheckedChange={(checked) => setValue('agreeToConduct', Boolean(checked))}
                        disabled={isFormDisabled}
                      />
                      <Label htmlFor="agreeToConduct">
                        Agree to hackathon code of conduct and intellectual property guidelines? *
                      </Label>
                    </div>
                    {errors.agreeToConduct && <p className="text-sm text-destructive">{errors.agreeToConduct.message}</p>}

                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="consentToMarketing"
                        onCheckedChange={(checked) => setValue('consentToMarketing', Boolean(checked))}
                        disabled={isFormDisabled}
                      />
                      <Label htmlFor="consentToMarketing">
                        Consent to marketing emails from sponsors? *
                      </Label>
                    </div>
                  </div>
                </div>
              </section>

              <Separator className="my-8" />

              {/* Hypothetical Question */}
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center">
                  <span className="rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3 bg-primary text-primary-foreground">7</span>
                  Hypothetical Question
                </h2>
                
                <div className="space-y-4">
                  <div className="bg-muted p-4 rounded-lg border-l-4 border-primary">
                    <p className="text-sm leading-relaxed">
                      <strong>Scenario:</strong> In Round 2 at Ashoka University, your interdisciplinary team learns 36 hours before the final pitch that your working prototype not only fails a key technical requirement but also lacks the innovative edge you promised judges in Round 1. You still have time to pivot—yet you must balance fixing the flaw, ideating a new differentiator, coordinating with teammates, and polishing the final presentation. In 200–250 words, describe:
                      <br/>1. How you'd re‐prioritize tasks and roles across your team to tackle both the technical fix and the innovation boost.
                      <br/>2. What process you'd follow to ensure high quality under this time pressure (e.g., testing, peer‐reviews, incremental milestones).
                      <br/>3. How you'd maintain morale and ownership among all members.
                      <br/>4. One concrete idea you'd introduce or refine to make your project truly stand out.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="hypotheticalResponse">Your response (200-250 words) *</Label>
                    <Textarea
                      id="hypotheticalResponse"
                      {...register('hypotheticalResponse')}
                      className={errors.hypotheticalResponse ? 'border-destructive' : ''}
                      placeholder="Describe your crisis management approach..."
                      rows={8}
                      disabled={isFormDisabled}
                    />
                    <div className="flex justify-between items-center">
                      {errors.hypotheticalResponse && <p className="text-sm text-destructive">{errors.hypotheticalResponse.message}</p>}
                      <p className="text-sm text-muted-foreground">Words: {wordCount(watchedFields.hypotheticalResponse)}</p>
                    </div>
                  </div>
                </div>
              </section>

              <div className="pt-8">
                <Button
                  type="submit"
                  className="w-full font-semibold py-4 text-lg"
                  disabled={isFormDisabled}
                  size="lg"
                >
                  {isSubmitting ? 'Submitting...' : submitSuccess ? 'Submitted Successfully' : 'Submit Registration'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}