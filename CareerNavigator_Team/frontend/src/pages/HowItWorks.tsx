import { 
  UserPlus, 
  Brain, 
  Target, 
  Rocket,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Award,
  Briefcase
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "01",
      title: "Create Your Profile",
      subtitle: "Get Started in Minutes",
      description: "Sign up with your email and create your professional profile. Tell us about your education, skills, interests, and career aspirations.",
      icon: <UserPlus className="w-12 h-12" />,
      gradient: "from-purple-500 to-purple-700",
      details: [
        "Quick 5-minute registration process",
        "Import data from LinkedIn or upload resume",
        "Add your education, skills, and experience",
        "Set your career preferences and goals",
        "Complete your profile to unlock all features"
      ],
      image: "👤"
    },
    {
      number: "02",
      title: "Take AI Assessment",
      subtitle: "Discover Your Strengths",
      description: "Complete our comprehensive AI-powered career assessment to understand your personality, interests, aptitudes, and ideal career paths.",
      icon: <Brain className="w-12 h-12" />,
      gradient: "from-pink-500 to-purple-600",
      details: [
        "30-minute comprehensive assessment",
        "Personality analysis using proven models",
        "Interest mapping across 50+ domains",
        "Aptitude testing for various skills",
        "Instant results with detailed PDF report"
      ],
      image: "🧠"
    },
    {
      number: "03",
      title: "Get Personalized Recommendations",
      subtitle: "Your Custom Career Roadmap",
      description: "Receive AI-generated career recommendations, skill gap analysis, and a personalized learning roadmap tailored to your goals.",
      icon: <Target className="w-12 h-12" />,
      gradient: "from-purple-600 to-purple-800",
      details: [
        "Top 5 career paths matched to your profile",
        "Detailed skill gap analysis for each path",
        "Personalized learning roadmap with resources",
        "Job market insights and salary expectations",
        "Timeline and milestones for career transition"
      ],
      image: "🎯"
    },
    {
      number: "04",
      title: "Start Applying & Growing",
      subtitle: "Launch Your Career",
      description: "Apply to matched jobs, practice interviews, connect with mentors, and track your progress as you advance in your career journey.",
      icon: <Rocket className="w-12 h-12" />,
      gradient: "from-pink-600 to-purple-700",
      details: [
        "Browse and apply to matched job opportunities",
        "Practice with AI-powered mock interviews",
        "Connect with industry mentors for guidance",
        "Track applications and interview progress",
        "Continuous learning and skill development"
      ],
      image: "🚀"
    }
  ];

  const benefits = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "95% Success Rate",
      description: "Students who complete all steps land jobs within 3 months"
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: "Trusted by 10,000+",
      description: "Students across India trust CareerNavigator for career guidance"
    },
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "500+ Companies",
      description: "Partner companies actively hiring through our platform"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              SIMPLE & EFFECTIVE
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              How CareerNavigator
              <span className="block mt-2 text-purple-200">
                Works for You
              </span>
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              Your journey from student to professional in 4 simple steps
            </p>
          </div>
        </div>
      </section>

      {/* Steps Timeline */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          {/* Desktop Timeline */}
          <div className="hidden lg:block">
            <div className="relative">

              
              {/* Steps */}
              <div className="relative grid grid-cols-4 gap-8">
                {steps.map((step, index) => (
                  <div key={index} className="relative">
                    {/* Step Number Circle */}
                    <div 
                      className={`relative mx-auto w-24 h-24 bg-gradient-to-br ${step.gradient} rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-2xl cursor-pointer hover:scale-110 transition-transform duration-300 mb-6`}
                      onClick={() => setActiveStep(index)}
                    >
                      {step.number}
                      <div className="absolute -bottom-3 -right-3 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <div className={`w-10 h-10 bg-gradient-to-br ${step.gradient} rounded-full flex items-center justify-center text-white`}>
                          {step.icon}
                        </div>
                      </div>
                    </div>

                    {/* Step Content */}
                    <div className="text-center">
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">{step.title}</h3>
                      <p className="text-purple-600 font-semibold mb-3">{step.subtitle}</p>
                      <p className="text-slate-600">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile Steps */}
          <div className="lg:hidden space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                <div className="flex gap-6">
                  <div className={`flex-shrink-0 w-20 h-20 bg-gradient-to-br ${step.gradient} rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-xl`}>
                    {step.number}
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{step.title}</h3>
                    <p className="text-purple-600 font-semibold mb-2">{step.subtitle}</p>
                    <p className="text-slate-600">{step.description}</p>
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="ml-10 mt-4 mb-4 h-12 w-1 bg-gradient-to-b from-purple-400 to-purple-200"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Step View */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">
                Step {steps[activeStep].number}: {steps[activeStep].title}
              </h2>
              <p className="text-xl text-slate-600">{steps[activeStep].subtitle}</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-white p-12 rounded-3xl border-2 border-purple-200 shadow-2xl">
              <div className="flex flex-col lg:flex-row gap-12 items-center">
                {/* Icon */}
                <div className="lg:w-1/3 text-center">
                  <div className="text-9xl mb-6">{steps[activeStep].image}</div>
                  <div className={`inline-flex w-20 h-20 bg-gradient-to-br ${steps[activeStep].gradient} rounded-2xl items-center justify-center text-white shadow-xl`}>
                    {steps[activeStep].icon}
                  </div>
                </div>

                {/* Details */}
                <div className="lg:w-2/3">
                  <p className="text-xl text-slate-700 mb-6">{steps[activeStep].description}</p>
                  <ul className="space-y-4">
                    {steps[activeStep].details.map((detail, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                        <span className="text-slate-700 text-lg">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Step Navigation */}
            <div className="flex justify-center gap-4 mt-8">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveStep(index)}
                  className={`h-3 rounded-full transition-all duration-300 ${
                    index === activeStep ? 'bg-purple-600 w-12' : 'bg-purple-200 w-3 hover:bg-purple-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Students Love Our Process</h2>
            <p className="text-xl text-slate-600">Proven results that speak for themselves</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{benefit.title}</h3>
                <p className="text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-purple-200 mb-8 max-w-2xl mx-auto">
            Join thousands of students who are already on their path to success
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-3 bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1"
          >
            Get Started Now
            <ArrowRight className="w-6 h-6" />
          </Link>
          <p className="mt-6 text-purple-200">
            Free trial • No credit card required • Start in 5 minutes
          </p>
        </div>
      </section>
    </div>
  );
}
