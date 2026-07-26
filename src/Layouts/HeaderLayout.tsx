import { Box,Typography } from "@mui/material";
import { Outlet } from "react-router-dom";

const HeaderLayout = () => {
  return (
    <Box>
      <Typography>Dashboard</Typography>
      <Outlet/>
    </Box>
  );
};

export default HeaderLayout;