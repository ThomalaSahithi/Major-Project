# Starting the ML API

## Requirements
```
pip install flask scikit-learn pandas numpy joblib
```

## Start the API
```
cd ml-model
python predict_api.py
```

The API runs on http://127.0.0.1:5000

## Test it
```
curl -X POST http://127.0.0.1:5000/predict \
  -H "Content-Type: application/json" \
  -d '{"symptoms": ["high_fever", "headache", "joint_pain", "skin_rash"]}'
```

## Then start the Node.js server
```
cd backend
npm install
node server.js
```

Visit http://localhost:3000
