import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import axios from 'axios';
import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axiosInstance from '../axiosinterceptor';

const Addblog = () => {
    const [blog, setBlog] = useState({
        title: "",
        description: "",
        image: ""
    });

    const navigate = useNavigate();
    const location = useLocation(); 

    const handleChange = (e) => {
        setBlog({ ...blog, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault(); //

        if (location.state != null) {
            // update blog
            axiosInstance.put(`/blog/update/${location.state.blog._id}`, blog)
                .then((res) => {
                    alert('Blog updated');
                    navigate('/blog');
                })
                .catch((err) => {
                    console.error(err);
                });
        } else {
            //  add blog
            axiosInstance.post("/blog/add", blog)
                .then((res) => {
                    alert("Blog added");
                    setBlog({
                        title: "",
                        description: "",
                        image: ""
                    });
                })
                .catch((err) => {
                    console.error(err);
                });
        }
    };

    useEffect(() => {
        if (location.state != null) {
            setBlog({
                title: location.state.blog.title,
                description: location.state.blog.description,
                image: location.state.blog.image
            });
        }
    }, [location.state]);

    return (
        <div>
            <Box sx={{ pl: 80, pt: 20 }}>
                <h2>{location.state ? "Update Blog" : "Add Blog"}</h2>
                <form onSubmit={handleSubmit}>
                    <TextField 
                        label="Blog Name" 
                        name='title' 
                        value={blog.title} 
                        onChange={handleChange} 
                        variant="outlined" 
                    /><br /><br />
                    <TextField 
                        label="Blog Description" 
                        name='description' 
                        value={blog.description} 
                        onChange={handleChange} 
                        variant="outlined" 
                    /><br /><br />
                    <TextField 
                        label="Image URL" 
                        name='image' 
                        value={blog.image} 
                        onChange={handleChange} 
                        variant="outlined" 
                    /><br /><br />
                    <Button variant="contained" type='submit'>
                        {location.state ? "Update" : "Submit"}
                    </Button>
                </form>
            </Box>
        </div>
    );
};

export default Addblog;
