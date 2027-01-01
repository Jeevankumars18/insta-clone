import {useNavigate} from 'react-router-dom'

function Sidebar() {
  const navigate = useNavigate()

  return (
    <div className="p-3 position-fixed">
      <div className="d-flex flex-column gap-3">
        <div><img className="logo-text" src="/assets/insta text.jpg" alt="Instagram Logo" /></div>
        <div className="d-flex align-items-center"><i className="bi bi-house-door fs-5"></i> Home</div>
        <div className="d-flex align-items-center"><i className="bi bi-search fs-5"></i> Search</div>
        <div className="d-flex align-items-center"><i className="bi bi-compass fs-5"></i> Explore</div>
        <div className="d-flex align-items-center"><i className="bi bi-camera-reels fs-5"></i> Reels</div>
        <div className="d-flex align-items-center"><i className="bi bi-chat-dots fs-5"></i> Messages</div>
        <div className="d-flex align-items-center"><i className="bi bi-heart fs-5"></i> Notifications</div>
        <div className="d-flex align-items-center"><i className="bi bi-plus-square fs-5"></i> Create</div>
        <div className="d-flex align-items-center" role="button" onClick={() => navigate('/profile')}><i className="bi bi-person-circle fs-5" ></i> Profile</div>
      </div>

      <div className="d-flex position-fixed bottom-0 flex-column gap-3 mb-3">
        <div className="d-flex align-items-center"><i className="bi bi-threads fs-5"></i> Threads</div>
        <div className="d-flex align-items-center"><i className="bi bi-list fs-5"></i> More</div>
      </div>
    </div>
  )
}

export default Sidebar