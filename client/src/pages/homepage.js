import React, { useState } from 'react';
import { AppBar, Box, Toolbar, IconButton, Typography, Stack, Tab, Tabs, MenuItem, Menu } from '@mui/material';
import { useLocation, useNavigate } from "react-router-dom";
import AccountCircle from '@mui/icons-material/AccountCircle';
import MainPage from '../components/MainPage';
import MyShopPage from '../components/MyShopPage';
import PastOrdersPage from '../components/PastOrdersPage';
import BudgetPage from '../components/BudgetPage';
import HelpPage from '../components/HelpPage';
import { URL_PARAM_USERNAME } from '../constants.js';

function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParameters = new URLSearchParams(location.search);
  const userId = queryParameters.get(URL_PARAM_USERNAME);

  const [value, setValue] = useState(0);
  const [anchorEl, setAnchorEl] = useState(null);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleMenu = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div>
      <AppBar position="static">
        <Toolbar style={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="h6" style={{ marginLeft: '30px' }}>
            Xhoi
          </Typography>
          <div>
            <IconButton size='large' onClick={handleMenu}>
              <AccountCircle size='large' />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleClose}
            >
              <MenuItem onClick={handleLogout}>Logout</MenuItem>
            </Menu>
          </div>
        </Toolbar>
      </AppBar>

      <Stack direction="row" spacing={3}>
        <div>
          <Box sx={{ height: '100%', width: 200 }}>
            <Tabs value={value} onChange={handleChange} textColor='secondary' orientation='vertical' variant='fullHeight'>
              <Tab label="Main" sx={{ fontSize: '1.2rem' }} />
              <Tab label="My Shop" sx={{ fontSize: '1.2rem' }} />
              <Tab label="Past Orders" sx={{ fontSize: '1.2rem' }} />
              <Tab label="Budget" sx={{ fontSize: '1.2rem' }} />
              <Tab label="Help" sx={{ fontSize: '1.2rem' }} />
            </Tabs>
          </Box>
        </div>

        <div>
          {value === 0 && (<MainPage userId={userId} />)}
          {value === 1 && (<MyShopPage userId={userId} />)}
          {value === 2 && (<PastOrdersPage userId={userId} />)}
          {value === 3 && (<BudgetPage userId={userId} />)}
          {value === 4 && (<HelpPage />)}
        </div>
      </Stack>
    </div>
  );
}

export default HomePage;
