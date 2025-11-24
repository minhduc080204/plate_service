import { Chip } from '@mui/material';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { getHomeData, type HistoryData } from '../firebase/utils';

export const HomePage = () => {
    const { user } = useAuth()
    const [histories, setHistories] = useState<HistoryData[]>([]);
    
      useEffect(() => {
        const fetchHistories = async () => {
          const data: HistoryData[] = await getHomeData(user?.phone+'');
          setHistories(data);
        };
        fetchHistories();
      }, [user?.phone]);

    return (
        <TableContainer component={Paper}>
            <Table sx={{ minWidth: 650 }} aria-label="simple table">
                <TableHead>
                    <TableRow>
                        <TableCell align="left">Tên xe</TableCell>
                        <TableCell align="center">Màu xe</TableCell>
                        <TableCell align="center">Biển số</TableCell>
                        <TableCell align="center">Trạng thái</TableCell>
                        <TableCell align="right">Thời gian</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {histories&&histories.map((history)=>(
                        <TableRow
                            key={history.key}
                            sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
                        >
                            <TableCell component="th" scope="row">
                                {history.vehicleName}
                            </TableCell>
                            <TableCell align="center" scope="row">
                                {history.color}
                            </TableCell>
                            <TableCell align="center" scope="row">
                                {history.plateNumber}
                            </TableCell>
                            <TableCell align="center" scope="row">
                                {history.status == 'in' ? <Chip label="Đang Đỗ" color="success" /> : <Chip label="Ra Ngoài" color="primary" />}
                            </TableCell>
                            <TableCell align="right" scope="row">
                                {history.timestamp}
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}