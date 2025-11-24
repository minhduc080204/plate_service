import cv2

def preprocess_image(image_path):
    # img = cv2.imread(image_path)

    # Chuyển sang ảnh xám
    gray = cv2.cvtColor(image_path, cv2.COLOR_BGR2GRAY)

    return gray

def binarize_image(gray):
    _, binary = cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)
    return binary
