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
import { useNavigate } from "react-router-dom";
import { PasswordField } from "../components/components";
import { useAuth } from "../context/AuthContext";
import { signIn, type UserData } from "../firebase/utils";

const SignInPage: React.FC = () => {
    const navigate = useNavigate();
    const {signin} = useAuth();
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const validation = () => {
        setMessage("")
        if (!phone.trim()) {
            setMessage("Hãy nhập Số điện thoại!")
            return false;
        }
        if (!password.trim()) {
            setMessage("Hãy nhập mật khẩu!")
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
            name: null,
            phone: phone,
            password: password,
        }
        const loginData = await signIn(userData);

        if (loginData) {
            signin(loginData as UserData)
            navigate("/home")
        } else {
            setMessage("faild")
        }
        setIsLoading(false);
    };

    return (
        <Container maxWidth="sm">
            <Paper elevation={3} sx={{ padding: 4, marginTop: 5 }}>
                <Typography variant="h5" gutterBottom textAlign="center">
                    Đăng Nhập Hệ Thống
                </Typography>                
                <Typography variant="subtitle2" gutterBottom textAlign="center" color="textSecondary">
                    Chào mừng đến với SmartKeeper
                </Typography>
                <Box display="flex" flexDirection="column" alignItems="center" gap={2}>
                    <img src="https://mui.com/static/logo.png" alt="Logo" style={{ height: 60 }} />
                    <TextField
                        label="Số điện thoại"
                        variant="outlined"
                        type="number"
                        value={phone}
                        size="small"
                        fullWidth
                        onChange={(e) => setPhone(e.target.value)}
                    />
                    <PasswordField
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <Button variant="outlined" color="success" loading={isLoading} onClick={handleRegister}>
                        Đăng Nhập
                    </Button>
                    {message && <Alert severity="warning">{message}</Alert>}
                    <Link href="/signup" variant="body2">
                        Đăng Ký
                    </Link>
                </Box>
            </Paper>
        </Container>
    );
};

export default SignInPage;
