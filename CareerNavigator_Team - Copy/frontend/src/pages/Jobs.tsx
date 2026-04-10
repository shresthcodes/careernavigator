import { useState } from 'react';
import { Briefcase, MapPin, Clock, DollarSign, Search, Filter, Building } from 'lucide-react';

export default function Jobs() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  const jobs = [
    {
      id: 1,
      title: "Software Engineer",
      company: "Google",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹15-25 LPA",
      posted: "2 days ago",
      description: "Join our team to build scalable web applications",
      skills: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "Frontend Developer",
      company: "Microsoft",
      location: "Hyderabad, India",
      type: "Full-time",
      salary: "₹12-20 LPA",
      posted: "1 week ago",
      description: "Create amazing user experiences with modern frameworks",
      skills: ["React", "TypeScript", "CSS"]
    },
    {
      id: 3,
      title: "Data Scientist",
      company: "Amazon",
      location: "Mumbai, India",
      type: "Full-time",
      salary: "₹18-30 LPA",
      posted: "3 days ago",
      description: "Analyze data and build ML models",
      skills: ["Python", "ML", "SQL"]
    },
    {
      id: 4,
      title: "Backend Developer",
      company: "Flipkart",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹10-18 LPA",
      posted: "5 days ago",
      description: "Build robust APIs and microservices",
      skills: ["Java", "Spring Boot", "MySQL"]
    },
    {
      id: 5,
      title: "Full Stack Developer",
      company: "Swiggy",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹12-22 LPA",
      posted: "1 day ago",
      description: "Work on both frontend and backend systems",
      skills: ["React", "Node.js", "PostgreSQL"]
    },
    {
      id: 6,
      title: "DevOps Engineer",
      company: "Zomato",
      location: "Gurugram, India",
      type: "Full-time",
      salary: "₹14-24 LPA",
      posted: "4 days ago",
      description: "Manage cloud infrastructure and CI/CD pipelines",
      skills: ["AWS", "Docker", "Kubernetes"]
    },
    {
      id: 7,
      title: "Product Manager",
      company: "Paytm",
      location: "Noida, India",
      type: "Full-time",
      salary: "₹20-35 LPA",
      posted: "1 week ago",
      description: "Lead product strategy and roadmap",
      skills: ["Product Strategy", "Analytics", "Agile"]
    },
    {
      id: 8,
      title: "UI/UX Designer",
      company: "Adobe",
      location: "Bangalore, India",
      type: "Full-time",
      salary: "₹10-18 LPA",
      posted: "2 days ago",
      description: "Design beautiful and intuitive user interfaces",
      skills: ["Figma", "Adobe XD", "User Research"]
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'all' || job.type.toLowerCase() === filterType.toLowerCase();
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-700 rounded-3xl p-8 mb-8 text-white shadow-2xl">
          <h1 className="text-4xl font-bold mb-2">Find Your Dream Job</h1>
          <p className="text-purple-100 text-lg">{filteredJobs.length} opportunities waiting for you</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl p-6 mb-8 border-2 border-slate-200 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search jobs or companies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
              />
            </div>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-6 py-3 border-2 border-slate-200 rounded-xl focus:border-purple-500 focus:ring-2 focus:ring-purple-200 outline-none transition-all"
            >
              <option value="all">All Types</option>
              <option value="full-time">Full-time</option>
              <option value="part-time">Part-time</option>
              <option value="internship">Internship</option>
            </select>
          </div>
        </div>

        {/* Jobs Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div key={job.id} className="bg-white rounded-2xl p-6 border-2 border-slate-200 hover:border-purple-400 hover:shadow-xl transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-1">{job.title}</h3>
                  <div className="flex items-center gap-2 text-slate-600">
                    <Building className="w-4 h-4" />
                    <span className="font-medium">{job.company}</span>
                  </div>
                </div>
                <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                  {job.type}
                </span>
              </div>

              <p className="text-slate-600 mb-4">{job.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {job.skills.map((skill, idx) => (
                  <span key={idx} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm">
                    {skill}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-4 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4" />
                  {job.salary}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {job.posted}
                </div>
              </div>

              <button className="w-full bg-gradient-to-r from-purple-600 to-purple-800 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-purple-900 transition-all shadow-lg hover:shadow-xl">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 text-lg">No jobs found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
}
