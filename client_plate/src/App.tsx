// // App.tsx
// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import RegisterPlatePage from "./page/RegisterPlatePage";

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/"  element={<RegisterPlatePage/>}/>
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
// src/App.tsx
import AssignmentIcon from '@mui/icons-material/Assignment';
import DashboardIcon from '@mui/icons-material/Dashboard';
import RestoreIcon from '@mui/icons-material/Restore';
import type { Navigation } from '@toolpad/core';
import { ReactRouterAppProvider } from '@toolpad/core/react-router';
import { Outlet } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const NAVIGATION: Navigation = [
  {
    kind: 'header',
    title: 'Chức năng',
  },
  {
    title: 'Trang chủ',
    icon: <DashboardIcon />,
    segment: 'home',
  },
  {
    title: 'Đăng ký biển số',
    icon: <AssignmentIcon />,
    segment: 'register_plate',
  },
  {
    title: 'Lịch sử ra vào',
    icon: <RestoreIcon/>,
    segment: 'history',
  },
];

const BRANDING = {
  title: 'Hệ thống giữ xe',
  logo: <img src="https://mui.com/static/logo.png" alt="Logo" style={{ height: 40 }} />,
  homeUrl: '/home',

};

export default function App() {
  const { user, signout } = useAuth();
  const AUTHENTICATION = {
    signIn: () => {console.log("login");},
    signOut: signout,
  }

  const userss = {
    email: user?.phone,
    name: user?.name
  }
  return (
    <ReactRouterAppProvider
      navigation={NAVIGATION} branding={BRANDING}
      authentication={AUTHENTICATION}
      session={{ user: userss }}
    >
      <Outlet />
    </ReactRouterAppProvider>
  );
}
