import { Box, TextField,Card,CardContent, CardHeader, Button,Typography} from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import LockIcon from "@mui/icons-material/Lock";

const LoginPage = () => {
  return (
    <Box>
      <Box sx={{ width: "500px", margin: "auto", mt: 2 }}>
        <Card sx={{height:"350px"}}>
          <CardHeader title="Login Page" sx={{backgroundColor:"#1976d2",color:"White",textAlign:"left"}}/>
          <CardContent>
            <Box>
              <PersonIcon sx={{color:"#1976d2"}}/>
              <TextField type="text" size="small" placeholder="Enter User ID" />
            </Box>
            <Box sx={{ mt: 2 }}>
              <LockIcon sx={{color:"#1976d2"}}/>
              <TextField
                type="text"
                size="small"
                placeholder="Enter Password"
              />
            </Box>
            <Box sx={{mt:2}}>
              <Button variant="contained" type="submit">
                Submit
              </Button>
              <Button variant="outlined" sx={{ml:2}}>
                Reset
              </Button>
            </Box>
            <Box sx={{mt:2}}>
              <a href="#">forgot Password?</a>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default LoginPage;
