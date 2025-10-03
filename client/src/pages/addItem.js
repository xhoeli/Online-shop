import React, { useState } from "react";
import { TextField, Typography, Stack, Paper, Grid, Button } from '@mui/material';
import Axios from 'axios';
import CloseIcon from '@mui/icons-material/Close';
import { useNavigate, useLocation } from "react-router-dom";
import { URL_PARAM_USERNAME, URL_PARAM_CART, ERROR_MESSAGES, UPLOAD_ITEM_ENDPOINT } from "../constants";

const AddItem = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const queryParameters = new URLSearchParams(location.search);
    const userId = queryParameters.get(URL_PARAM_USERNAME);

    const [title, setTitle] = useState("");
    const [shortDesc, setShortDesc] = useState("");
    const [sellingPrice, setSellingPrice] = useState(0);
    const [rentPerDayPrice, setRentPerDayPrice] = useState(0);
    const [file, setFile] = useState();

    function handleClose() {
        navigate(`/homepage?${URL_PARAM_USERNAME}=${userId}&${URL_PARAM_CART}=false`);
    }

    function handleUpload() {
        const formData = new FormData();
        formData.append('image', file);
        formData.append('title', title);
        formData.append('shortDesc', shortDesc);
        formData.append('sellingPrice', sellingPrice);
        formData.append('rentingPricePerDay', rentPerDayPrice);

        Axios.post(`${UPLOAD_ITEM_ENDPOINT}/${userId}`, formData)
            .then(res => {
                if (res.data.Status === "Success") {
                    alert("Item uploaded with success");
                } else {
                    alert("Error uploading the item");
                }
            })
           

        navigate(`/homepage?${URL_PARAM_USERNAME}=${userId}&${URL_PARAM_CART}=false`);
    };

    const formStyle = { padding: 30, height: '80vh', width: 550, margin: "40px auto" };

    return (
        <div>
            <Paper elevation={10} style={formStyle}>
                <Button style={{ top: 18, left: 420 }} onClick={handleClose}><CloseIcon /></Button>
                <Stack spacing={3} margin={2}>
                    <Grid align='center'>
                        <h2>Add New Item</h2>
                    </Grid>

                    <TextField label={'Title'} placeholder='Enter title' onChange={e => setTitle(e.target.value)} fullWidth required />
                    <TextField label={'Description'} placeholder='Enter a short description' onChange={e => setShortDesc(e.target.value)} fullWidth required />
                    <TextField label={'Selling Price'} placeholder='Enter selling price' onChange={e => setSellingPrice(e.target.value)} fullWidth />
                    <TextField label={'Price Per Day'} placeholder='Enter rent per day price' onChange={e => setRentPerDayPrice(e.target.value)} fullWidth />
                    <Typography>Upload Pictures</Typography>
                    <input type="file" onChange={e => setFile(e.target.files[0])} />
                    <Button type='submit' color='primary' variant='contained' onClick={handleUpload} fullWidth>Upload </Button>
                    <Typography></Typography>
                </Stack>
            </Paper>
        </div>
    );
};

export default AddItem;
