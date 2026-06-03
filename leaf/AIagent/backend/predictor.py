import json
import os
from io import BytesIO
from typing import Dict

import numpy as np
from PIL import Image
from tensorflow.keras.applications.vgg19 import preprocess_input
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import img_to_array

from labels import LABELS

BASE_DIR = os.path.dirname(__file__)
MODEL_FILENAME = "best_model.h5"
ALTERNATE_MODEL_FILENAME = "best_model .h5"
INFO_FILENAME = "disease_info.json"
IMAGE_SIZE = (256, 256)


def _normalize_text(value: str) -> str:
    return (
        value.replace("_", " ")
        .replace("( ", "(")
        .replace(" )", ")")
        .strip()
    )


def _split_label(label: str) -> Dict[str, str]:
    plant, disease = label.split("___", 1)
    return {
        "plant": _normalize_text(plant),
        "disease": _normalize_text(disease),
    }


class Predictor:
    def __init__(self):
        self.model = self._load_model()
        self.disease_info = self._load_disease_info()
        self.labels = LABELS

    def _load_model(self):
        model_path = os.path.join(BASE_DIR, MODEL_FILENAME)
        if not os.path.exists(model_path):
            alternate_path = os.path.join(BASE_DIR, ALTERNATE_MODEL_FILENAME)
            if os.path.exists(alternate_path):
                model_path = alternate_path

        if not os.path.exists(model_path):
            raise FileNotFoundError(
                f"Model file not found. Expected '{MODEL_FILENAME}' in the backend folder."
            )

        return load_model(model_path)

    def _load_disease_info(self):
        info_path = os.path.join(BASE_DIR, INFO_FILENAME)
        if not os.path.exists(info_path):
            raise FileNotFoundError(f"Disease info file not found: {INFO_FILENAME}")

        with open(info_path, "r", encoding="utf-8") as handle:
            return json.load(handle)

    def _prepare_image(self, image: Image.Image) -> np.ndarray:
        image = image.convert("RGB")
        image = image.resize(IMAGE_SIZE)
        image_array = img_to_array(image)
        image_array = np.expand_dims(image_array, axis=0)
        return preprocess_input(image_array)

    def predict(self, file_stream) -> Dict:
        try:
            image = Image.open(BytesIO(file_stream.read()))
        except Exception as exc:
            raise ValueError("Unable to open image. Upload a valid image file.") from exc

        processed_image = self._prepare_image(image)
        prediction = self.model.predict(processed_image)

        if prediction.ndim == 1:
            prediction = np.expand_dims(prediction, axis=0)

        class_index = int(np.argmax(prediction, axis=1)[0])
        confidence_score = float(np.max(prediction, axis=1)[0] * 100)
        label = self.labels.get(class_index, "Unknown___Unknown")
        label_parts = _split_label(label)
        disease_detail = self.disease_info.get(label, {})

        return {
            "plant": label_parts["plant"],
            "disease": label_parts["disease"],
            "confidence": round(confidence_score, 2),
            "description": disease_detail.get(
                "description", "No description available."
            ),
            "symptoms": disease_detail.get("symptoms", []),
            "prevention": disease_detail.get("prevention", []),
            "treatment": disease_detail.get("treatment", []),
        }
