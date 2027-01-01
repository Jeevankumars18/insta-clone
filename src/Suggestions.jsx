import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Suggestions() {
  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/profile')
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    fetch('http://localhost:3000/suggestions')
      .then((res) => res.json())
      .then((data) => setSuggestions(data))
      .catch((err) => console.log(err));
  }, []);

  if (!profile) {
    return <div>Loading...</div>;
  }
  function handleFollow(id, username, profile_pic) {
    axios
      .post('http://localhost:3000/followers', {
        id,
        username,
        profile_pic,
      })
      .then(() => {
        alert('User followed successfully!');
      })
      .catch((error) => {
        console.error('Error following user:', error);
        alert('Failed to follow user.');
      });
  }
  return (
    <div className="suggestions p-4">
      <div className="d-flex align-items-center mb-4" key={profile.id}>
        <div
          className="d-flex align-items-center"
          role="button"
          onClick={() => navigate('/profile')}
        >
          <img
            className="rounded-circle dp"
            src={profile.profile_pic}
            alt="profile picture"
          />
          <h5>{profile.username}</h5>
        </div>
        <small className="text-primary fw-semibold ms-auto">Switch</small>
      </div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="text-secondary">Suggestions for you</h5>
        <b className="small">See All</b>
      </div>

      <div className="seeall">
       {suggestions.length>0?(
            <div>
                  {
                    suggestions.map((suggestion)=>(
                        <div className="my-3" key={suggestion.id}>
                            <div className="d-flex align-items-center">
                                <img className="rounded-circle dp" src={suggestion.profile_pic} alt="profile picture" />
                                <div>
                                  <h5>{suggestion.username}</h5>
                                  <small className="text-secondary">{suggestion.followers} followers</small>
                                </div>
                                <button
                                  type="button"
                                  onClick={()=>handleFollow(suggestion.id, suggestion.username, suggestion.profile_pic)}
                                  className="btn btn-link p-0 text-decoration-none text-primary fw-semibold ms-auto"
                                >
                                  Follow
                                </button>
                            </div>
                        </div>
                    ))
                  }  
            </div>
       ):(
        <div>
            Loading...
        </div>
       )

       } 
      </div>
    </div>
  );
}

export default Suggestions;