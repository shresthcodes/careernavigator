import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Clock, CheckCircle, XCircle, AlertCircle, Calendar, X } from 'lucide-react'

const Applications = () => {
  const [selectedApp, setSelectedApp] = useState<any>(null)
  const [showNotesModal, setShowNotesModal] = useState(false)
  const [showInterviewModal, setShowInterviewModal] = useState(false)
  const [notes, setNotes] = useState('')
  
  const applications = [
    {
      id: '1',
      job: {
        title: 'Backend Developer',
        company: 'TechCorp',
        location: 'Bangalore',
      },
      status: 'interview',
      appliedDate: '2024-01-15',
      lastUpdated: '2024-01-20',
      notes: 'Interview scheduled for next week',
    },
    {
      id: '2',
      job: {
        title: 'Full Stack Developer',
        company: 'StartupXYZ',
        location: 'Mumbai',
      },
      status: 'screening',
      appliedDate: '2024-01-18',
      lastUpdated: '2024-01-19',
      notes: 'Waiting for HR response',
    },
    {
      id: '3',
      job: {
        title: 'Frontend Developer',
        company: 'DesignHub',
        location: 'Remote',
      },
      status: 'rejected',
      appliedDate: '2024-01-10',
      lastUpdated: '2024-01-17',
      notes: 'Position filled',
    },
  ]

  const stats = {
    total: 15,
    pending: 5,
    interview: 3,
    rejected: 7,
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'interview':
        return <Calendar className="w-5 h-5" />
      case 'screening':
        return <Clock className="w-5 h-5" />
      case 'rejected':
        return <XCircle className="w-5 h-5" />
      case 'offer':
        return <CheckCircle className="w-5 h-5" />
      default:
        return <AlertCircle className="w-5 h-5" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'interview':
        return 'bg-blue-100 text-blue-600'
      case 'screening':
        return 'bg-yellow-100 text-yellow-600'
      case 'rejected':
        return 'bg-red-100 text-red-600'
      case 'offer':
        return 'bg-green-100 text-green-600'
      default:
        return 'bg-slate-100 text-slate-600'
    }
  }

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-2">My Applications</h1>
          <p className="text-slate-600">Track all your job applications in one place</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="card">
            <div className="text-3xl font-bold mb-1">{stats.total}</div>
            <div className="text-slate-600">Total Applied</div>
          </div>
          <div className="card">
            <div className="text-3xl font-bold text-yellow-600 mb-1">{stats.pending}</div>
            <div className="text-slate-600">Pending</div>
          </div>
          <div className="card">
            <div className="text-3xl font-bold text-blue-600 mb-1">{stats.interview}</div>
            <div className="text-slate-600">Interviews</div>
          </div>
          <div className="card">
            <div className="text-3xl font-bold text-red-600 mb-1">{stats.rejected}</div>
            <div className="text-slate-600">Rejected</div>
          </div>
        </div>

        {/* Applications List */}
        <div className="space-y-6">
          {applications.map((application, index) => (
            <motion.div
              key={application.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="card"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-bold">{application.job.title}</h3>
                    <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                      {getStatusIcon(application.status)}
                      <span className="capitalize">{application.status}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-slate-600 mb-3">
                    <span className="flex items-center space-x-1">
                      <Briefcase className="w-4 h-4" />
                      <span>{application.job.company}</span>
                    </span>
                    <span>{application.job.location}</span>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-slate-600">Applied:</span>
                      <span className="ml-2 font-medium">
                        {new Date(application.appliedDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-600">Last Updated:</span>
                      <span className="ml-2 font-medium">
                        {new Date(application.lastUpdated).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  {application.notes && (
                    <div className="mt-3 p-3 bg-slate-50 rounded-lg">
                      <span className="text-sm text-slate-600">Notes: </span>
                      <span className="text-sm">{application.notes}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="flex space-x-3 pt-4 border-t border-slate-200">
                <button 
                  onClick={() => setSelectedApp(application)}
                  className="btn-secondary"
                >
                  View Details
                </button>
                <button 
                  onClick={() => {
                    setSelectedApp(application)
                    setNotes(application.notes || '')
                    setShowNotesModal(true)
                  }}
                  className="btn-secondary"
                >
                  Add Notes
                </button>
                {application.status === 'interview' && (
                  <button 
                    onClick={() => {
                      setSelectedApp(application)
                      setShowInterviewModal(true)
                    }}
                    className="btn-primary"
                  >
                    Prepare Interview
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Empty State (if no applications) */}
        {applications.length === 0 && (
          <div className="card text-center py-12">
            <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No Applications Yet</h3>
            <p className="text-slate-600 mb-6">
              Start applying to jobs that match your profile
            </p>
            <button className="btn-primary">Browse Jobs</button>
          </div>
        )}

        {/* View Details Modal */}
        {selectedApp && !showNotesModal && !showInterviewModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">Application Details</h2>
                <button
                  onClick={() => setSelectedApp(null)}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold mb-2">{selectedApp.job.title}</h3>
                  <p className="text-slate-600">{selectedApp.job.company} • {selectedApp.job.location}</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Status</p>
                    <p className="font-semibold capitalize">{selectedApp.status}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Applied Date</p>
                    <p className="font-semibold">{new Date(selectedApp.appliedDate).toLocaleDateString()}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Last Updated</p>
                    <p className="font-semibold">{new Date(selectedApp.lastUpdated).toLocaleDateString()}</p>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-lg">
                    <p className="text-sm text-slate-600 mb-1">Application ID</p>
                    <p className="font-semibold">#{selectedApp.id}</p>
                  </div>
                </div>

                {selectedApp.notes && (
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-blue-600 font-semibold mb-2">Notes</p>
                    <p className="text-slate-700">{selectedApp.notes}</p>
                  </div>
                )}

                <div className="flex space-x-3 pt-4">
                  <button
                    onClick={() => {
                      setNotes(selectedApp.notes || '')
                      setShowNotesModal(true)
                    }}
                    className="btn-secondary flex-1"
                  >
                    Edit Notes
                  </button>
                  {selectedApp.status === 'interview' && (
                    <button
                      onClick={() => setShowInterviewModal(true)}
                      className="btn-primary flex-1"
                    >
                      Prepare Interview
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Add Notes Modal */}
        {showNotesModal && selectedApp && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-6 max-w-lg w-full"
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">Add Notes</h2>
                <button
                  onClick={() => {
                    setShowNotesModal(false)
                    setSelectedApp(null)
                  }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-sm text-slate-600 mb-2">
                  {selectedApp.job.title} at {selectedApp.job.company}
                </p>
              </div>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add your notes here..."
                className="w-full h-40 p-4 border-2 border-slate-200 rounded-xl focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none resize-none"
              />

              <div className="flex space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowNotesModal(false)
                    setSelectedApp(null)
                  }}
                  className="btn-secondary flex-1"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Update notes (in real app, this would call API)
                    alert(`Notes saved: ${notes}`)
                    setShowNotesModal(false)
                    setSelectedApp(null)
                  }}
                  className="btn-primary flex-1"
                >
                  Save Notes
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Prepare Interview Modal */}
        {showInterviewModal && selectedApp && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-2xl font-bold">Interview Preparation</h2>
                <button
                  onClick={() => {
                    setShowInterviewModal(false)
                    setSelectedApp(null)
                  }}
                  className="text-slate-400 hover:text-slate-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-2">{selectedApp.job.title}</h3>
                <p className="text-slate-600">{selectedApp.job.company}</p>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                  <h4 className="font-bold mb-3 text-indigo-900">Common Interview Questions</h4>
                  <ul className="space-y-2 text-slate-700">
                    <li>• Tell me about yourself</li>
                    <li>• Why do you want to work here?</li>
                    <li>• What are your strengths and weaknesses?</li>
                    <li>• Describe a challenging project you worked on</li>
                    <li>• Where do you see yourself in 5 years?</li>
                  </ul>
                </div>

                <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl">
                  <h4 className="font-bold mb-3 text-blue-900">Technical Topics to Review</h4>
                  <ul className="space-y-2 text-slate-700">
                    <li>• Data structures and algorithms</li>
                    <li>• System design principles</li>
                    <li>• Your recent projects and technologies used</li>
                    <li>• Company's tech stack and products</li>
                    <li>• Industry trends and best practices</li>
                  </ul>
                </div>

                <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <h4 className="font-bold mb-3 text-green-900">Preparation Tips</h4>
                  <ul className="space-y-2 text-slate-700">
                    <li>• Research the company thoroughly</li>
                    <li>• Practice coding problems on LeetCode/HackerRank</li>
                    <li>• Prepare questions to ask the interviewer</li>
                    <li>• Review your resume and be ready to discuss it</li>
                    <li>• Do a mock interview with a friend</li>
                  </ul>
                </div>

                <div className="p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl">
                  <h4 className="font-bold mb-3 text-orange-900">Day of Interview</h4>
                  <ul className="space-y-2 text-slate-700">
                    <li>• Test your internet connection and equipment</li>
                    <li>• Dress professionally</li>
                    <li>• Join 5 minutes early</li>
                    <li>• Have a notepad and pen ready</li>
                    <li>• Stay calm and confident</li>
                  </ul>
                </div>
              </div>

              <div className="mt-6">
                <button
                  onClick={() => {
                    alert('Good luck with your interview! 🎉')
                    setShowInterviewModal(false)
                    setSelectedApp(null)
                  }}
                  className="btn-primary w-full"
                >
                  I'm Ready!
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Applications
