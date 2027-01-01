import { useEffect } from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
function Stories() {
  const[stories, setStories] = useState([])
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:3000/story')
      .then(response => response.json())
      .then(data => setStories(data))
      .catch(error => console.error('Error fetching stories:', error));
  }, []);
  let total = stories.length
  return (
    <div className="stories d-flex align-items-center">

      {stories.length > 0 ? (
        
          stories.map(story => (
            <div key={story.id} className="story-item d-flex flex-column align-items-center" onClick={() => navigate(`/viewstory/${story.id}/${total}`)}>
              <div className="gradient-border">
              <img src={story.user.profile_pic} alt={story.user.username} className="Story-dp rounded-circle"/>

              </div>
              <p className="story-username text-truncate">{story.user.username}</p>
            </div>
          ))
        
      ) : (
        <p className="mb-0">No stories available.</p>
      )}
    </div>
  )
}

export default Stories