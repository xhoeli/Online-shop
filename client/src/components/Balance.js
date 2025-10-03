import * as React from 'react';
import { useEffect, useState } from 'react';
import { Typography, Stack } from '@mui/material';
import { useLocation } from "react-router-dom";
import Axios from 'axios';
import { ERROR_MESSAGES, GET_BALANCE_ENDPOINT } from '../constants';

export default function Balance() {
  const location = useLocation();
  const queryParameters = new URLSearchParams(location.search);
  const userId = queryParameters.get("username");

  const [totalSpent, setTotalSpent] = useState();
  const [totalEarned, setTotalEarned] = useState();

  useEffect(() => {

    Axios.get(`${GET_BALANCE_ENDPOINT}/${userId}`).then((response) => {
      if(response.data[0]){     
        setTotalSpent((response.data)[0].total_spent);
        setTotalEarned((response.data)[0].total_earned);
      }else{
        setTotalSpent(0);
        setTotalEarned(0);
      }
      

    }).catch(err => {
       console.log("Cannot get the balance: " + err); 
       
      });

  }, [userId]);
  return (
    <React.Fragment>
      <Stack direction={"row"} spacing={5} flex={"flex"}>
        <div>
          <Typography component="h2" variant="h6" color="red" gutterBottom>Spent</Typography>
          <Typography component="p" variant="h4">
            {`-${totalSpent}£`}
          </Typography>
        </div>
        <div>
          <Typography component="h2" variant="h6" color="green" gutterBottom>Earned</Typography>
          <Typography component="p" variant="h4">
            {`+${totalEarned}£`}
          </Typography>
        </div>
      </Stack>

    </React.Fragment>
  );
}