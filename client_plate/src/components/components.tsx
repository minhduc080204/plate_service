import { PhoneAndroid, Visibility, VisibilityOff } from "@mui/icons-material";
import { Button, FormControl, IconButton, InputAdornment, InputLabel, Link, OutlinedInput, TextField } from "@mui/material";
import React from "react";

interface PasswordFieldProps {
    type: "password"|"repassword";
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}


export const PasswordField: React.FC<PasswordFieldProps> = ({ type, value ,onChange }) => {
    const [showPassword, setShowPassword] = React.useState(false);

    const handleClickShowPassword = () => setShowPassword((show) => !show);

    const handleMouseDownPassword = (event: React.MouseEvent) => {
        event.preventDefault();
    };

    return (
        <FormControl fullWidth variant="outlined">
            <InputLabel size="small" htmlFor="outlined-adornment-password">
                {type=="password"?'Mật khẩu':'Nhập lại Mật khẩu'}
            </InputLabel>
            <OutlinedInput
                id="outlined-adornment-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                size="small"
                value={value}
                onChange={onChange}
                endAdornment={
                    <InputAdornment position="end">
                        <IconButton
                            aria-label="toggle password visibility"
                            onClick={handleClickShowPassword}
                            onMouseDown={handleMouseDownPassword}
                            edge="end"
                            size="small"
                        >
                            {showPassword ? (
                                <VisibilityOff fontSize="inherit" />
                            ) : (
                                <Visibility fontSize="inherit" />
                            )}
                        </IconButton>
                    </InputAdornment>
                }
                label="Mật khẩu"
            />
        </FormControl>
    );
}

export const SignUpLink = () => {
    return (
        <Link href="/signup" variant="body2">
            Đăng ký
        </Link>
    );
}

export const SignInLink = () => {
    return (
        <Link href="/signin" variant="body2">
            Đăng nhập
        </Link>
    );
}
export const SignUpButton = () => {
    return (
        <Button
            type="submit"
            variant="outlined"
            color="info"
            size="small"
            disableElevation
            fullWidth
            sx={{ my: 2 }}
        >
            Đăng Ký
        </Button>
    );
}

export const SignInButton = () => {
    return (
        <Button
            type="submit"
            variant="outlined"
            color="info"
            size="small"
            disableElevation
            fullWidth
            sx={{ my: 2 }}
        >
            Đăng Nhập
        </Button>
    );
}

export const EmailField = () => {
    return (
        <TextField
            id="input-with-icon-textfield"
            label="Số điện thoại"
            name="sdt"
            type="number"
            size="small"
            required
            fullWidth
            slotProps={{
                input: {
                    startAdornment: (
                        <InputAdornment position="start">
                            <PhoneAndroid fontSize="inherit" />
                        </InputAdornment>
                    ),
                },
            }}
            variant="outlined"
        />
    );
}