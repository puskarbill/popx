import { useState } from 'react';
import { useUser } from '../context/UserContext';

// ── Default avatar ─────────────────────────────────────────────────────────────
// To use your own static image:
//   1. Add your image to src/assets/  (e.g. src/assets/avatar.jpg)
//   2. Import it:  import myAvatar from '../assets/avatar.jpg';
//   3. Replace the value below with: myAvatar
const DEFAULT_AVATAR = 'https://i.pravatar.cc/150?img=47';

const CameraIcon = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 15.2A3.2 3.2 0 1 0 12 8.8a3.2 3.2 0 0 0 0 6.4zm8-12h-2.18l-1.31-1.4A2 2 0 0 0 15.05 1H8.95a2 2 0 0 0-1.46.8L6.18 3.2H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-13a2 2 0 0 0-2-2zm-8 13a5 5 0 1 1 0-10 5 5 0 0 1 0 10z" />
  </svg>
);

const Account = () => {
  const { user } = useUser();
  const [avatar, setAvatar] = useState(DEFAULT_AVATAR);

  // URL.createObjectURL is far more efficient than FileReader:
  // — No base64 encoding (avoids ~33% size overhead of data URLs)
  // — Returns instantly (no async callback needed)
  // — Browser manages the raw binary directly in memory
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file || !file.type.startsWith('image/')) return;

    // Revoke the previous blob URL to free memory before creating a new one
    if (avatar.startsWith('blob:')) URL.revokeObjectURL(avatar);
    setAvatar(URL.createObjectURL(file));
  };

  return (
    <div className="page">
      <div className="account-header">
        <h2>Account Settings</h2>
      </div>

      <div className="account-body">
        <div className="profile-row">

          {/* Wrapping in <label> forwards clicks to the hidden input natively —
              no useRef needed. Clicking the avatar or camera badge opens the picker. */}
          <label className="avatar-wrap" title="Change profile picture">
            <img src={avatar} alt="Profile" />
            <span className="camera-badge"><CameraIcon /></span>
            {/* Change accept to e.g. "image/png, image/jpeg" to restrict formats */}
            <input type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
          </label>

          <div className="profile-info">
            {/* Falls back gracefully if user accessed this page directly */}
            <h3>{user.name  || 'Your Name'}</h3>
            <p>{user.email || 'your@email.com'}</p>
          </div>
        </div>

        <hr className="divider" />

        <p className="bio">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam
          Erat, Sed Diam
        </p>

        <hr className="divider" />
      </div>
    </div>
  );
};

export default Account;
