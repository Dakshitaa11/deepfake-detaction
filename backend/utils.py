from PIL import Image, ImageChops, ImageEnhance
import numpy as np

def run_ela_analysis(image_path):
    original = Image.open(image_path).convert('RGB')
    temp_path = 'temp_resave.jpg'
    original.save(temp_path, 'JPEG', quality=90)
    resaved = Image.open(temp_path)
    
    ela_image = ImageChops.difference(original, resaved)
    extrema = ela_image.getextrema()
    max_diff = max([ex[1] for ex in extrema])
    if max_diff == 0: max_diff = 1
    scale = 255.0 / max_diff
    ela_image = ImageEnhance.Brightness(ela_image).enhance(scale)
    
    return float(np.mean(np.array(ela_image)))