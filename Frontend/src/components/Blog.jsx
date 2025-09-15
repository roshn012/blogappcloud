import React from 'react'
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { useEffect } from 'react';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';

const Blog = () => {
  const [blogs, setBlogs] = useState([]);

  useEffect(() => {
    axios.get('/api/blog/', blogs)
      .then((res) => {
        setBlogs(res.data)

      })
      .catch((err) => {
        console.error(err);
        alert("Invalid credentials or server error");
      })
  }, [])

// function for delete
  const deleteBlogs = (id) => {
    axiosInstance.delete('/blog/delete/' + id)
      .then((res) => {
        alert('deleted successfully')
        window.location.reload()
      })
      .catch((err) => {
        console.log(err)
      }) 
}
 //function for update

      let navigate=useNavigate();
      let updateBlog = (blog) => {
      navigate('/addblog',{state:{blog}})   
  }

  return (
    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
      {blogs.map((blog, index) => (
        <Card key={index} sx={{ maxWidth: 345, marginTop: 5 }}>
          <CardMedia
            component="img"
            height="140"
            image={blog.image}
            title={blog.title}
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {blog.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {blog.description}
            </Typography>

          </CardContent>
          <CardActions>
            <Button size="small">Learn More</Button>
            <Button size="small" onClick={()=>{updateBlog(blog)}}>Update</Button>
            <Button size="small" onClick={() => { deleteBlogs(blog._id) }}>Delete</Button>
          </CardActions>
        </Card>
      ))}
    </div>
  )
}

export default Blog