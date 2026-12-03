import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bell,
  ChevronRight,
  Edit3,
  Heart,
  Mail,
  MapPin,
  RotateCcw,
  Save,
  Sparkles,
  Ticket,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HYDERABAD_AREAS } from '../data/events';
import './ProfilePage.css';

export function ProfilePage() {
  const { profile, bookings, savedIds, updateProfile, resetDemoData, showToast } = useApp();

  const [editing, setEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile.name);
  const [emailInput, setEmailInput] = useState(profile.email);
  const [cityInput, setCityInput] = useState(profile.city);

  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || 'EV';

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!nameInput.trim() || !emailInput.trim()) {
      showToast('Name and email cannot be empty', 'info');
      return;
    }
    updateProfile({
      name: nameInput.trim(),
      email: emailInput.trim(),
      city: cityInput,
    });
    setEditing(false);
  };

  const handleToggleAlerts = () => {
    const next = !profile.notificationsEnabled;
    updateProfile({ notificationsEnabled: next });
  };

  const handleStartEdit = () => {
    setNameInput(profile.name);
    setEmailInput(profile.email);
    setCityInput(profile.city);
    setEditing(true);
  };

  return (
    <div className="profile-page">
      <section className="profile-hero-card">
        <div className="profile-identity">
          <div className="profile-avatar" aria-hidden="true">
            {initials}
          </div>
          <div className="profile-info">
            <span className="demo-pill">
              <Sparkles size={12} aria-hidden="true" />
              <span>Demo Member • Since {profile.memberSince}</span>
            </span>
            <h1 className="profile-name">{profile.name}</h1>
            <p className="profile-sub">
              <Mail size={14} aria-hidden="true" />
              <span>{profile.email}</span>
            </p>
            <p className="profile-sub">
              <MapPin size={14} aria-hidden="true" />
              <span>{profile.city}</span>
            </p>
          </div>
        </div>

        {!editing && (
          <button type="button" className="btn btn-secondary profile-edit-btn" onClick={handleStartEdit}>
            <Edit3 size={16} aria-hidden="true" />
            <span>Edit Profile</span>
          </button>
        )}
      </section>

      {editing && (
        <form className="profile-edit-form" onSubmit={handleSaveProfile}>
          <div className="profile-form-header">
            <h2>Edit Demo Profile</h2>
            <button
              type="button"
              className="modal-close"
              onClick={() => setEditing(false)}
              aria-label="Cancel editing"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          <div className="profile-form-fields">
            <label className="field-group">
              <span>Full Name</span>
              <input
                type="text"
                className="field-input"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span>Email</span>
              <input
                type="email"
                className="field-input"
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                required
              />
            </label>

            <label className="field-group">
              <span>Preferred Area (Hyderabad)</span>
              <select
                className="field-input"
                value={cityInput}
                onChange={(e) => setCityInput(e.target.value)}
              >
                {HYDERABAD_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="profile-form-actions">
            <button type="submit" className="btn btn-primary">
              <Save size={16} aria-hidden="true" />
              <span>Save Changes</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setEditing(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="profile-stats-grid">
        <Link to="/bookings" className="stat-card">
          <span className="stat-icon" aria-hidden="true">
            <Ticket size={19} />
          </span>
          <div>
            <strong className="stat-num">{bookings.length}</strong>
            <span className="stat-label">Demo Bookings</span>
          </div>
          <ChevronRight size={17} className="stat-arrow" aria-hidden="true" />
        </Link>

        <Link to="/explore?saved=true" className="stat-card">
          <span className="stat-icon is-pink" aria-hidden="true">
            <Heart size={19} />
          </span>
          <div>
            <strong className="stat-num">{savedIds.length}</strong>
            <span className="stat-label">Saved Events</span>
          </div>
          <ChevronRight size={17} className="stat-arrow" aria-hidden="true" />
        </Link>
      </div>

      <section className="profile-settings-card" aria-labelledby="prefs-heading">
        <h2 id="prefs-heading" className="settings-heading">
          Preferences & Prototype Controls
        </h2>

        <div className="settings-list">
          <div className="settings-row">
            <div className="settings-row-info">
              <Bell size={18} className="settings-row-icon" aria-hidden="true" />
              <div>
                <strong>Event Alerts (Demo)</strong>
                <p>Receive simulated pass confirmations and lineup reminders</p>
              </div>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={profile.notificationsEnabled}
              aria-label="Toggle demo event alerts"
              className={`toggle-switch ${profile.notificationsEnabled ? 'is-on' : ''}`}
              onClick={handleToggleAlerts}
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          <div className="settings-row">
            <div className="settings-row-info">
              <RotateCcw size={18} className="settings-row-icon" aria-hidden="true" />
              <div>
                <strong>Reset Prototype Storage</strong>
                <p>Clear local demo bookings and restore starter wishlist</p>
              </div>
            </div>
            <button type="button" className="btn btn-secondary settings-reset-btn" onClick={resetDemoData}>
              Reset
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
