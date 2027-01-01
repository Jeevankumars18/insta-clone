import React from 'react'
import { useParams,Link,useNavigate} from 'react-router-dom'

function Viewstory() {
    const { id, total } = useParams();
    const [story, setStory] = React.useState(null);
    const navigate = useNavigate();
    React.useEffect(() => {
        if (Number(id) < 1 || Number(id) > Number(total)) {
            navigate('/')
            return
        }
        fetch(`http://localhost:3000/story/${id}`)
            .then(response => response.json())
            .then(data => setStory(data))
            .catch(error => console.error('Error fetching story:', error));
    }, [id, total, navigate]);

    return (
        <div>
            {story ? (
                <div className="d-flex justify-content-center align-items-center gap-3 vh-100">
                    <Link to={`/viewstory/${Number(id) - 1}/${total}`}><i className="bi bi-arrow-left-circle-fill viewstory-arrow"></i></Link>
                    <img className="viewstory-img" src={story.image} alt="story" />
                    <Link to={`/viewstory/${Number(id) + 1}/${total}`}><i className="bi bi-arrow-right-circle-fill viewstory-arrow"></i></Link>
                </div>
            ) : (
                <p className="text-center mt-5">loading</p>
            )}
        </div>
    )
}

export default Viewstory