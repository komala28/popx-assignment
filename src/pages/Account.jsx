import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Account() {
  const [user, setUser] = useState({});
  const [showEdit, setShowEdit] = useState(false);
  const [editName, setEditName] = useState("");
  const [editCompany, setEditCompany] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = JSON.parse(
      localStorage.getItem("user")
    );

    if (storedUser) {
      setUser(storedUser);
      setEditName(storedUser.fullName || "");
      setEditCompany(storedUser.company || "");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    toast.success("Logged Out Successfully");
    navigate("/login");
  };

  const handleSave = () => {
    const updatedUser = {
      ...user,
      fullName: editName,
      company: editCompany,
    };

    localStorage.setItem(
      "user",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
    setShowEdit(false);

    toast.success("Profile Updated");
  };

  return (
    <div className="account-container">

      <div className="account-header">
        <button
          className="header-back-btn"
          onClick={() => navigate(-1)}
        >
          ←
        </button>

        <div className="header-title">
            <span>Account Settings</span>

        <button
    className="header-edit-btn"
    onClick={() => setShowEdit(true)}
  >
    ✏️
     </button>
</div>
      </div>

      <div className="profile-section">
        <div className="profile-top">

          <div className="profile-image-wrapper">
            <img
              src="https://i.pravatar.cc/150"
              alt="profile"
              className="profile-image"
            />

            <div className="camera-icon">
              📷
            </div>
          </div>

          <div className="profile-info">
            <h3>{user.fullName}</h3>
            <p>{user.email}</p>
            <p>{user.company}</p>
          </div>

          <button
            className="edit-icon-btn"
            onClick={() => setShowEdit(true)}
          >
            ✏️
          </button>

        </div>

        <p className="profile-description">
          Lorem Ipsum Dolor Sit Amet,
          Consetetur Sadipscing Elitr,
          Sed Diam Nonumy Eirmod Tempor
          Invidunt Ut Labore Et Dolore
          Magna Aliquyam Erat.
        </p>
      </div>

      {showEdit && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Edit Profile</h3>

            <input
              type="text"
              placeholder="Full Name"
              value={editName}
              onChange={(e) =>
                setEditName(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Company Name"
              value={editCompany}
              onChange={(e) =>
                setEditCompany(e.target.value)
              }
            />

            <div className="modal-buttons">
              <button onClick={handleSave}>
                Save
              </button>

              <button
                onClick={() =>
                  setShowEdit(false)
                }
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>

    </div>
  );
}

export default Account;