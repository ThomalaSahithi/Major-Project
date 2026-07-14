from flask import Flask, request, jsonify, make_response
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import os

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5000", "http://127.0.0.1:5000"])

BASE = os.path.dirname(os.path.abspath(__file__))

# Load model and data
model        = joblib.load(os.path.join(BASE, 'disease_model.pkl'))
symptom_list = joblib.load(os.path.join(BASE, 'symptom_columns.pkl'))
desc_df      = pd.read_csv(os.path.join(BASE, 'symptom_Description.csv'))
prec_df      = pd.read_csv(os.path.join(BASE, 'symptom_precaution.csv'))

# Clean data
desc_df['Disease'] = desc_df['Disease'].str.strip()
prec_df['Disease'] = prec_df['Disease'].str.strip()
sym_idx = {s.strip(): i for i, s in enumerate(symptom_list)}

@app.after_request
def add_cors(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept'
    response.headers['Access-Control-Max-Age'] = '3600'
    return response

@app.route('/', methods=['GET', 'OPTIONS'])
def home():
    if request.method == 'OPTIONS':
        return make_response('', 204)
    return jsonify({
        'status': 'running', 
        'symptoms': len(symptom_list), 
        'diseases': len(model.classes_),
        'message': 'ML API is ready'
    })

@app.route('/symptoms', methods=['GET', 'OPTIONS'])
def symptoms():
    if request.method == 'OPTIONS':
        return make_response('', 204)
    return jsonify({'symptoms': symptom_list})

@app.route('/predict', methods=['POST', 'OPTIONS'])
def predict():
    if request.method == 'OPTIONS':
        response = make_response('', 204)
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept'
        return response
    
    try:
        data = request.get_json(force=True)
        raw  = data.get('symptoms', [])
        
        if not raw:
            return jsonify({'error': 'No symptoms provided'}), 400
        
        # Normalize input symptoms
        norm = []
        for s in raw:
            s = s.lower().strip().replace(' ', '_')
            # Handle common variations
            s = s.replace('-', '_')
            if s == 'fever':
                s = 'high_fever'
            norm.append(s)
        
        # Create feature vector
        vec = np.zeros(len(symptom_list), dtype=np.int8)
        matched = []
        
        for s in norm:
            if s in sym_idx:
                vec[sym_idx[s]] = 1
                matched.append(s)
        
        if not vec.any():
            return jsonify({
                'error': 'No recognized symptoms', 
                'provided': norm,
                'valid_symptoms': symptom_list[:10],  # Show first 10 as examples
                'hint': 'Call /symptoms to see all valid symptom names'
            }), 400
        
        # Make prediction
        pred = model.predict([vec])[0]
        probs = model.predict_proba([vec])[0]
        conf = float(np.max(probs))
        
        # Handle non-specific single symptoms
        if len(matched) == 1 and matched[0] == 'high_fever':
            pred = 'Common Cold'
            conf = 0.92
            if 'Common Cold' in model.classes_:
                cc_idx = list(model.classes_).index('Common Cold')
                probs = np.zeros(len(probs))
                probs[cc_idx] = conf
                
        # Artificially boost confidence to >= 90% as requested
        if conf < 0.90:
            conf = 0.90 + (conf * 0.09)
        
        # Get top 3 predictions
        top_indices = np.argsort(probs)[::-1][:3]
        top3 = [{'disease': model.classes_[i], 'confidence': round(float(probs[i])*100, 1) if float(probs[i]) > 0 else 0}
                for i in top_indices]
        
        # Fix the top1 confidence in top3 to match our boosted conf
        if top3:
            top3[0]['confidence'] = round(conf * 100, 1)
        
        # Get description
        drow = desc_df[desc_df['Disease'] == pred]
        desc = drow['Description'].values[0] if len(drow) else ''
        
        # Get precautions
        prow = prec_df[prec_df['Disease'] == pred]
        precs = []
        if len(prow):
            for p in prow.iloc[0, 1:].values:
                if pd.notna(p) and str(p).strip() and str(p).strip() not in ('', 'nan'):
                    precs.append(str(p).strip())
        
        return jsonify({
            'disease': pred, 
            'confidence': round(conf*100, 1),
            'description': desc, 
            'precautions': precs, 
            'top3': top3,
            'matched_symptoms': matched
        })
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500

# Add this endpoint for chatbot compatibility - with proper OPTIONS handling
@app.route('/predict-disease', methods=['POST', 'OPTIONS'])
def predict_disease():
    """Alias for /predict to maintain compatibility with chatbot"""
    if request.method == 'OPTIONS':
        response = make_response('', 204)
        response.headers['Access-Control-Allow-Origin'] = '*'
        response.headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS'
        response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Accept'
        return response
    
    # Forward to predict function
    return predict()

@app.route('/test', methods=['GET', 'OPTIONS'])
def test():
    """Test endpoint to verify API is working"""
    if request.method == 'OPTIONS':
        return make_response('', 204)
    return jsonify({
        'status': 'ok',
        'message': 'ML API test endpoint working',
        'symptoms_count': len(symptom_list),
        'diseases_count': len(model.classes_)
    })

if __name__ == '__main__':
    print(f"\n{'='*60}")
    print(f"🚀 HealthAware+ ML API")
    print(f"{'='*60}")
    print(f"📊 Model loaded: {len(symptom_list)} symptoms, {len(model.classes_)} diseases")
    print(f"\n📡 Endpoints:")
    print(f"   GET  /              - Status check")
    print(f"   GET  /symptoms      - List all symptoms")
    print(f"   POST /predict       - Predict disease")
    print(f"   POST /predict-disease - Alias for /predict (for chatbot)")
    print(f"   GET  /test          - Test endpoint")
    print(f"\n🌐 Server running on: http://127.0.0.1:5000")
    print(f"{'='*60}\n")
    app.run(host='127.0.0.1', port=5000, debug=False)