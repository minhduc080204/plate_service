import { get, ref, set, update } from 'firebase/database';
import { db } from './firebase';

export interface HistoryData {
  key: string
  vehicleName: string;
  color:string,
  plateNumber: string;
  status: string;
  timestamp: string
}
export interface VehicleData {
  vehicleName: string;
  plateNumber: string; 
  color: string;
}

export interface UserData {
  phone: string;
  name: string|null;
  password: string;
}

export const addUser = async (user: UserData, vehicleData: VehicleData): Promise<boolean> => {
  try {    
    const userRef = ref(db, `users/${user.phone}`);
    const snapshot = await get(userRef);
    if(snapshot.exists()){
      console.log("exiteds");
      return false
    }    
    const plateNumber=vehicleData.plateNumber.replace('-','').replace('.','').trim()
    const userDataWithCar = {
      ...user,
      vehicle: {
        [plateNumber]: {
          plateNumber: vehicleData.plateNumber,
          vehicleName: vehicleData.vehicleName,
          color: vehicleData.color
        }
      }
    };
    console.log(userDataWithCar);
    
    await set(userRef, userDataWithCar);
    console.log('User and vehicle added successfully');
    return true;
  } catch (error) {
    console.error('Error adding user:', error);
    return false;
  }
};

export const signIn = async (user: UserData): Promise<UserData|Boolean> => {
  try {    
    const userRef = ref(db, `users/${user.phone}`);
    const snapshot = await get(userRef);
    if(!snapshot.exists()){
      console.log("dont exiteds");
      return false
    }    
    const password = snapshot.child('password').val();
    if(password!=user.password){
      return false;
    }
    const name = snapshot.child('name').val();
    user.name=name;
    
    return user;
  } catch (error) {
    console.error('Error adding user:', error);
    return false;
  }
};

export const getMyVehicleDatas = async (phone:string): Promise<Record<string, VehicleData>|null> => {
  const vehicleRef = ref(db, `users/${phone}/vehicle`);
  const snapshot = await get(vehicleRef);

  if (snapshot.exists()) {
    const carsData = snapshot.val();
    return carsData as Record<string, VehicleData>;
  } else {
    return null;
  }
}

export const historyVehicles = async (phone:string): Promise<HistoryData[]> => {
  const vehiclesRef = ref(db, "vehicles");
  const snapshot = await get(vehiclesRef);
  const histories: HistoryData[] = [];
  if (snapshot.exists()) {
    const vehiclesData = snapshot.val() as Record<string, HistoryData>;
    const myPlateDatas: Record<string, VehicleData> |null =await getMyVehicleDatas(phone)
    Object.entries(vehiclesData).forEach(([key, data]) => {
      if(data.plateNumber&&myPlateDatas){
         Object.entries(myPlateDatas).forEach(([plate, plData]) => {
          const plt = data?.plateNumber.replace("-","").replace(".","")
          if(plt==plate){
            data.vehicleName=plData.vehicleName
            data.color=plData.color
            data.key=key;
            data.timestamp
            histories.push(data)
          }
        });        
      }
    });
  }
  return histories.reverse()
}

export const getHomeData = async (phone: string): Promise<HistoryData[]> => {
  const vehiclesRef = ref(db, "vehicles");
  const snapshot = await get(vehiclesRef);
  const historyData = snapshot.exists()
    ? (snapshot.val() as Record<string, HistoryData>)
    : {};
  const myVehicleDatas: Record<string, VehicleData> | null = await getMyVehicleDatas(phone);

  const result: HistoryData[] = [];

  if (myVehicleDatas) {
    for (const [plate, vehicleInfo] of Object.entries(myVehicleDatas)) {
      let latest: HistoryData | null = null;

      for (const [key, history] of Object.entries(historyData)) {
        if (!history.plateNumber) continue;

        const cleanPlate = history.plateNumber.replace("-", "").replace(".", "");
        if (cleanPlate === plate) {
          if (!latest || history.timestamp > latest.timestamp) {
            latest = {
              ...history,
              vehicleName: vehicleInfo.vehicleName,
              color: vehicleInfo.color,
              key: key,
            };
          }
        }
      }

      // Nếu có bản ghi lịch sử mới nhất
      if (latest) {
        result.push(latest);
      } else {
        // Nếu không có lịch sử
        result.push({
          plateNumber: plate,
          vehicleName: vehicleInfo.vehicleName,
          color: vehicleInfo.color,
          status: "none",
          timestamp: "none",
          key: plate, // hoặc để trống
        } as HistoryData);
      }
    }
  }

  // Trả về danh sách đã được đảo ngược để bản mới nhất ở trên cùng
  return result.reverse();
};




export const addPlateNumber =async (phone: string, vehicleData: VehicleData): Promise<Boolean> => {  
  const myPlateDatas: Record<string, VehicleData> |null =await getMyVehicleDatas(phone)
  if(!myPlateDatas){
    return false;
  }
  
  const isDuplicate = Object.entries(myPlateDatas).some(([, plData]) => {
    return plData.plateNumber === vehicleData.plateNumber;
  });

  if (isDuplicate) {
    return false;
  }
  const key = vehicleData.plateNumber.replace('-','').replace('.','').trim()
  const vehicleRef = ref(db, `users/${phone}/vehicle/${key}`);
  await update(vehicleRef, vehicleData)

  return true;
}

