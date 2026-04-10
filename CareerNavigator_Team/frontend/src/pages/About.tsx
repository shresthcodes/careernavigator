import { 
  Target, 
  Heart, 
  Users, 
  Award,
  TrendingUp,
  Globe,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Briefcase,
  GraduationCap,
  Shield
} from 'lucide-react';
import { Link } from 'react-router-dom';

export default function About() {
  const stats = [
    { number: "10,000+", label: "Students Placed", icon: <Users className="w-8 h-8" /> },
    { number: "500+", label: "Partner Companies", icon: <Briefcase className="w-8 h-8" /> },
    { number: "95%", label: "Success Rate", icon: <TrendingUp className="w-8 h-8" /> },
    { number: "50+", label: "Career Domains", icon: <Globe className="w-8 h-8" /> }
  ];

  const values = [
    {
      icon: <Target className="w-10 h-10" />,
      title: "Student-First Approach",
      description: "Every decision we make is centered around what's best for students and their career success",
      gradient: "from-purple-500 to-purple-700"
    },
    {
      icon: <Heart className="w-10 h-10" />,
      title: "Empathy & Support",
      description: "We understand the challenges of career transitions and provide compassionate guidance throughout",
      gradient: "from-pink-500 to-purple-600"
    },
    {
      icon: <Award className="w-10 h-10" />,
      title: "Excellence in Everything",
      description: "We strive for excellence in our technology, content, and support to deliver the best experience",
      gradient: "from-purple-600 to-purple-800"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Trust & Transparency",
      description: "We build trust through honest communication, data privacy, and transparent processes",
      gradient: "from-pink-600 to-purple-700"
    }
  ];

  const team = [
    {
      name: "Dr. Rajesh Kumar",
      role: "Founder & CEO",
      image: "👨‍💼",
      bio: "Former Google engineer with 15+ years in EdTech"
    },
    {
      name: "Priya Sharma",
      role: "Head of AI & Technology",
      image: "👩‍💻",
      bio: "AI researcher from IIT Delhi, published 20+ papers"
    },
    {
      name: "Amit Patel",
      role: "Head of Career Services",
      image: "👨‍🎓",
      bio: "Career counselor with 10+ years helping students"
    },
    {
      name: "Sneha Reddy",
      role: "Head of Partnerships",
      image: "👩‍💼",
      bio: "Built partnerships with 500+ companies"
    }
  ];

  const milestones = [
    { year: "2020", event: "CareerNavigator founded with a vision to democratize career guidance" },
    { year: "2021", event: "Launched AI-powered career assessment tool, reached 1,000 students" },
    { year: "2022", event: "Partnered with 100+ companies, expanded to 10 cities across India" },
    { year: "2023", event: "Crossed 5,000 successful placements, launched mentor connect program" },
    { year: "2024", event: "Reached 10,000+ students, 500+ partner companies, 95% success rate" }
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
              OUR STORY
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-6">
              Empowering Students to
              <span className="block mt-2 text-purple-200">
                Build Successful Careers
              </span>
            </h1>
            <p className="text-xl text-purple-100 mb-8">
              We're on a mission to make quality career guidance accessible to every student in India
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Mission */}
              <div className="bg-gradient-to-br from-purple-50 to-white p-10 rounded-3xl border-2 border-purple-200 shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-2xl flex items-center justify-center text-white mb-6">
                  <Target className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Mission</h2>
                <p className="text-lg text-slate-700 leading-relaxed">
                  To democratize career guidance by providing AI-powered, personalized career planning tools 
                  that help every student discover their potential and land their dream job, regardless of their 
                  background or location.
                </p>
              </div>

              {/* Vision */}
              <div className="bg-gradient-to-br from-pink-50 to-white p-10 rounded-3xl border-2 border-pink-200 shadow-xl">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-600 to-purple-700 rounded-2xl flex items-center justify-center text-white mb-6">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Vision</h2>
                <p className="text-lg text-slate-700 leading-relaxed">
                  To become India's most trusted career platform, helping 1 million students transition from 
                  college to successful careers by 2030, and setting the global standard for AI-powered 
                  career guidance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Impact in Numbers</h2>
            <p className="text-xl text-slate-600">Making a real difference in students' lives</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {stats.map((stat, index) => (
              <div 
                key={index}
                className="bg-white p-8 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300 text-center"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-purple-800 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                  {stat.icon}
                </div>
                <div className="text-4xl font-bold text-purple-600 mb-2">{stat.number}</div>
                <div className="text-slate-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-slate-600">The principles that guide everything we do</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-purple-50 to-white p-8 rounded-3xl border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${value.gradient} rounded-2xl flex items-center justify-center text-white mb-6`}>
                  {value.icon}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{value.title}</h3>
                <p className="text-slate-700 text-lg leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Journey</h2>
            <p className="text-xl text-slate-600">From a small startup to India's leading career platform</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-200 via-purple-400 to-purple-200 -translate-x-1/2"></div>

              {/* Milestones */}
              <div className="space-y-12">
                {milestones.map((milestone, index) => (
                  <div 
                    key={index}
                    className={`relative flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8`}
                  >
                    {/* Content */}
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                      <div className="bg-white p-6 rounded-2xl border-2 border-purple-200 shadow-lg hover:shadow-xl transition-all">
                        <div className="text-2xl font-bold text-purple-600 mb-2">{milestone.year}</div>
                        <p className="text-slate-700 text-lg">{milestone.event}</p>
                      </div>
                    </div>

                    {/* Circle */}
                    <div className="hidden md:block absolute left-1/2 w-6 h-6 bg-purple-600 rounded-full border-4 border-white shadow-lg -translate-x-1/2"></div>

                    {/* Spacer */}
                    <div className="hidden md:block md:w-1/2"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-purple-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Why Students Choose CareerNavigator</h2>
            </div>

            <div className="bg-white p-10 rounded-3xl border-2 border-purple-200 shadow-2xl">
              <ul className="space-y-6">
                {[
                  "AI-powered personalized career guidance tailored to your unique profile",
                  "Comprehensive skill gap analysis with actionable learning roadmaps",
                  "Direct access to 500+ partner companies actively hiring",
                  "Expert mentorship from industry professionals who've been there",
                  "Proven track record with 95% success rate and 10,000+ placements",
                  "Continuous support throughout your entire career journey",
                  "Data privacy and security - your information is always protected",
                  "Free trial with no credit card required to get started"
                ].map((point, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <CheckCircle2 className="w-7 h-7 text-green-500 flex-shrink-0 mt-1" />
                    <span className="text-slate-700 text-lg">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join Our Growing Community
          </h2>
          <p className="text-xl text-purple-200 mb-8 max-w-2xl mx-auto">
            Be part of 10,000+ students who are building successful careers with CareerNavigator
          </p>
          <Link
            to="/register"
            className="inline-flex items-center gap-3 bg-white text-purple-600 px-10 py-4 rounded-xl font-bold text-lg hover:bg-purple-50 transition-all duration-300 shadow-2xl hover:shadow-purple-500/50 hover:-translate-y-1"
          >
            Start Your Journey Today
            <ArrowRight className="w-6 h-6" />
          </Link>
          <p className="mt-6 text-purple-200">
            Free trial • No credit card required • Join in 5 minutes
          </p>
        </div>
      </section>
    </div>
  );
}
