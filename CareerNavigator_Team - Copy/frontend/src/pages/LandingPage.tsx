import { Link } from 'react-router-dom';
import { 
  Users, 
  Briefcase, 
  Award,
  CheckCircle2,
  ArrowRight,
  Star,
  GraduationCap,
  Target,
  Zap,
  Sparkles,
  TrendingUp,
  Brain,
  Rocket
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useAuthStore } from '../store/authStore';

export default function LandingPage() {
  const { isAuthenticated } = useAuthStore();
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    const interval = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Software Engineer at Google",
      image: "👨‍💻",
      text: "CareerNavigator helped me identify my strengths and land my dream job at Google!"
    },
    {
      name: "Priya Patel",
      role: "Data Scientist at Microsoft",
      image: "👩‍💼",
      text: "The skill gap analysis was a game-changer. Got placed in just 3 months!"
    },
    {
      name: "Amit Kumar",
      role: "Product Manager at Amazon",
      image: "👨‍💼",
      text: "Best career guidance platform for students. Highly recommended!"
    }
  ];

  return (
    <div className="min-h-screen bg-white overflow-hidden">
      {/* Hero Section - Ultra Modern Purple Design */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 pt-20 pb-32 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '4s'}}></div>
        </div>
        
        {/* Floating Particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full opacity-20 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${5 + Math.random() * 10}s`
              }}
            />
          ))}
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className={`space-y-8 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg text-white px-4 py-2 rounded-full text-sm font-medium animate-pulse">
                <Sparkles className="w-4 h-4" />
                <span>Trusted by 10,000+ Students Across India</span>
              </div>

              <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
                Your Dream Career
                <span className="block mt-2 bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent animate-fadeInUp">
                  Starts Here
                </span>
              </h1>

              <p className="text-xl text-purple-100 leading-relaxed">
                Get AI-powered career guidance, discover your perfect job match, 
                and accelerate your professional growth with India's most trusted career platform.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                {isAuthenticated ? (
                  <Link 
                    to="/dashboard" 
                    className="group inline-flex items-center justify-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-purple-50 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1 hover:scale-105"
                  >
                    Go to Dashboard
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                ) : (
                  <>
                    <Link 
                      to="/register" 
                      className="group inline-flex items-center justify-center gap-2 bg-white text-purple-600 px-8 py-4 rounded-xl font-bold hover:bg-purple-50 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1 hover:scale-105"
                    >
                      Start Free Trial
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                    
                    <Link 
                      to="/login" 
                      className="inline-flex items-center justify-center gap-2 bg-purple-800/50 backdrop-blur-lg text-white px-8 py-4 rounded-xl font-bold border-2 border-white/30 hover:bg-purple-700/50 transition-all duration-300 hover:scale-105"
                    >
                      Sign In
                    </Link>
                  </>
                )}
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center gap-6 pt-4">
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-green-300" />
                  <span className="text-sm">Free Trial Available</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-green-300" />
                  <span className="text-sm">AI-Powered Matching</span>
                </div>
                <div className="flex items-center gap-2 text-white">
                  <CheckCircle2 className="w-5 h-5 text-green-300" />
                  <span className="text-sm">500+ Companies</span>
                </div>
              </div>
            </div>

            {/* Right Content - Animated Stats Cards */}
            <div className={`grid grid-cols-2 gap-6 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {[
                { number: "10K+", label: "Students Placed", color: "from-purple-400 to-purple-600", icon: <Users className="w-8 h-8" /> },
                { number: "500+", label: "Partner Companies", color: "from-pink-400 to-pink-600", icon: <Briefcase className="w-8 h-8" /> },
                { number: "95%", label: "Success Rate", color: "from-purple-500 to-purple-700", icon: <TrendingUp className="w-8 h-8" /> },
                { number: "4.9★", label: "User Rating", color: "from-pink-500 to-purple-600", icon: <Star className="w-8 h-8 fill-current" /> }
              ].map((stat, index) => (
                <div 
                  key={index}
                  className={`bg-white/10 backdrop-blur-lg p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:-translate-y-2 animate-fadeInUp`}
                  style={{animationDelay: `${index * 0.1}s`}}
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center text-white mb-3 animate-pulse`}>
                    {stat.icon}
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-purple-200">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Companies Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <p className="text-center text-slate-600 mb-8 font-medium animate-fadeInUp">
            Students from CareerNavigator work at top companies
          </p>
          <div className="flex flex-wrap justify-center items-center gap-12 animate-fadeInUp stagger-1">
            {['Google', 'Microsoft', 'Amazon', 'Flipkart', 'TCS', 'Infosys'].map((company, index) => (
              <div 
                key={index}
                className="text-3xl font-bold text-slate-400 hover:text-purple-600 transition-all duration-300 hover:scale-110 cursor-pointer"
              >
                {company}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section - Ultra Modern */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fadeInUp">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Sparkles className="w-4 h-4" />
              FEATURES
            </div>
            <h2 className="text-5xl font-extrabold text-slate-900 mb-4">
              Everything You Need to
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Succeed in Your Career
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Comprehensive tools and resources to guide your journey from college to your dream job
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Brain className="w-10 h-10" />,
                title: "AI Career Assessment",
                description: "Discover your strengths, interests, and ideal career paths with our AI-powered assessment tool",
                gradient: "from-purple-500 to-purple-700",
                link: "/features#ai-assessment"
              },
              {
                icon: <Target className="w-10 h-10" />,
                title: "Skill Gap Analysis",
                description: "Identify missing skills and get personalized learning roadmaps to bridge the gap",
                gradient: "from-pink-500 to-purple-600",
                link: "/features#skill-gap"
              },
              {
                icon: <Briefcase className="w-10 h-10" />,
                title: "Smart Job Matching",
                description: "Get matched with relevant job opportunities from 500+ partner companies",
                gradient: "from-purple-600 to-purple-800",
                link: "/features#job-matching"
              },
              {
                icon: <Users className="w-10 h-10" />,
                title: "Mentor Connect",
                description: "Connect with industry professionals for guidance and career advice",
                gradient: "from-purple-500 to-pink-600",
                link: "/features#mentor-connect"
              },
              {
                icon: <GraduationCap className="w-10 h-10" />,
                title: "Interview Prep",
                description: "Practice with AI-powered mock interviews and get real-time feedback",
                gradient: "from-pink-600 to-purple-700",
                link: "/features#interview-prep"
              },
              {
                icon: <Award className="w-10 h-10" />,
                title: "Resume Builder",
                description: "Create professional ATS-optimized resumes that stand out to recruiters",
                gradient: "from-purple-700 to-purple-900",
                link: "/features#resume-builder"
              }
            ].map((feature, index) => (
              <Link
                key={index}
                to={feature.link}
                className="group relative bg-white p-8 rounded-3xl border-2 border-purple-100 hover:border-purple-400 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 animate-fadeInUp hover:-translate-y-2 block"
                style={{animationDelay: `${index * 0.1}s`}}
              >
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-3xl transition-opacity duration-500`}></div>
                
                <div className={`relative w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                  {feature.icon}
                </div>
                <h3 className="relative text-2xl font-bold text-slate-900 mb-3 group-hover:text-purple-600 transition-colors">{feature.title}</h3>
                <p className="relative text-slate-600 leading-relaxed">{feature.description}</p>
                
                {/* Hover Arrow */}
                <div className="relative mt-4 flex items-center gap-2 text-purple-600 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="font-semibold">Learn more</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works - Modern Timeline */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Rocket className="w-4 h-4" />
              HOW IT WORKS
            </div>
            <h2 className="text-5xl font-extrabold text-slate-900 mb-4">
              Get Started in
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                4 Simple Steps
              </span>
            </h2>
          </div>

          <div className="max-w-5xl mx-auto">
            {[
              {
                step: "01",
                title: "Create Your Profile",
                description: "Sign up and tell us about your education, skills, and career goals",
                icon: <Users className="w-8 h-8" />
              },
              {
                step: "02",
                title: "Take AI Assessment",
                description: "Complete our comprehensive career assessment to discover your strengths",
                icon: <Brain className="w-8 h-8" />
              },
              {
                step: "03",
                title: "Get Recommendations",
                description: "Receive personalized career paths and job matches based on your profile",
                icon: <Target className="w-8 h-8" />
              },
              {
                step: "04",
                title: "Start Applying",
                description: "Apply to jobs, connect with mentors, and track your progress",
                icon: <Rocket className="w-8 h-8" />
              }
            ].map((item, index) => (
              <div key={index} className="flex gap-8 mb-12 last:mb-0 animate-fadeInUp" style={{animationDelay: `${index * 0.2}s`}}>
                <div className="flex-shrink-0">
                  <div className="relative w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 text-white rounded-2xl flex items-center justify-center text-3xl font-bold shadow-2xl shadow-purple-500/50 hover:scale-110 transition-transform duration-300">
                    {item.step}
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-600 rounded-xl flex items-center justify-center text-white">
                      {item.icon}
                    </div>
                  </div>
                </div>
                <div className="flex-grow bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 hover:-translate-y-1">
                  <h3 className="text-3xl font-bold text-slate-900 mb-3">{item.title}</h3>
                  <p className="text-slate-600 text-lg leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials - Ultra Modern */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '50px 50px'}}></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-lg text-white px-4 py-2 rounded-full text-sm font-bold mb-4">
              <Star className="w-4 h-4 fill-current" />
              SUCCESS STORIES
            </div>
            <h2 className="text-5xl font-extrabold text-white mb-4">
              Hear from Students Who
              <span className="block mt-2 text-purple-200">
                Found Their Dream Careers
              </span>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-xl p-12 rounded-3xl border border-white/20 shadow-2xl">
              <div className="flex items-center gap-6 mb-6">
                <div className="text-7xl animate-bounce">{testimonials[activeTestimonial].image}</div>
                <div>
                  <div className="text-3xl font-bold text-white">{testimonials[activeTestimonial].name}</div>
                  <div className="text-purple-200 font-medium text-lg">{testimonials[activeTestimonial].role}</div>
                </div>
              </div>
              <p className="text-2xl text-white leading-relaxed italic">
                "{testimonials[activeTestimonial].text}"
              </p>
              <div className="flex gap-3 mt-8 justify-center">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveTestimonial(index)}
                    className={`h-3 rounded-full transition-all duration-300 ${
                      index === activeTestimonial ? 'bg-white w-12' : 'bg-white/40 w-3 hover:bg-white/60'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section - Ultra Modern */}
      <section className="py-24 bg-gradient-to-br from-purple-50 via-white to-purple-50 relative overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-float" style={{animationDelay: '2s'}}></div>
        </div>

        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-bold mb-6 animate-pulse">
              <Zap className="w-4 h-4" />
              LIMITED TIME OFFER
            </div>
            <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6">
              Ready to Start Your
              <span className="block mt-2 bg-gradient-to-r from-purple-600 to-purple-800 bg-clip-text text-transparent">
                Career Journey?
              </span>
            </h2>
            <p className="text-2xl mb-10 text-slate-600">
              Join 10,000+ students who found their dream careers with CareerNavigator
            </p>
            {isAuthenticated ? (
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-purple-900 transition-all duration-300 shadow-2xl shadow-purple-500/50 hover:shadow-purple-600/60 hover:-translate-y-2 hover:scale-105"
              >
                Go to Dashboard
                <ArrowRight className="w-6 h-6" />
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-purple-800 text-white px-12 py-6 rounded-2xl font-bold text-xl hover:from-purple-700 hover:to-purple-900 transition-all duration-300 shadow-2xl shadow-purple-500/50 hover:shadow-purple-600/60 hover:-translate-y-2 hover:scale-105"
                >
                  Get Started for Free
                  <ArrowRight className="w-6 h-6" />
                </Link>
                <p className="mt-6 text-slate-500 text-sm">
                  Start with free trial • Flexible plans available • Join 10,000+ students
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
