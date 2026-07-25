import { Typography } from "@mui/material";
import { Outlet } from "react-router-dom";

const HeaderLayout = () => {
  return (
    <Typography variant="h4">
      Dashboard
      <Outlet/>
    </Typography>
  );
};

export default HeaderLayout;