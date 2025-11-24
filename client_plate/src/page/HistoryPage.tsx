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
import { historyVehicles, type HistoryData } from '../firebase/utils';

export const HistoryPage = () => {
  const { user } = useAuth()
  const [histories, setHistories] = useState<HistoryData[]>([]);

  useEffect(() => {
    const fetchHistories = async () => {
      const data: HistoryData[] = await historyVehicles(user?.phone+'');
      setHistories(data);
    };
    fetchHistories();
  }, [user?.phone]);
  
  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>Tên xe</TableCell>
            <TableCell align="center">Màu xe</TableCell>
            <TableCell align="center">Biển số</TableCell>
            <TableCell align="center">Trạng thái</TableCell>
            <TableCell align="right">Thời gian</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {histories.map((history) => (
            <TableRow
              key={history.key}
              sx={{ '&:last-child td, &:last-child th': { border: 0 } }}
            >
              <TableCell component="th" scope="row">
                {history.vehicleName}
              </TableCell>
              <TableCell align="center">{history.color}</TableCell>
              <TableCell align="center">{history.plateNumber}</TableCell>
              <TableCell align="center">
                {history.status == 'in' ? <Chip label="Đang Đỗ" color="success" /> : <Chip label="Ra Ngoài" color="primary" />}
              </TableCell>
              <TableCell align="right">{history.timestamp}</TableCell>
              {/* <TableCell align="right">{row.protein}</TableCell> */}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
