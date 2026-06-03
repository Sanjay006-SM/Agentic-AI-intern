import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
  timeout: 20000,
});

export async function predictImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  const response = await api.post("/predict", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}
