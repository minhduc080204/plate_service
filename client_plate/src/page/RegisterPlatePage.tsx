import {
  Alert,
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography
} from "@mui/material";
import React, { useState } from "react";
import { addPlateNumber, type VehicleData } from "../firebase/utils";
import { useAuth } from "../context/AuthContext";

const RegisterPlatePage: React.FC = () => {
  const [plateNumber, setPlateNumber] = useState("");
  const [vehicleName, setvehicleName] = useState("");
  const [color, setColor] = useState("");
  const [message, setMessage] = useState("");
  const {user} = useAuth()

  const resetForm =() => {
    setvehicleName("")
    setColor("")
    setvehicleName("")
  }

  const validation = ():Boolean => {
    setMessage("")
    const regex  = /^[0-9]{2}[A-Z]-?[0-9]{3}\.[0-9]{2}$/;
    if(!plateNumber.trim()){
      setMessage("Hãy nhập số biển số!")
      return false;
    }
  
    if(!regex.test(plateNumber.trim())){
      setMessage("Biển số chưa đúng định dạng: 12A-123.45, 12A123.45!")
      return false;
    }

    if(!vehicleName.trim()){
      setMessage("Hãy nhập Tên xe!")
      return false;
    }
    if(!color.trim()){
      setMessage("Hãy nhập Màu xe!")
      return false;
    }
    return true;
  }

  const handleRegister = async () => {
    if(!validation()){
      return;
    }
    const vehicleData: VehicleData= {
      color: color,
      plateNumber: plateNumber,
      vehicleName: vehicleName,
    }

    if(!await addPlateNumber(user?.phone+'', vehicleData)){
      setMessage("Biển số này đẫ được đăng ký !")
      return;
    }
    resetForm()
    setMessage("Đăng ký thành công")
  };

  return (
    <Container maxWidth="sm">
      <Paper elevation={3} sx={{ padding: 4, marginTop: 5 }}>
        <Typography variant="h5" gutterBottom>
          Đăng ký Biển Số Xe
        </Typography>
        <Box display="flex" flexDirection="column" gap={2}>
          <TextField
            label="Biển số xe"
            variant="outlined"
            required
            value={plateNumber}
            onChange={(e) => setPlateNumber(e.target.value)}
          />
          <TextField
            label="Tên xe"
            variant="outlined"
            required
            value={vehicleName}
            onChange={(e) => setvehicleName(e.target.value)}
          />
          <TextField
            label="Màu xe"
            variant="outlined"
            required
            value={color}
            onChange={(e) => setColor(e.target.value)}
          />
          <Button variant="contained" onClick={handleRegister}>
            Đăng ký
          </Button>
          {message && <Alert severity="warning">{message}</Alert>}
          
        </Box>
      </Paper>
    </Container>
  );
};

export default RegisterPlatePage;
