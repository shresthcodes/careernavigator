import { useState, useRef } from 'react';
import { Plus, Trash2, Download, Eye, FileText, User, Briefcase, GraduationCap, Award, Code, ChevronDown, ChevronUp } from 'lucide-react';

interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string;
  current: boolean;
  bullets: string[];
}

interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate: string;
  gpa: string;
}

interface Project {
  id: string;
  name: string;
  tech: string;
  description: string;
  link: string;
}

interface ResumeData {
  name: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  summary: string;
  skills: string;
  experiences: Experience[];
  education: Education[];
  projects: Project[];
  certifications: string;
}

const defaultData: ResumeData = {
  name: '',
  email: '',
  phone: '',
  location: '',
  linkedin: '',
  github: '',
  summary: '',
  skills: '',
  experiences: [],
  education: [],
  projects: [],
  certifications: '',
};

const uid = () => Math.random().toString(36).slice(2, 9);

export default function ResumeBuilder() {
  const [data, setData] = useState<ResumeData>(defaultData);
  const [preview, setPreview] = useState(false);
  const [openSection, setOpenSection] = useState<string>('contact');
  const printRef = useRef<HTMLDivElement>(null);

  const toggle = (s: string) => setOpenSection(openSection === s ? '' : s);

  const addExp = () =>
    setData(d => ({
      ...d,
      experiences: [...d.experiences, { id: uid(), company: '', role: '', startDate: '', endDate: '', current: false, bullets: [''] }],
    }));

  const removeExp = (id: string) => setData(d => ({ ...d, experiences: d.experiences.filter(e => e.id !== id) }));

  const updateExp = (id: string, field: keyof Experience, value: any) =>
    setData(d => ({ ...d, experiences: d.experiences.map(e => e.id === id ? { ...e, [field]: value } : e) }));

  const addBullet = (id: string) =>
    setData(d => ({ ...d, experiences: d.experiences.map(e => e.id === id ? { ...e, bullets: [...e.bullets, ''] } : e) }));

  const updateBullet = (id: string, idx: number, val: string) =>
    setData(d => ({ ...d, experiences: d.experiences.map(e => e.id === id ? { ...e, bullets: e.bullets.map((b, i) => i === idx ? val : b) } : e) }));

  const removeBullet = (id: string, idx: number) =>
    setData(d => ({ ...d, experiences: d.experiences.map(e => e.id === id ? { ...e, bullets: e.bullets.filter((_, i) => i !== idx) } : e) }));

  const addEdu = () =>
    setData(d => ({ ...d, education: [...d.education, { id: uid(), institution: '', degree: '', field: '', startDate: '', endDate: '', gpa: '' }] }));

  const removeEdu = (id: string) => setData(d => ({ ...d, education: d.education.filter(e => e.id !== id) }));

  const updateEdu = (id: string, field: keyof Education, value: string) =>
    setData(d => ({ ...d, education: d.education.map(e => e.id === id ? { ...e, [field]: value } : e) }));

  const addProject = () =>
    setData(d => ({ ...d, projects: [...d.projects, { id: uid(), name: '', tech: '', description: '', link: '' }] }));

  const removeProject = (id: string) => setData(d => ({ ...d, projects: d.projects.filter(p => p.id !== id) }));

  const updateProject = (id: string, field: keyof Project, value: string) =>
    setData(d => ({ ...d, projects: d.projects.map(p => p.id === id ? { ...p, [field]: value } : p) }));

  const handlePrint = () => {
    const content = printRef.current;
    if (!content) return;
    const win = window.open('', '_blank');
    if (!win) return;
    win.document.write(`
      <html><head><title>${data.name || 'Resume'}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: Arial, sans-serif; font-size: 11pt; color: #000; background: #fff; }
        .resume { max-width: 800px; margin: 0 auto; padding: 24px 32px; }
        .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 10px; margin-bottom: 12px; }
        .name { font-size: 22pt; font-weight: bold; letter-spacing: 1px; }
        .contact-line { font-size: 9.5pt; margin-top: 4px; color: #333; }
        .section-title { font-size: 11pt; font-weight: bold; text-transform: uppercase; letter-spacing: 1px; border-bottom: 1px solid #000; margin: 12px 0 6px; padding-bottom: 2px; }
        .summary { font-size: 10pt; line-height: 1.5; }
        .exp-header { display: flex; justify-content: space-between; }
        .exp-role { font-weight: bold; font-size: 10.5pt; }
        .exp-company { font-size: 10pt; }
        .exp-date { font-size: 9.5pt; color: #444; }
        ul { margin-left: 16px; margin-top: 4px; }
        li { font-size: 10pt; line-height: 1.5; margin-bottom: 2px; }
        .edu-header { display: flex; justify-content: space-between; }
        .edu-inst { font-weight: bold; font-size: 10.5pt; }
        .edu-degree { font-size: 10pt; }
        .skills-text { font-size: 10pt; line-height: 1.6; }
        .project-name { font-weight: bold; font-size: 10.5pt; }
        .project-tech { font-size: 9.5pt; color: #444; }
        .project-desc { font-size: 10pt; line-height: 1.5; }
        .cert-text { font-size: 10pt; line-height: 1.6; }
        .mb4 { margin-bottom: 8px; }
      </style></head><body>
      ${content.innerHTML}
      </body></html>
    `);
    win.document.close();
    win.focus();
    setTimeout(() => { win.print(); win.close(); }, 500);
  };

  const inputCls = "w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:border-purple-500 focus:ring-1 focus:ring-purple-300 outline-none";
  const sectionBtn = (id: string, icon: React.ReactNode, label: string) => (
    <button
      onClick={() => toggle(id)}
      className="w-full flex items-center justify-between px-4 py-3 bg-white border-2 border-slate-200 rounded-xl hover:border-purple-400 transition-all font-semibold text-slate-800"
    >
      <span className="flex items-center gap-2">{icon}{label}</span>
      {openSection === id ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
    </button>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-violet-700 rounded-3xl p-8 mb-8 text-white shadow-2xl">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-1">ATS Resume Builder</h1>
              <p className="text-purple-100">Clean, ATS-friendly format — fill in the form, download as PDF</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setPreview(!preview)}
                className="flex items-center gap-2 px-5 py-2.5 bg-white/20 hover:bg-white/30 rounded-xl font-semibold transition-all"
              >
                <Eye className="w-5 h-5" /> {preview ? 'Edit' : 'Preview'}
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 px-5 py-2.5 bg-white text-purple-700 hover:bg-purple-50 rounded-xl font-semibold transition-all shadow"
              >
                <Download className="w-5 h-5" /> Download PDF
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* LEFT: Form */}
          <div className="space-y-3">
            {/* Contact */}
            {sectionBtn('contact', <User className="w-4 h-4 text-purple-600" />, 'Contact Information')}
            {openSection === 'contact' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-3">
                <input className={inputCls} placeholder="Full Name *" value={data.name} onChange={e => setData(d => ({ ...d, name: e.target.value }))} />
                <div className="grid grid-cols-2 gap-3">
                  <input className={inputCls} placeholder="Email *" value={data.email} onChange={e => setData(d => ({ ...d, email: e.target.value }))} />
                  <input className={inputCls} placeholder="Phone *" value={data.phone} onChange={e => setData(d => ({ ...d, phone: e.target.value }))} />
                </div>
                <input className={inputCls} placeholder="Location (City, State)" value={data.location} onChange={e => setData(d => ({ ...d, location: e.target.value }))} />
                <div className="grid grid-cols-2 gap-3">
                  <input className={inputCls} placeholder="LinkedIn URL" value={data.linkedin} onChange={e => setData(d => ({ ...d, linkedin: e.target.value }))} />
                  <input className={inputCls} placeholder="GitHub URL" value={data.github} onChange={e => setData(d => ({ ...d, github: e.target.value }))} />
                </div>
              </div>
            )}

            {/* Summary */}
            {sectionBtn('summary', <FileText className="w-4 h-4 text-purple-600" />, 'Professional Summary')}
            {openSection === 'summary' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <p className="text-xs text-slate-500 mb-2">2-3 lines. Include your role, years of experience, and top skills. ATS reads this first.</p>
                <textarea
                  className={inputCls + ' resize-none'}
                  rows={4}
                  placeholder="e.g. Results-driven Software Engineer with 2+ years of experience in React, Node.js, and cloud technologies. Proven track record of building scalable web applications..."
                  value={data.summary}
                  onChange={e => setData(d => ({ ...d, summary: e.target.value }))}
                />
              </div>
            )}

            {/* Skills */}
            {sectionBtn('skills', <Code className="w-4 h-4 text-purple-600" />, 'Technical Skills')}
            {openSection === 'skills' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <p className="text-xs text-slate-500 mb-2">Use categories for ATS. e.g. "Languages: Python, Java | Frameworks: React, Node.js | Tools: Git, Docker"</p>
                <textarea
                  className={inputCls + ' resize-none'}
                  rows={4}
                  placeholder="Languages: JavaScript, Python, Java&#10;Frameworks: React, Node.js, Express&#10;Databases: MongoDB, MySQL, PostgreSQL&#10;Tools: Git, Docker, AWS, VS Code"
                  value={data.skills}
                  onChange={e => setData(d => ({ ...d, skills: e.target.value }))}
                />
              </div>
            )}

            {/* Experience */}
            {sectionBtn('experience', <Briefcase className="w-4 h-4 text-purple-600" />, 'Work Experience')}
            {openSection === 'experience' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-5">
                <p className="text-xs text-slate-500">Use action verbs + numbers. e.g. "Reduced load time by 40% by optimizing API calls"</p>
                {data.experiences.map((exp, ei) => (
                  <div key={exp.id} className="border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-slate-700 text-sm">Experience {ei + 1}</span>
                      <button onClick={() => removeExp(exp.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input className={inputCls} placeholder="Job Title *" value={exp.role} onChange={e => updateExp(exp.id, 'role', e.target.value)} />
                      <input className={inputCls} placeholder="Company *" value={exp.company} onChange={e => updateExp(exp.id, 'company', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-3 gap-3 items-center">
                      <input className={inputCls} placeholder="Start (MM/YYYY)" value={exp.startDate} onChange={e => updateExp(exp.id, 'startDate', e.target.value)} />
                      <input className={inputCls} placeholder="End (MM/YYYY)" value={exp.endDate} disabled={exp.current} onChange={e => updateExp(exp.id, 'endDate', e.target.value)} />
                      <label className="flex items-center gap-2 text-sm text-slate-600 cursor-pointer">
                        <input type="checkbox" checked={exp.current} onChange={e => updateExp(exp.id, 'current', e.target.checked)} className="accent-purple-600" />
                        Current
                      </label>
                    </div>
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-600">Bullet Points (start with action verb)</p>
                      {exp.bullets.map((b, bi) => (
                        <div key={bi} className="flex gap-2">
                          <input
                            className={inputCls + ' flex-1'}
                            placeholder={`• Developed/Improved/Led/Built...`}
                            value={b}
                            onChange={e => updateBullet(exp.id, bi, e.target.value)}
                          />
                          {exp.bullets.length > 1 && (
                            <button onClick={() => removeBullet(exp.id, bi)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                          )}
                        </div>
                      ))}
                      <button onClick={() => addBullet(exp.id)} className="text-sm text-purple-600 hover:text-purple-800 flex items-center gap-1">
                        <Plus className="w-3 h-3" /> Add bullet
                      </button>
                    </div>
                  </div>
                ))}
                <button onClick={addExp} className="w-full py-2 border-2 border-dashed border-purple-300 text-purple-600 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all flex items-center justify-center gap-2 text-sm font-medium">
                  <Plus className="w-4 h-4" /> Add Experience
                </button>
              </div>
            )}

            {/* Education */}
            {sectionBtn('education', <GraduationCap className="w-4 h-4 text-purple-600" />, 'Education')}
            {openSection === 'education' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4">
                {data.education.map((edu, ei) => (
                  <div key={edu.id} className="border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-slate-700 text-sm">Education {ei + 1}</span>
                      <button onClick={() => removeEdu(edu.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <input className={inputCls} placeholder="Institution Name *" value={edu.institution} onChange={e => updateEdu(edu.id, 'institution', e.target.value)} />
                    <div className="grid grid-cols-2 gap-3">
                      <input className={inputCls} placeholder="Degree (B.Tech, M.Tech...)" value={edu.degree} onChange={e => updateEdu(edu.id, 'degree', e.target.value)} />
                      <input className={inputCls} placeholder="Field of Study" value={edu.field} onChange={e => updateEdu(edu.id, 'field', e.target.value)} />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <input className={inputCls} placeholder="Start Year" value={edu.startDate} onChange={e => updateEdu(edu.id, 'startDate', e.target.value)} />
                      <input className={inputCls} placeholder="End Year" value={edu.endDate} onChange={e => updateEdu(edu.id, 'endDate', e.target.value)} />
                      <input className={inputCls} placeholder="CGPA / %" value={edu.gpa} onChange={e => updateEdu(edu.id, 'gpa', e.target.value)} />
                    </div>
                  </div>
                ))}
                <button onClick={addEdu} className="w-full py-2 border-2 border-dashed border-purple-300 text-purple-600 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all flex items-center justify-center gap-2 text-sm font-medium">
                  <Plus className="w-4 h-4" /> Add Education
                </button>
              </div>
            )}

            {/* Projects */}
            {sectionBtn('projects', <Code className="w-4 h-4 text-purple-600" />, 'Projects')}
            {openSection === 'projects' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200 space-y-4">
                {data.projects.map((proj, pi) => (
                  <div key={proj.id} className="border border-slate-200 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-slate-700 text-sm">Project {pi + 1}</span>
                      <button onClick={() => removeProject(proj.id)} className="text-red-400 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <input className={inputCls} placeholder="Project Name *" value={proj.name} onChange={e => updateProject(proj.id, 'name', e.target.value)} />
                      <input className={inputCls} placeholder="Tech Stack (React, Node.js...)" value={proj.tech} onChange={e => updateProject(proj.id, 'tech', e.target.value)} />
                    </div>
                    <textarea className={inputCls + ' resize-none'} rows={2} placeholder="Brief description with impact/results..." value={proj.description} onChange={e => updateProject(proj.id, 'description', e.target.value)} />
                    <input className={inputCls} placeholder="GitHub / Live Link (optional)" value={proj.link} onChange={e => updateProject(proj.id, 'link', e.target.value)} />
                  </div>
                ))}
                <button onClick={addProject} className="w-full py-2 border-2 border-dashed border-purple-300 text-purple-600 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-all flex items-center justify-center gap-2 text-sm font-medium">
                  <Plus className="w-4 h-4" /> Add Project
                </button>
              </div>
            )}

            {/* Certifications */}
            {sectionBtn('certs', <Award className="w-4 h-4 text-purple-600" />, 'Certifications & Achievements')}
            {openSection === 'certs' && (
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <p className="text-xs text-slate-500 mb-2">One per line. e.g. "AWS Certified Developer – Associate (2024)"</p>
                <textarea
                  className={inputCls + ' resize-none'}
                  rows={4}
                  placeholder="AWS Certified Developer – Associate (2024)&#10;Google Data Analytics Certificate (2023)&#10;HackerRank Problem Solving – Gold Badge"
                  value={data.certifications}
                  onChange={e => setData(d => ({ ...d, certifications: e.target.value }))}
                />
              </div>
            )}
          </div>

          {/* RIGHT: Live Preview */}
          <div className="lg:sticky lg:top-8 h-fit">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-slate-100 px-4 py-2 flex items-center gap-2 border-b border-slate-200">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-2 text-xs text-slate-500 font-medium">Resume Preview (ATS Format)</span>
              </div>
              <div className="p-2 overflow-auto max-h-[80vh]">
                <div ref={printRef} className="resume bg-white p-8 text-black font-sans text-sm leading-relaxed" style={{ fontFamily: 'Arial, sans-serif', minHeight: '297mm' }}>
                  {/* Header */}
                  <div className="header text-center border-b-2 border-black pb-3 mb-4">
                    <div className="name text-2xl font-bold tracking-wide uppercase">{data.name || 'YOUR NAME'}</div>
                    <div className="contact-line text-xs text-gray-600 mt-1 space-x-2">
                      {data.email && <span>{data.email}</span>}
                      {data.phone && <span>| {data.phone}</span>}
                      {data.location && <span>| {data.location}</span>}
                      {data.linkedin && <span>| {data.linkedin}</span>}
                      {data.github && <span>| {data.github}</span>}
                    </div>
                  </div>

                  {/* Summary */}
                  {data.summary && (
                    <div className="mb4">
                      <div className="section-title text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 mb-2">Professional Summary</div>
                      <p className="summary text-xs leading-relaxed">{data.summary}</p>
                    </div>
                  )}

                  {/* Skills */}
                  {data.skills && (
                    <div className="mb4 mt-3">
                      <div className="section-title text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 mb-2">Technical Skills</div>
                      <div className="skills-text text-xs leading-relaxed whitespace-pre-line">{data.skills}</div>
                    </div>
                  )}

                  {/* Experience */}
                  {data.experiences.length > 0 && (
                    <div className="mb4 mt-3">
                      <div className="section-title text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 mb-2">Work Experience</div>
                      {data.experiences.map(exp => (
                        <div key={exp.id} className="mb-3">
                          <div className="exp-header flex justify-between items-start">
                            <div>
                              <span className="exp-role font-bold text-xs">{exp.role || 'Job Title'}</span>
                              <span className="exp-company text-xs text-gray-700"> — {exp.company || 'Company'}</span>
                            </div>
                            <span className="exp-date text-xs text-gray-500 whitespace-nowrap ml-2">
                              {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                            </span>
                          </div>
                          <ul className="list-disc ml-4 mt-1">
                            {exp.bullets.filter(b => b.trim()).map((b, i) => (
                              <li key={i} className="text-xs leading-relaxed">{b}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Projects */}
                  {data.projects.length > 0 && (
                    <div className="mb4 mt-3">
                      <div className="section-title text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 mb-2">Projects</div>
                      {data.projects.map(proj => (
                        <div key={proj.id} className="mb-2">
                          <div className="flex justify-between items-start">
                            <span className="project-name font-bold text-xs">{proj.name || 'Project Name'}</span>
                            {proj.tech && <span className="project-tech text-xs text-gray-500 ml-2">| {proj.tech}</span>}
                          </div>
                          {proj.description && <p className="project-desc text-xs leading-relaxed mt-0.5">{proj.description}</p>}
                          {proj.link && <p className="text-xs text-gray-500">{proj.link}</p>}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Education */}
                  {data.education.length > 0 && (
                    <div className="mb4 mt-3">
                      <div className="section-title text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 mb-2">Education</div>
                      {data.education.map(edu => (
                        <div key={edu.id} className="mb-2">
                          <div className="edu-header flex justify-between items-start">
                            <div>
                              <span className="edu-inst font-bold text-xs">{edu.institution || 'Institution'}</span>
                              <div className="edu-degree text-xs text-gray-700">{edu.degree} {edu.field && `in ${edu.field}`} {edu.gpa && `| CGPA: ${edu.gpa}`}</div>
                            </div>
                            <span className="text-xs text-gray-500 whitespace-nowrap ml-2">{edu.startDate} – {edu.endDate}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Certifications */}
                  {data.certifications && (
                    <div className="mb4 mt-3">
                      <div className="section-title text-xs font-bold uppercase tracking-widest border-b border-black pb-0.5 mb-2">Certifications & Achievements</div>
                      <div className="cert-text text-xs leading-relaxed whitespace-pre-line">{data.certifications}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* ATS Tips */}
            <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="text-xs font-bold text-amber-800 mb-2">ATS Tips</p>
              <ul className="text-xs text-amber-700 space-y-1">
                <li>• Use keywords from the job description</li>
                <li>• No tables, columns, or graphics in ATS version</li>
                <li>• Action verbs: Built, Led, Improved, Reduced, Developed</li>
                <li>• Quantify results: "40% faster", "10k users", "₹2L saved"</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
