import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { authAPI } from '../utils/api';
import { useAuth } from '../hooks/useAuth';
import { HiUser, HiEnvelope, HiPhone, HiPaperClip, HiXMark } from 'react-icons/hi2';
import StreakWidget from '../components/StreakWidget';
import RewardsPanel from '../components/RewardsPanel';

const ProfilePage: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, updateUser } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeDetails, setResumeDetails] = useState<any>(null);
  const [socialLinks, setSocialLinks] = useState<any[]>([]);
  const [newPlatform, setNewPlatform] = useState('github');
  const [newUrl, setNewUrl] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await authAPI.getProfile();
        setProfile(response.data.user);
        setSocialLinks(response.data.user.socialLinks || []);
        
        // Fetch resume details if available
        if (response.data.user.resumeFile) {
          const resumeResponse = await authAPI.getResumeDetails();
          setResumeDetails(resumeResponse.data);
        }
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...profile,
        socialLinks,
      };
      const response = await authAPI.updateProfile(payload);
      setProfile(response.data.user);
      setSocialLinks(response.data.user.socialLinks || []);
      updateUser({
        ...user!,
        name: response.data.user.name,
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update profile:', error);
    }
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setResumeLoading(true);
    try {
      const formData = new FormData();
      formData.append('resume', file);
      
      const response = await authAPI.uploadResume(formData);
      // Normalize upload response to match getResumeDetails() shape used by the UI
      setResumeDetails({
        resume: response.data.resume?.parsed || null,
        uploaded: response.data.resume?.uploadedAt || new Date().toISOString(),
      });
      setProfile((prev: any) => ({
        ...prev,
        resumeFile: {
          filename: response.data.resume?.filename,
          uploadedAt: response.data.resume?.uploadedAt,
        },
      }));
    } catch (error) {
      console.error('Failed to upload resume:', error);
    } finally {
      setResumeLoading(false);
    }
  };

  const handleDeleteResume = async () => {
    if (!window.confirm('Are you sure you want to delete your resume?')) return;

    setResumeLoading(true);
    try {
      await authAPI.deleteResume();
      setResumeDetails(null);
      setProfile((prev: any) => ({
        ...prev,
        resumeFile: null,
      }));
    } catch (error) {
      console.error('Failed to delete resume:', error);
    } finally {
      setResumeLoading(false);
    }
  };

  const handleAddSocial = async () => {
    if (!newUrl) return;
    const exists = socialLinks.some(
      (link) => String(link.platform).toLowerCase() === newPlatform.toLowerCase()
    );
    if (exists) {
      alert(`${newPlatform} already exists. Edit it instead.`);
      return;
    }
    setSocialLinks((prev) => [
      ...prev,
      { platform: newPlatform.toLowerCase(), url: newUrl.trim(), createdAt: new Date().toISOString() },
    ]);
    setNewUrl('');
  };

  const handleUpdateSocial = async (platform: string, url: string) => {
    setSocialLinks((prev) =>
      prev.map((link) =>
        String(link.platform).toLowerCase() === platform.toLowerCase()
          ? { ...link, url: url.trim() }
          : link
      )
    );
  };

  const handleRemoveSocial = async (platform: string) => {
    if (!window.confirm(`Remove ${platform}?`)) return;
    setSocialLinks((prev) =>
      prev.filter((link) => String(link.platform).toLowerCase() !== platform.toLowerCase())
    );
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-gray-50">
        <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
        <div className="flex-1 flex flex-col">
          <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
          <div className="flex items-center justify-center flex-1">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(!sidebarOpen)} />

        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-8">
              <div>
                <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
                <p className="text-gray-600">Manage your professional information</p>
              </div>
              <button
                onClick={() => setIsEditing(!isEditing)}
                className={isEditing ? 'btn-secondary' : 'btn-primary'}
              >
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </button>
            </div>

            {profile && (
              <form onSubmit={handleSave} className="card space-y-6">
                {/* Personal Information */}
                <div>
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <div className="flex items-center gap-3">
                        <HiUser className="text-gray-400" size={20} />
                        {isEditing ? (
                          <input
                            type="text"
                            value={profile.name}
                            onChange={(e) =>
                              setProfile((prev: any) => ({ ...prev, name: e.target.value }))
                            }
                            className="input-field flex-1"
                          />
                        ) : (
                          <span className="text-gray-700">{profile.name}</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <div className="flex items-center gap-3">
                        <HiEnvelope className="text-gray-400" size={20} />
                        <span className="text-gray-700">{profile.email}</span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Mobile Number
                      </label>
                      <div className="flex items-center gap-3">
                        <HiPhone className="text-gray-400" size={20} />
                        {isEditing ? (
                          <input
                            type="tel"
                            value={profile.mobile}
                            onChange={(e) =>
                              setProfile((prev: any) => ({ ...prev, mobile: e.target.value }))
                            }
                            className="input-field flex-1"
                          />
                        ) : (
                          <span className="text-gray-700">{profile.mobile}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Professional Information */}
                <div className="border-t pt-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Professional Information</h2>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Current Role
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.currentRole}
                          onChange={(e) =>
                            setProfile((prev: any) => ({ ...prev, currentRole: e.target.value }))
                          }
                          className="input-field"
                        />
                      ) : (
                        <p className="text-gray-700">{profile.currentRole}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Target Role
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.targetRole}
                          onChange={(e) =>
                            setProfile((prev: any) => ({ ...prev, targetRole: e.target.value }))
                          }
                          className="input-field"
                        />
                      ) : (
                        <p className="text-gray-700">{profile.targetRole}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Years of Experience
                      </label>
                      {isEditing ? (
                        <input
                          type="number"
                          value={profile.experience}
                          onChange={(e) =>
                            setProfile((prev: any) => ({ ...prev, experience: parseInt(e.target.value) }))
                          }
                          className="input-field"
                        />
                      ) : (
                        <p className="text-gray-700">{profile.experience} years</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Education</label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={profile.education}
                          onChange={(e) =>
                            setProfile((prev: any) => ({ ...prev, education: e.target.value }))
                          }
                          className="input-field"
                        />
                      ) : (
                        <p className="text-gray-700">{profile.education}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
                      {isEditing ? (
                        <input
                          type="url"
                          value={profile.linkedin || ''}
                          onChange={(e) =>
                            setProfile((prev: any) => ({ ...prev, linkedin: e.target.value }))
                          }
                          className="input-field"
                          placeholder="https://linkedin.com/in/your-handle"
                        />
                      ) : (
                        <p className="text-gray-700">{profile.linkedin || 'Not provided'}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">GitHub</label>
                      {isEditing ? (
                        <input
                          type="url"
                          value={profile.github || ''}
                          onChange={(e) =>
                            setProfile((prev: any) => ({ ...prev, github: e.target.value }))
                          }
                          className="input-field"
                          placeholder="https://github.com/your-handle"
                        />
                      ) : (
                        <p className="text-gray-700">{profile.github || 'Not provided'}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="border-t pt-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Social & Coding Links</h2>
                  <div className="space-y-4">
                    <div className="flex flex-col gap-2">
                      {socialLinks.length === 0 && <p className="text-gray-600">No links added yet.</p>}
                      {socialLinks.map((s, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                          <div className="font-medium text-gray-800">{s.platform}</div>
                          <a href={s.url} target="_blank" rel="noreferrer" className="text-blue-600">
                            {s.url}
                          </a>
                          {isEditing && (
                            <div className="ml-auto flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  const newUrl = prompt(`Update ${s.platform} URL`, s.url);
                                  if (newUrl) handleUpdateSocial(s.platform, newUrl);
                                }}
                                className="btn-secondary px-3 py-1"
                              >
                                Edit
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveSocial(s.platform)}
                                className="btn-danger px-3 py-1"
                              >
                                Remove
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {isEditing && (
                      <div className="grid md:grid-cols-3 gap-3 items-end">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">Platform</label>
                          <select className="input-field" value={newPlatform} onChange={(e) => setNewPlatform(e.target.value)}>
                            <option value="github">GitHub</option>
                            <option value="linkedin">LinkedIn</option>
                            <option value="twitter">Twitter</option>
                            <option value="portfolio">Portfolio</option>
                            <option value="leetcode">LeetCode</option>
                            <option value="hackerrank">HackerRank</option>
                            <option value="medium">Medium</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">URL</label>
                          <input type="url" className="input-field" value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="https://..." />
                        </div>
                        <div>
                          <button type="button" onClick={handleAddSocial} className="btn-primary w-full">Add Link</button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Streak & Rewards Widgets */}
                <div className="grid md:grid-cols-2 gap-4 border-t pt-6">
                  <StreakWidget />
                  <RewardsPanel />
                </div>

                {/* Resume Management */}
                <div className="border-t pt-6">
                  <h2 className="text-xl font-bold text-gray-800 mb-4">Resume</h2>
                  {resumeDetails?.resume ? (
                    <div className="space-y-4">
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <HiPaperClip className="text-blue-600" size={24} />
                            <div>
                              <p className="font-medium text-gray-800">Resume Uploaded</p>
                              <p className="text-sm text-gray-600">
                                Uploaded on {new Date(resumeDetails.uploaded).toLocaleDateString()}
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={handleDeleteResume}
                            disabled={resumeLoading}
                            className="btn-secondary p-2 disabled:opacity-50"
                          >
                            <HiXMark size={20} />
                          </button>
                        </div>

                        {/* Resume Details */}
                        {resumeDetails.resume && (
                          <div className="mt-4 space-y-4">
                            {/* Skills */}
                            {resumeDetails.resume.skills && resumeDetails.resume.skills.length > 0 && (
                              <div>
                                <p className="text-sm font-medium text-gray-700 mb-2">Extracted Skills:</p>
                                <div className="flex flex-wrap gap-2">
                                  {resumeDetails.resume.skills.map((skill: string, idx: number) => (
                                    <span
                                      key={idx}
                                      className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-medium"
                                    >
                                      {skill}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Experience */}
                            {resumeDetails.resume.experience && resumeDetails.resume.experience.length > 0 && (
                              <div>
                                <p className="text-sm font-medium text-gray-700 mb-2">Experience:</p>
                                <div className="space-y-2">
                                  {resumeDetails.resume.experience.map((exp: any, idx: number) => (
                                    <div key={idx} className="text-sm text-gray-600">
                                      <p className="font-medium text-gray-700">
                                        {exp.position} {exp.company ? `at ${exp.company}` : ''}
                                      </p>
                                      {exp.duration && <p className="text-xs text-gray-500">{exp.duration}</p>}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {/* Education */}
                            {resumeDetails.resume.education && resumeDetails.resume.education.length > 0 && (
                              <div>
                                <p className="text-sm font-medium text-gray-700 mb-2">Education:</p>
                                <div className="space-y-2">
                                  {resumeDetails.resume.education.map((edu: any, idx: number) => (
                                    <div key={idx} className="text-sm text-gray-600">
                                      <p className="font-medium text-gray-700">
                                        {edu.degree} {edu.field ? `in ${edu.field}` : ''}
                                      </p>
                                      {edu.school && <p className="text-xs text-gray-500">{edu.school}</p>}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <HiPaperClip className="mx-auto mb-3 text-gray-400" size={40} />
                      <p className="text-gray-600 mb-4">Upload your resume to auto-fill professional details</p>
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          accept=".pdf,.txt"
                          onChange={handleResumeUpload}
                          disabled={resumeLoading}
                          className="hidden"
                        />
                        <span className="btn-primary inline-block disabled:opacity-50">
                          {resumeLoading ? 'Uploading...' : 'Choose File'}
                        </span>
                      </label>
                      <p className="text-xs text-gray-500 mt-3">Supported: PDF, TXT (Max 10MB)</p>
                    </div>
                  )}
                </div>

                {isEditing && (
                  <div className="flex gap-4">
                    <button type="submit" className="btn-primary flex-1">
                      Save Changes
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="btn-secondary flex-1"
                    >
                      Cancel
                    </button>
                  </div>
                )}
              </form>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
