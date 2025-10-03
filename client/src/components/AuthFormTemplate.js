import React from 'react';
import { Paper, Stack, Grid } from '@mui/material';

function AuthFormTemplate({ children }) {
    const paperStyle = { padding: 20, height: '70vh', width: 500, margin: "40px auto", backgroundColor: "white" };

    return (
        <div style={{ backgroundImage: "url(/xhoiback5.jpg)", backgroundSize: 'cover', backgroundPosition: 'center', height: '100vh' }}>
            <Grid>
                <Paper elevation={10} style={paperStyle}>
                    <Stack spacing={2} margin={2}>
                        {children}
                    </Stack>
                </Paper>
            </Grid>
        </div>
    );
}

export default AuthFormTemplate;
