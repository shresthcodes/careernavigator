import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  Briefcase, 
  FileText,
  CheckCircle,
  Clock,
  ArrowRight,
  Target,
  Award
} from 'lucide-react';
import { useAuthStore } from '../store/authStore';

export default function Dashboard() {
  const user = useAuthStore((state) => state.user);
  const [stats] = useState({
    profileCompletion: 60,
    jobsApplied: 5,
    interviewsScheduled: 2,
    skillsAdded: 8
  });

  const quickActions = [
    { icon: <User className="w-6 h-6" />, title: "Complete Profile", link: "/profile", color: "from-purple-500 to-purple-700" },
    { icon: <Briefcase className="w-6 h-6" />, title: "Browse Jobs", link: "/jobs", color: "from-blue-500 to-blue-700" },
    { icon: <Target className="w-6 h-6" />, title: "Take Assessment", link: "/career-dna", color: "from-pink-500 to-pink-700" },
    { icon: <FileText className="w-6 h-6" />, title: "Build Resume", link: "/resume-builder", color: "from-indigo-500 to-indigo-700" }
  ];

  const recentActivity = [
    { action: "Applied to Software Engineer at Google", time: "2 hours ago", icon: <Briefcase className="w-5 h-5" /> },
    { action: "Completed Career Assessment", time: "1 day ago", icon: <CheckCircle className="w-5 h-5" /> },
    { action: "Updated profile information", time: "3 days ago", icon: <User className="w-5 h-5" /> },
    { action: "Added 3 new skills", time: "5 days ago", icon: <Award className="w-5 h-5" /> }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-700 rounded-3xl p-8 mb-8 text-white shadow-2xl">
          <h1 className="text-4xl font-bold mb-2">Welcome back, {user?.name || 'User'}! 👋</h1>
          <p className="text-purple-100 text-lg">Ready to take the next step in your career journey?</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl border-2 border-purple-200 hover:border-purple-400 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-purple-600">{stats.profileCompletion}%</span>
            </div>
            <h3 className="text-slate-600 font-medium">Profile Completion</h3>
            <div className="mt-3 bg-gray-200 rounded-full h-2">
              <div className="bg-gradient-to-r from-purple-500 to-purple-700 h-2 rounded-full" style={{width: `${stats.profileCompletion}%`}}></div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-blue-200 hover:border-blue-400 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl flex items-center justify-center">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-blue-600">{stats.jobsApplied}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Jobs Applied</h3>
            <Link to="/applications" className="text-blue-600 text-sm mt-2 inline-flex items-center gap-1 hover:gap-2 transition-all">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-pink-200 hover:border-pink-400 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-pink-700 rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-pink-600">{stats.interviewsScheduled}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Interviews Scheduled</h3>
            <p className="text-sm text-slate-500 mt-2">Next: Tomorrow 2PM</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border-2 border-indigo-200 hover:border-indigo-400 hover:shadow-xl transition-all">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-indigo-600">{stats.skillsAdded}</span>
            </div>
            <h3 className="text-slate-600 font-medium">Skills Added</h3>
            <Link to="/skill-gap" className="text-indigo-600 text-sm mt-2 inline-flex items-center gap-1 hover:gap-2 transition-all">
              Add more <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Quick Actions */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">Quick Actions</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {quickActions.map((action, index) => (
                  <Link
                    key={index}
                    to={action.link}
                    className="group flex items-center gap-4 p-4 rounded-xl border-2 border-slate-200 hover:border-purple-400 hover:shadow-lg transition-all"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-br ${action.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                      {action.icon}
                    </div>
                    <div className="flex-grow">
                      <h3 className="font-semibold text-slate-900">{action.title}</h3>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 group-hover:translate-x-1 transition-all" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-2xl p-6 border-2 border-slate-200 shadow-lg">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-3 pb-4 border-b border-slate-100 last:border-0">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center text-purple-600 flex-shrink-0">
                    {activity.icon}
                  </div>
                  <div className="flex-grow">
                    <p className="text-slate-700 text-sm">{activity.action}</p>
                    <p className="text-slate-400 text-xs mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
