import React, { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';

import Button from '@mui/material/Button';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [form, setForm] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

  function capValue(e) {
    e.preventDefault();
    axios.post('/api/user/login', form)
      .then((res) => {
        console.log('Form submitted', form);
        alert(res.data.message);
        if (res.data.usertoken) {
          localStorage.setItem("token",res.data.usertoken);
          navigate('/blog');
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Invalid credentials or server error");
        navigate('/login');
      });
  }

  return (
    <Box>
      <div style={{ textAlign: 'center', marginTop: 200 }}>
        <div><h1 >Login</h1></div>

        <div><TextField
          label="Email"
          variant="outlined"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        /></div>
        <br />

        <div> <TextField
          label="Password"
          type="password"
          variant="outlined"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        /></div>
        <br />

      
          <div> 
            <Button variant="contained" onClick={capValue}>
            Login
          </Button></div>
       
      </div>
    </Box>

  );
};

export default Login;
