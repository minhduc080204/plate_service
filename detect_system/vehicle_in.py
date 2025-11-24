import cv2
import easyocr
import time
import re
import os
from ultralytics import YOLO
import numpy as np
from image_config import binarize_image, preprocess_image
from paddleocr import PaddleOCR
from PIL import Image, ImageDraw, ImageFont
import firebase_admin
from firebase_admin import credentials
from firebase_admin import db
from datetime import datetime
from typing import Optional, Dict

# Khởi tạo easyocr
reader = easyocr.Reader(['en'], gpu=True)
cred = credentials.Certificate("./credential.json")
firebase_admin.initialize_app(cred, {
    'databaseURL': 'https://plate-detection-55a9e-default-rtdb.asia-southeast1.firebasedatabase.app/'
})

def push_vehicle_data(plateNumber, status="in"):
    ref = db.reference('vehicles')
    data = {
        "plateNumber": plateNumber,
        "timestamp": datetime.now().strftime('%Y-%m-%d %H:%M:%S'),
        "status": status
    }
    ref.push(data)
    print("✅ Đã ghi dữ liệu vào Firebase:", data)

def check_vehicle_exists(plateNumber: str) -> Optional[Dict[str, str]]:
    pln=plateNumber.replace('-','').replace('.','')
    users_ref = db.reference('users')
    users_data = users_ref.get()

    if users_data is None:
        return None

    for user_id, user_info in users_data.items():
        vehicle = user_info.get('vehicle', {})
        print(vehicle)
        if pln in vehicle:
            car_data = vehicle[pln]
            return {
                'name': user_info.get('name', ''),
                'phone': user_info.get('phone', ''),
                'carName': car_data.get('vehicleName', ''),
                'color': car_data.get('color', '')
            }

    return None

ocr = PaddleOCR(use_angle_cls=True, lang="en", use_gpu=False)  # Khởi tạo OCR
def predict_plate(plate_img):
    gray = preprocess_image(plate_img)
    binary = binarize_image(gray)
    results = ocr.ocr(binary, cls=True)  # Chạy OCR
    text = ''
    for res in results:
        if res is None:
            continue  
        for line in res:
            text+=line[1][0].strip()
    print("OK2", text, len(text))
    if 9<=len(text)<=10:
        if re.match(r'^[0-9]{2}[A-Z]-?[0-9]{3}\.[0-9]{2}$', text):
            print("Passsss")
            return text    

    return None

# Hàm detect và crop biển số từ frame
def detect_plate(frame):
    results = model(frame, conf=0.15, iou=0.3)

    for r in results:
        for box in r.boxes:
            x1, y1, x2, y2 = map(int, box.xyxy[0])
            plate_img = frame[y1:y2, x1:x2]

            if plate_img.size == 0:
                return None, None

            return plate_img, (x1, y1, x2, y2)

    return None, None

def save_result(plate_text, plate_img):
    timestamp = time.strftime("%Y%m%d_%H%M%S")
    image_path = f"output/plate_{timestamp}.jpg"
    os.makedirs('output', exist_ok=True)
    cv2.imwrite(image_path, plate_img)
    time_in = time.strftime("%Y-%m-%d %H:%M:%S")
    push_vehicle_data(plate_text, 'in')
    # if check_vehicle_exists(plate_text):
        
    # else:
    #     car_status

    print(f"✅ Xe vào: {plate_text} lúc {time_in}")

def counter(num):
    for i in range(num):
        time.sleep(1)


# Load model
model = YOLO('models/best.pt')  # Thay bằng model của bạn

# Mở camera
cap = cv2.VideoCapture(0)

print("📸 Camera đang chạy...")

last_detect_time = 0
detect_interval = 1  # giây, mỗi 3 giây mới kiểm tra 1 lần
plate_results = []
voting_duration = 3
voting_start_time = 0


plate_display = ""
plate_notificate = ""
allow_in_display = False
car_status = 0
last_saved_plate = ""

name = ""
phone =""
carName = ""
color = ""


while True:
    ret, frame = cap.read()
    if not ret:
        print("Không thể đọc camera!")
        break

    current_time = time.time()
    if current_time - last_detect_time > detect_interval:
        plate_img, bbox = detect_plate(frame)
        if plate_img is not None:
            plate_text = predict_plate(plate_img)
            if len(plate_results)==0 :
                voting_start_time=current_time
                car_status = 1
            if plate_text:

                plate_results.append(plate_text)
                if current_time - voting_start_time>voting_duration:
                    real_plate_text = max(set(plate_results), key=plate_results.count)
                    if plate_display != real_plate_text:
                        check_vehicle_exists_data= check_vehicle_exists(real_plate_text)
                        if check_vehicle_exists_data:
                            save_result(real_plate_text, plate_img)
                            name=check_vehicle_exists_data.get('name')
                            carName=check_vehicle_exists_data.get('carName')
                            color=check_vehicle_exists_data.get('color')
                            phone=check_vehicle_exists_data.get('phone')
                            car_status =2                    
                        else:
                            car_status =10                    
                        plate_display = real_plate_text

        else:
            if car_status!=0 and car_status!=1:
                voting_start_time=0
                plate_results=[]
            plate_display = "Không nhận diện được"
            car_status=0
            allow_in_display = False            
        last_detect_time = current_time





    camera_frame = cv2.resize(frame, (int(frame.shape[1] / 2), frame.shape[0]))

    # Tạo khung trắng cho phần kết quả
    result_frame = 255 * np.ones_like(frame)

    # Chuyển result_frame sang định dạng PIL
    result_pil = Image.fromarray(result_frame)
    draw = ImageDraw.Draw(result_pil)

    # Load font hỗ trợ tiếng Việt
    font_path = "fonts/ARIALBD.TTF"  # Đường dẫn đến file font .ttf
    font1 = ImageFont.truetype(font_path, 32)
    font2 = ImageFont.truetype(font_path, 42)

    # Vẽ dòng chữ biển số
    text_line1 = f"Biển số: {plate_display}" if plate_display else "Đang quét..."
    draw.text((30, 50), text_line1, font=font1, fill=(0, 0, 0))

    colorText = None
    if car_status == 0 :
        colorText = (0, 0, 255)
        plate_notificate = "Xe tiếp theo"
    elif car_status == 1:
        colorText = (0, 255, 255)
        plate_notificate = "Hãy đứng yên"
    elif car_status == 10:
        colorText = (0, 0, 255)
        plate_notificate = "Xe chưa được đăng ký"
    else:
        colorText = (0, 255, 0)
        plate_notificate = "Được phép vào cổng"
        text_line2 = f"Chủ xe: {name}  |   Sđt: {phone}" if plate_display else ""
        draw.text((30, 120), text_line2, font=font1, fill=(0, 0, 0))
        text_line3 = f"Tên xe: {carName}  |   Màu sắc: {color}" if plate_display else ""
        draw.text((30, 160), text_line3, font=font1, fill=(0, 0, 0))

    draw.text((30, 210), plate_notificate, font=font2, fill=colorText)

    # Chuyển ngược lại OpenCV để ghép và hiển thị
    result_frame = np.array(result_pil)
    combined_frame = cv2.hconcat([camera_frame, result_frame])
    cv2.imshow("Giu Xe - Vao", combined_frame)
    key = cv2.waitKey(1)
    if key == 27:  # ESC
        break    

cap.release()
cv2.destroyAllWindows()
# conn.close()
