# Backend (Flask API)

Este backend viene del proyecto original. Para usarlo como API con el nuevo frontend React, asegúrate de:

1) Instalar dependencias:
```bash
python -m venv venv && source venv/bin/activate  # en Windows: venv\Scripts\activate
pip install -r requirements.txt
```

2) Habilitar CORS en `app.py` (si no lo tienes):
```python
from flask import Flask
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # permite requests desde el frontend (http://localhost:5173)
```

3) Ejecutar el servidor (por ejemplo en el puerto 5000):
```bash
python app.py
```
