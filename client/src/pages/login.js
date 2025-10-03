// Login.js
import React, { useState } from 'react';
import { TextField, Typography, Button } from '@mui/material';
import Axios from 'axios';
import { hash } from '../utils';
import { useNavigate } from "react-router-dom";
import AuthFormTemplate from '../components/AuthFormTemplate';
import { ERROR_MESSAGES, LOGIN_ENDPOINT, URL_PARAM_USERNAME, URL_PARAM_CART } from '../constants';

function Login() {
    const navigate = useNavigate();
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();
        Axios.post(LOGIN_ENDPOINT, { username, password })
            .then(res => {
                if (res.data === "Login Successfully") {
                    setIsLoggedIn(true);
                } else {
                    setIsLoggedIn(false);
                    alert('Wrong username or password');
                }
            })
            .catch(err => alert(ERROR_MESSAGES.SERVER_ERROR));
    };

    return (
        <div>
            {isLoggedIn ?
                navigate(`/homepage?${URL_PARAM_USERNAME}=${username}&${URL_PARAM_CART}=false`)
                :
                <AuthFormTemplate>
                    <h2>Login</h2>
                    <TextField label={'Username'} placeholder='Enter username'
                        onChange={e => setUsername(e.target.value)} fullWidth required />
                    <TextField label={'Password'} placeholder='Enter password'
                        onChange={async e => {
                            const hashedPassword = await hash(e.target.value);
                            setPassword(hashedPassword)
                        }} fullWidth required type="password" />
                    <Button type='submit' color='primary' variant='contained'
                        onClick={handleSubmit} fullWidth>Sign in</Button>
                    <Typography>Do you have an account ?
                        <a href="signup"> Sign up</a>
                    </Typography>
                </AuthFormTemplate>
            }
        </div>
    );
}

export default Login;
