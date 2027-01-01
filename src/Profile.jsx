import axios from "axios";
import { useState, useEffect } from "react";

function Profile() {
  const [profile, setProfile] = useState(null);
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/profile")
      .then((response) => {
        setProfile(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
      axios
      .get("http://localhost:3000/followers")
      .then((response) => {
        setFollowers(response.data);
      })
      .catch((err) => {
        console.error(err);
      });
  }, []);

  function handleOnChange(e) {
    setProfile((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  }
  function unfollow(id) {
    axios
      .delete(`http://localhost:3000/followers/${id}`)
      .then(() => {
        setFollowers((prev) => prev.filter((item) => item.id !== id));
        alert("User unfollowed successfully!");
      })
      .catch((error) => {
        console.error("Error unfollowing user:", error);
        alert("Failed to unfollow user.");
      });
  }
  function handleUpdate() {
    axios
      .put("http://localhost:3000/profile", profile)
      .then((response) => {
        setProfile(response.data);
        console.log("Profile updated successfully:", response.data);
        alert("Profile updated!");
      })
      .catch((error) => {
        console.error("Error updating profile:", error);
      });
  }

  return (
    <div className="d-flex flex-column justify-content-center align-items-center min-vh-100 py-5 gap-4">
      {profile ? (
        <div
          className="d-flex flex-column align-items-center gap-3 w-100 px-3"
          style={{ maxWidth: "400px" }}
        >
          <img
            src={profile.profile_pic}
            className="rounded-circle object-fit-cover"
            style={{ width: "150px", height: "150px" }}
            alt="Profile"
          />

          <h5>{profile.full_name}</h5>

          <input
            type="text"
            value={profile.full_name ?? ""}
            name="full_name"
            onChange={handleOnChange}
            className="form-control"
          />
          <input
            type="text"
            value={profile.profile_pic ?? ""}
            name="profile_pic"
            onChange={handleOnChange}
            className="form-control"
          />
          <button
            type="button"
            className="btn btn-primary w-100"
            onClick={handleUpdate}
          >
            Update
          </button>
        </div>
      ) : (
        <div>Loading...</div>
      )}

      <div className="w-100 px-3" style={{ maxWidth: "400px" }}>
        <h6 className="mb-3 fw-semibold">Followers</h6>
        {followers.length > 0 ? (
          <div className="d-flex flex-column gap-3">
            {followers.map((follower) => (
              <div
                key={follower.id}
                className="d-flex align-items-center"
              >
                <img
                  src={follower.profile_pic}
                  alt={follower.username}
                  className="rounded-circle dp"
                />
                <span className="fw-semibold text-truncate me-2">
                  {follower.username}
                </span>
                <button
                  type="button"
                  onClick={() => unfollow(follower.id)}
                  className="btn btn-outline-primary btn-sm ms-auto flex-shrink-0"
                  style={{ minWidth: "85px" }}
                >
                  Unfollow
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div>Loading...</div>
        )}
      </div>
    </div>
  );
}

export default Profile;
