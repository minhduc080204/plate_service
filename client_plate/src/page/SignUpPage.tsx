import {
    Alert,
    Box,
    Button,
    Container,
    Link,
    Paper,
    TextField,
    Typography,
} from "@mui/material";
import React, { useState } from "react";
import { PasswordField } from "../components/components";
import { addUser, type UserData, type VehicleData } from "../firebase/utils";

const SignUpPage: React.FC = () => {
    const [phone, setPhone] = useState("");
    const [plateNumber, setPlateNumber] = useState("");
    const [name, setName] = useState("");
    const [vehicleName, setVehicleName] = useState("");
    const [color, setColor] = useState("");
    const [password, setPassword] = useState("");
    const [rePassword, setRePassword] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const validation = () => {
        setMessage("")
        if (!name.trim()) {
            setMessage("Hãy nhập tên!")
            return false;
        }
        if (!phone.trim()) {
            setMessage("Hãy nhập Số điện thoại!")
            return false;
        }
        if (!vehicleName.trim()) {
            setMessage("Hãy nhập tên xe!")
            return false;
        }
        if (!color.trim()) {
            setMessage("Hãy nhập màu xe!")
            return false;
        }
        if (!plateNumber.trim()) {
            setMessage("Hãy nhập Biển số xe!")
            return false;
        }
        if (!password.trim()) {
            setMessage("Hãy nhập mật khẩu!")
            return false;
        }
        if (password.trim() !== rePassword.trim()) {
            setMessage("Mật khẩu chưa khớp!")
            return false;
        }
        return true
    }

    const handleRegister = async () => {
        if (!validation()) {
            return;
        }
        setIsLoading(true);
        const userData: UserData = {
            name: name,
            phone: phone,
            password: password,
        }
        const vehicleData: VehicleData = {
            vehicleName: vehicleName,
            color: color,
            plateNumber: plateNumber, 
        }
        if (await addUser(userData, vehicleData)) {
            setMessage("ok")
        } else {
            setMessage("faild")
        }
        setIsLoading(false);

    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, marginTop: 5 }}>
                <Typography variant="h5" gutterBottom textAlign="center">
                    Đăng ký Biển Số Xe
                </Typography>
                <Typography variant="subtitle2" gutterBottom textAlign="center" color="textSecondary">
                    Hãy nhập đầy đủ các thông tin
                </Typography>
                <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <TextField
                        label="Họ tên"
                        variant="outlined"
                        value={name}
                        fullWidth
                        onChange={(e) => setName(e.target.value)}
                    />
                    <TextField
                        label="Số điện thoại"
                        variant="outlined"
                        type="number"
                        value={phone}
                        fullWidth
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <TextField
                        label="Tên xe"
                        variant="outlined"
                        value={vehicleName}
                        fullWidth
                        onChange={(e) => setVehicleName(e.target.value)}
                    />
                    <TextField
                        label="Màu xe xe"
                        variant="outlined"
                        value={color}
                        fullWidth
                        onChange={(e) => setColor(e.target.value)}
                    />
                    <TextField
                        label="Biển số xe"
                        variant="outlined"
                        value={plateNumber}
                        fullWidth
                        onChange={(e) => setPlateNumber(e.target.value)}
                    />
                    <PasswordField
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <PasswordField
                        type="repassword"
                        value={rePassword}
                        onChange={(e) => setRePassword(e.target.value)}
                    />
                    <Button variant="outlined" color="success" loading={isLoading} onClick={handleRegister}>
                        Đăng ký
                    </Button>
                    {message && <Alert severity="warning">{message}</Alert>}
                    <Link href="/signin" variant="body2">
                        Đăng Nhập
                    </Link>
                </Box>
            </Paper>
        </Container>
    );
};

export default SignUpPage;
