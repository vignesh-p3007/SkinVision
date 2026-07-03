from flask import Flask, request, jsonify
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Path to your ensembled model
MODEL_PATH = os.path.join('model', 'hybrid_model.keras')

# Load model once
model = load_model(MODEL_PATH)

# Class names (update if needed)
CLASS_NAMES = [
    'Basal Cell Carcinoma',
    'Benign',
    'Healthy',
    'Invalid',
    'Melanoma',
    'Squamous Cell Carcinoma'
]

@app.route('/')
def home():
    return "✅ Skin Cancer Detection Backend Running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        if 'file' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400

        file = request.files['file']
        filepath = os.path.join('uploads', file.filename)
        os.makedirs('uploads', exist_ok=True)
        file.save(filepath)

        # Preprocess image
        img = image.load_img(filepath, target_size=(224, 224))
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0) / 255.0

        print("\n[INFO] Image loaded. Shape:", img_array.shape)  # 👈 add debug print

        preds = model.predict(img_array)
        print("[INFO] Raw predictions:", preds)  # 👈 debug print

        pred_class = CLASS_NAMES[np.argmax(preds)]
        confidence = round(np.max(preds) * 100, 2)

        os.remove(filepath)

        return jsonify({
            'prediction': str(pred_class),
            'confidence': float(confidence)
        })
    
    except Exception as e:
        import traceback
        print("\n[ERROR] Exception occurred:")
        traceback.print_exc()  # 👈 print full traceback
        return jsonify({'error': str(e)}), 500


if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
