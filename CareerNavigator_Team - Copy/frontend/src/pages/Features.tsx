import { 
  Brain, 
  Target, 
  Briefcase, 
  Users, 
  GraduationCap, 
  Award,
  TrendingUp,
  FileText,
  MessageSquare,
  Calendar,
  BarChart3,
  Shield,
  Zap,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Features() {
  const mainFeatures = [
    {
      id: "ai-assessment",
      icon: <Brain className="w-12 h-12" />,
      title: "AI Career Assessment",
      description: "Discover your true potential with our advanced AI-powered career assessment tool that analyzes your personality, interests, and aptitudes",
      gradient: "from-purple-500 to-purple-700",
      features: [
        "Comprehensive personality analysis using Big Five and MBTI frameworks",
        "Interest mapping across 50+ career domains with detailed compatibility scores",
        "Aptitude testing for technical, analytical, creative, and interpersonal skills",
        "AI-generated career path recommendations with 95% accuracy rate",
        "Detailed 20-page PDF report with actionable insights and next steps",
        "Comparison with successful professionals in your target fields",
        "Retake option to track your growth and changing interests over time"
      ],
      stats: [
        { label: "Assessment Questions", value: "150+" },
        { label: "Career Paths Analyzed", value: "50+" },
        { label: "Accuracy Rate", value: "95%" },
        { label: "Completion Time", value: "30 min" }
      ]
    },
    {
      id: "skill-gap",
      icon: <Target className="w-12 h-12" />,
      title: "Skill Gap Analysis",
      description: "Identify exactly what skills you need to land your dream job with our intelligent skill gap analysis system",
      gradient: "from-pink-500 to-purple-600",
      features: [
        "Real-time comparison of your skills with industry job requirements",
        "Personalized learning roadmap with timeline and milestones",
        "Curated course recommendations from Coursera, Udemy, edX, and more",
        "Progress tracking dashboard with skill proficiency levels",
        "Skill validation through practical coding challenges and projects",
        "Industry-specific skill requirements updated monthly",
        "Certificate tracking and portfolio building guidance"
      ],
      stats: [
        { label: "Skills Tracked", value: "500+" },
        { label: "Learning Resources", value: "10,000+" },
        { label: "Industries Covered", value: "25+" },
        { label: "Success Rate", value: "92%" }
      ]
    },
    {
      id: "job-matching",
      icon: <Briefcase className="w-12 h-12" />,
      title: "Smart Job Matching",
      description: "Get matched with relevant opportunities from 500+ partner companies using our intelligent job matching algorithm",
      gradient: "from-purple-600 to-purple-800",
      features: [
        "AI-powered job recommendations based on your complete profile",
        "Real-time job alerts via email, SMS, and push notifications",
        "One-click apply with auto-filled applications and cover letters",
        "Application status tracking with interview preparation reminders",
        "Direct connection with hiring managers and recruiters",
        "Salary insights and negotiation tips for each opportunity",
        "Company culture fit analysis to find your ideal workplace"
      ],
      stats: [
        { label: "Partner Companies", value: "500+" },
        { label: "Active Jobs", value: "5,000+" },
        { label: "Avg. Response Time", value: "48 hrs" },
        { label: "Placement Rate", value: "85%" }
      ]
    },
    {
      id: "mentor-connect",
      icon: <Users className="w-12 h-12" />,
      title: "Mentor Connect",
      description: "Get guidance from industry professionals who've been there and successfully navigated their career journeys",
      gradient: "from-purple-500 to-pink-600",
      features: [
        "1-on-1 mentorship sessions with verified industry experts",
        "Group mentoring sessions and live Q&A webinars every week",
        "Career advice through chat, video calls, and email support",
        "Portfolio and project review by professionals in your field",
        "Networking opportunities with 1,000+ alumni across companies",
        "Industry insights and insider tips not available elsewhere",
        "Long-term mentorship relationships for continuous guidance"
      ],
      stats: [
        { label: "Active Mentors", value: "200+" },
        { label: "Industries Represented", value: "30+" },
        { label: "Avg. Experience", value: "10+ yrs" },
        { label: "Satisfaction Rate", value: "98%" }
      ]
    },
    {
      id: "interview-prep",
      icon: <GraduationCap className="w-12 h-12" />,
      title: "Interview Preparation",
      description: "Practice with AI-powered mock interviews and get expert feedback to ace your real interviews",
      gradient: "from-pink-600 to-purple-700",
      features: [
        "AI interviewer with natural conversation flow and follow-up questions",
        "Company-specific interview questions database (Google, Amazon, Microsoft, etc.)",
        "Real-time feedback on answers, body language, and communication skills",
        "Video recording and playback for self-review and improvement",
        "Performance analytics with strengths and areas for improvement",
        "Technical interview practice for coding, system design, and algorithms",
        "Behavioral interview preparation with STAR method guidance"
      ],
      stats: [
        { label: "Interview Questions", value: "10,000+" },
        { label: "Companies Covered", value: "100+" },
        { label: "Practice Sessions", value: "Unlimited" },
        { label: "Success Rate", value: "90%" }
      ]
    },
    {
      id: "resume-builder",
      icon: <FileText className="w-12 h-12" />,
      title: "Resume Builder",
      description: "Create ATS-optimized resumes that get you noticed by recruiters and pass automated screening systems",
      gradient: "from-purple-700 to-purple-900",
      features: [
        "20+ professional templates designed by HR experts and recruiters",
        "ATS optimization to pass automated screening with 95% success rate",
        "AI-powered content suggestions for each section with industry keywords",
        "Multiple format exports (PDF, DOCX, TXT) for different platforms",
        "Version control and A/B testing to optimize your resume",
        "Real-time feedback on resume strength and improvement suggestions",
        "Cover letter generator with personalized content for each job"
      ],
      stats: [
        { label: "Templates Available", value: "20+" },
        { label: "ATS Pass Rate", value: "95%" },
        { label: "Export Formats", value: "5+" },
        { label: "User Rating", value: "4.9/5" }
      ]
    }
  ];

  const additionalFeatures = [
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Career Progress Tracking",
      description: "Monitor your career journey with detailed analytics and insights"
    },
    {
      icon: <MessageSquare className="w-8 h-8" />,
      title: "24/7 AI Career Assistant",
      description: "Get instant answers to your career questions anytime"
    },
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Event & Workshop Calendar",
      description: "Access exclusive career development events and workshops"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Salary Insights",
      description: "Know your worth with real-time salary data and trends"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Privacy & Security",
      description: "Your data is encrypted and never shared without permission"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      title: "Quick Apply",
      description: "Apply to multiple jobs with a single click"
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
              <Zap className="w-4 h-4" />
              POWERFUL FEATURES
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Everything You Need to
              <span className="block mt-2 text-purple-200">
                Succeed in Your Career
              </span>
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              Comprehensive tools and resources designed to accelerate your professional growth
            </p>
          </div>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="space-y-32">
            {mainFeatures.map((feature, index) => (
              <div 
                key={index}
                id={feature.id}
                className="scroll-mt-20"
              >
                <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                  {/* Icon & Title */}
                  <div className="lg:w-1/2">
                    <div className={`inline-flex w-20 h-20 bg-gradient-to-br ${feature.gradient} rounded-2xl items-center justify-center text-white mb-6 shadow-2xl`}>
                      {feature.icon}
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900 mb-4">{feature.title}</h2>
                    <p className="text-xl text-slate-600 mb-8">{feature.description}</p>
                    
                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {feature.stats.map((stat, idx) => (
                        <div key={idx} className="bg-white p-4 rounded-xl border-2 border-purple-200 text-center">
                          <div className="text-2xl font-bold text-purple-600">{stat.value}</div>
                          <div className="text-sm text-slate-600">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                    
                    <Link 
                      to="/register"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white px-6 py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-900 transition-all shadow-lg hover:shadow-xl"
                    >
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>

                  {/* Features List */}
                  <div className="lg:w-1/2">
                    <div className="bg-white p-8 rounded-3xl border-2 border-purple-200 shadow-xl">
                      <h3 className="text-2xl font-bold text-slate-900 mb-6">What You Get:</h3>
                      <ul className="space-y-4">
                        {feature.features.map((item, idx) => (
                          <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                            <span className="text-slate-700 text-lg">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Features Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">And Much More...</h2>
            <p className="text-xl text-slate-600">Additional features to enhance your career journey</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {additionalFeatures.map((feature, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-2xl border-2 border-purple-100 hover:border-purple-400 hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center text-white mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Experience All Features?
          </h2>
          <p className="text-xl text-purple-200 mb-8 max-w-2xl mx-auto">
            Join 10,000+ students who are already using CareerNavigator to accelerate their careers
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-3 bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1"
          >
            Start Free Trial
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
