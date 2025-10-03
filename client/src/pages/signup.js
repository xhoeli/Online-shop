import React, { useState } from "react";
import { TextField, Button, IconButton } from '@mui/material';
import Axios from 'axios';
import { useNavigate } from "react-router-dom";
import { hash } from "../utils";
import AuthFormTemplate from "../components/AuthFormTemplate";
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { ERROR_MESSAGES } from '../constants.js';
import { SIGNUP_ENDPOINT } from "../constants.js";

const Signup = () => {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [email, setEmail] = useState("");
    const [phoneNr, setPhoneNr] = useState("");
    
    function handleRegister(event) {
        event.preventDefault();
        if (username === "") {
            alert('Username cannot be empty');
        } else if (password === "") {
            alert('Password cannot be empty');
        } else {
            Axios.post(SIGNUP_ENDPOINT, { username, password, email, phoneNr })
                .then(res => {
                    if (res.data === "Error") {
                        alert("Username already exists. Please enter a new one.");
                    } else {
                        navigate("/");
                    }
                })
                .catch(err => alert(ERROR_MESSAGES.SERVER_ERROR));
        }
    };

    return (
        <AuthFormTemplate>
            <IconButton onClick={() => navigate("/")} style={{ position: 'absolute', top: '10px', left: '10px' }}>
                <ArrowBackIcon />
            </IconButton>
            <h2>Sign up</h2>
            <TextField label={'Username'} placeholder='Enter username' onChange={e => setUsername(e.target.value)} fullWidth required />
            <TextField label={'Password'} placeholder='Enter password' onChange={async e => {
                const hashedPassword = await hash(e.target.value);
                setPassword(hashedPassword)
            }} fullWidth required type="password" />
            <TextField label={'Email'} placeholder='Enter email' onChange={e => setEmail(e.target.value)} fullWidth />
            <TextField label={'Phone Number'} placeholder='Enter Phone Number' onChange={e => setPhoneNr(e.target.value)} fullWidth />
            <Button type='submit' color='primary' variant='contained' onClick={handleRegister} fullWidth>Register</Button>
        </AuthFormTemplate>
    );
};

export default Signup;
