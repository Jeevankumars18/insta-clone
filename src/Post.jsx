import { useState } from 'react'
import { useEffect } from 'react'
function Post() {
    const [posts, setposts]=useState([]);
    useEffect(()=>{
            fetch('http://localhost:3000/posts').
            then((data)=>data.json()).
            then((data)=>setposts(data)).
            catch((err)=>console.log(err))
    },[])

  return (
    <div className="d-flex justify-content-center px-3">
       {posts.length>0?(
            <div className="posts-list">
                  {
                    posts.map((post)=>(
                        <div className="my-4" key={post.id}>
                            <div className="d-flex align-items-center mb-2">
                                <img className="rounded-circle dp" src={post.user.profile_pic} alt="profile picture" />
                                <h5 className="mb-0 fs-6 fw-semibold">{post.user.username}</h5>
                            </div>

                            <img className="image" src={post.image} alt="post" />
                            <div className="my-2 fs-5">
                                <i className="bi bi-heart"></i>
                                <i className="bi bi-chat"></i>
                                <i className="bi bi-send"></i>
                            </div>
                            <div className="mb-1">
                                <b>{post.likes} likes</b>
                            </div>
                            <p className="mb-0">{post.caption}</p>
                        
                    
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
  )
}

export default Post