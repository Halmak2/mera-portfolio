import React, { useState } from 'react';
import { db, auth } from './firebase';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp 
} from 'firebase/firestore';
import { signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { motion } from 'framer-motion';
import { 
  Plus, Trash2, Edit3, Save, LogOut, Link, Image, Type, FileText, Layout, LockKeyhole 
} from 'lucide-react';

// FIX: Added = [] to projects to prevent "undefined" crash
const Admin = ({ user, projects = [] }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '', type: '', imageUrl: '', link: '', description: ''
  });
  const [editingId, setEditingId] = useState(null);

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (err) {
      alert("Unauthorized: Access Denied. Check your credentials.");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (editingId) {
        const projectRef = doc(db, "projects", editingId);
        await updateDoc(projectRef, formData);
        setEditingId(null);
      } else {
        await addDoc(collection(db, "projects"), {
          ...formData,
          createdAt: serverTimestamp()
        });
      }
      setFormData({ name: '', type: '', imageUrl: '', link: '', description: '' });
    } catch (err) {
      console.error("Error saving project:", err);
      alert("Error saving project.");
    }
    setLoading(false);
  };

  const handleEdit = (p) => {
    setEditingId(p.id);
    setFormData({
      name: p.name,
      type: p.type,
      imageUrl: p.imageUrl,
      link: p.link,
      description: p.description
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Permanent Action: Are you sure you want to delete this project?")) {
      try {
        await deleteDoc(doc(db, "projects", id));
      } catch (err) {
        alert("Error deleting project.");
      }
    }
  };

  if (!user) {
    return (
      <div className="admin-login-overlay">
        <motion.div 
          initial={{ y: 20, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          className="login-card"
        >
          <div className="admin-logo-badge">M.</div>
          <h2>Console Access</h2>
          <p>M£RA.DEV Group Authentication</p>
          
          <form onSubmit={handleLogin} className="login-form">
            <div className="login-input-group">
              <input 
                type="email" 
                placeholder="Admin Email" 
                onChange={(e) => setEmail(e.target.value)} 
                required 
              />
            </div>
            <div className="login-input-group">
              <input 
                type="password" 
                placeholder="Password" 
                onChange={(e) => setPassword(e.target.value)} 
                required 
              />
            </div>
            <button type="submit" className="login-submit-btn">
              Verify Identity
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <header className="admin-dashboard-header">
        <div className="header-left">
          <div className="project-stat-pill">
            {/* FIX: Added optional chaining (?.) for safety */}
            <span className="stat-value">{projects?.length || 0}</span>
            <span className="stat-label">Uploaded Projects</span>
          </div>
        </div>
        
        <div className="header-right">
          <button onClick={() => signOut(auth)} className="admin-logout-btn">
            <LogOut size={18} /> Logout Session
          </button>
        </div>
      </header>

      <div className="admin-grid-layout">
        <div className="admin-form-side">
          <form className="admin-main-form" onSubmit={handleSubmit}>
            <div className="form-head">
              <LockKeyhole size={20} className="accent-icon" />
              <h3>{editingId ? "Update Engineering" : "Ship New Project"}</h3>
            </div>
            
            <div className="admin-field">
              <label><Type size={14}/> Project Name</label>
              <input 
                type="text" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                required 
                placeholder="e.g. Kaizen Shop"
              />
            </div>

            <div className="admin-field">
              <label><Layout size={14}/> Category/Type</label>
              <input 
                type="text" 
                value={formData.type} 
                onChange={(e) => setFormData({...formData, type: e.target.value})} 
                required 
                placeholder="e.g. Web App, EXE, UI/UX"
              />
            </div>

            <div className="admin-field">
              <label><Image size={14}/> Direct Image URL</label>
              <input 
                type="text" 
                value={formData.imageUrl} 
                onChange={(e) => setFormData({...formData, imageUrl: e.target.value})} 
                required 
                placeholder="https://imgur.com/example.jpg"
              />
            </div>

            <div className="admin-field">
              <label><Link size={14}/> Project Link</label>
              <input 
                type="text" 
                value={formData.link} 
                onChange={(e) => setFormData({...formData, link: e.target.value})} 
                required 
                placeholder="github.com/mera-dev/repo"
              />
            </div>

            <div className="admin-field">
              <label><FileText size={14}/> Technical Description</label>
              <textarea 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
                required 
                placeholder="Explain the technical details..."
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="admin-submit-btn" disabled={loading}>
                {editingId ? <><Save size={18}/> Save Changes</> : <><Plus size={18}/> Publish to Live Site</>}
              </button>
              
              {editingId && (
                <button 
                  type="button" 
                  className="admin-cancel-btn" 
                  onClick={() => {
                    setEditingId(null);
                    setFormData({ name: '', type: '', imageUrl: '', link: '', description: '' });
                  }}
                >
                  Discard Edit
                </button>
              )}
            </div>
          </form>
        </div>

        <div className="admin-list-side">
          <div className="list-container">
            <h3>Management Queue</h3>
            {/* FIX: Safe check for list rendering */}
            {projects?.length === 0 && <p className="empty-msg">No projects in database.</p>}
            
            {projects?.map(p => (
              <div key={p.id} className="admin-list-card">
                <div className="list-card-img">
                  <img src={p.imageUrl} alt="" />
                </div>
                <div className="list-card-info">
                  <h4>{p.name}</h4>
                  <span>{p.type}</span>
                </div>
                <div className="list-card-actions">
                  <button onClick={() => handleEdit(p)} className="action-btn edit" title="Edit">
                    <Edit3 size={18}/>
                  </button>
                  <button onClick={() => handleDelete(p.id)} className="action-btn delete" title="Delete">
                    <Trash2 size={18}/>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;