"""
HealthAware+ ML API - Train model on YOUR machine then serve it.
Run: python train_and_run.py
"""
import os, sys

BASE = os.path.dirname(os.path.abspath(__file__))

# ─── Step 1: Retrain model locally ───────────────────────────────────────────
print("=" * 50)
print("Step 1: Training ML model on your machine...")
print("=" * 50)

import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import cross_val_score
import joblib

train = pd.read_csv(os.path.join(BASE, 'Training.csv'))
train['Disease'] = train['Disease'].str.strip()
symptom_cols = [c for c in train.columns if c.startswith('Symptom_')]

# Collect all unique symptoms
all_symptoms = set()
for col in symptom_cols:
    vals = train[col].dropna().str.strip()
    all_symptoms.update(v for v in vals if v)
all_symptoms = sorted(all_symptoms)

# Build binary feature matrix
def build_features(df, syms, cols):
    idx = {s: i for i, s in enumerate(syms)}
    X = np.zeros((len(df), len(syms)), dtype=np.int8)
    for r, (_, row) in enumerate(df.iterrows()):
        for col in cols:
            v = str(row[col]).strip() if pd.notna(row[col]) else ''
            if v in idx:
                X[r, idx[v]] = 1
    return X

X_train = build_features(train, all_symptoms, symptom_cols)
y_train = train['Disease'].values

# Load test set
test = pd.read_csv(os.path.join(BASE, 'Testing.csv'))
test.columns = [c.strip() for c in test.columns]
y_test = test['prognosis'].str.strip().values
test_sym_cols = [c for c in test.columns if c != 'prognosis']
sym_idx = {s: i for i, s in enumerate(all_symptoms)}
X_test = np.zeros((len(test), len(all_symptoms)), dtype=np.int8)
for col in test_sym_cols:
    if col.strip() in sym_idx:
        X_test[:, sym_idx[col.strip()]] = test[col].values

# Train
print(f"  Training on {len(X_train)} samples, {len(all_symptoms)} symptoms, {train['Disease'].nunique()} diseases...")
rf = RandomForestClassifier(n_estimators=500, random_state=42, n_jobs=-1)
rf.fit(X_train, y_train)

train_acc = rf.score(X_train, y_train)
test_acc  = rf.score(X_test, y_test)
print(f"  Train accuracy : {train_acc*100:.1f}%")
print(f"  Test accuracy  : {test_acc*100:.1f}%")

# Save
joblib.dump(rf, os.path.join(BASE, 'disease_model.pkl'))
joblib.dump(all_symptoms, os.path.join(BASE, 'symptom_columns.pkl'))
print(f"  Model saved to disease_model.pkl")
print()

# ─── Step 2: Start Flask API ──────────────────────────────────────────────────
print("=" * 50)
print("Step 2: Starting ML API on http://127.0.0.1:5000")
print("=" * 50)

from flask import Flask, request, jsonify, make_response

app = Flask(__name__)

# Reload freshly trained model
model        = joblib.load(os.path.join(BASE, 'disease_model.pkl'))
symptom_list = joblib.load(os.path.join(BASE, 'symptom_columns.pkl'))
desc_df      = pd.read_csv(os.path.join(BASE, 'symptom_Description.csv'))
prec_df      = pd.read_csv(os.path.join(BASE, 'symptom_precaution.csv'))
desc_df['Disease'] = desc_df['Disease'].str.strip()
prec_df['Disease'] = prec_df['Disease'].str.strip()
sym_idx_api  = {s.strip(): i for i, s in enumerate(symptom_list)}

@app.after_request
def cors(r):
    r.headers['Access-Control-Allow-Origin']  = '*'
    r.headers['Access-Control-Allow-Methods'] = 'GET,POST,OPTIONS'
    r.headers['Access-Control-Allow-Headers'] = 'Content-Type'
    return r

@app.route('/')
def home():
    return jsonify({'status': 'running', 'accuracy': f'{test_acc*100:.1f}%',
                    'symptoms': len(symptom_list), 'diseases': len(model.classes_)})

@app.route('/symptoms')
def symptoms():
    return jsonify({'symptoms': symptom_list})

@app.route('/predict', methods=['POST', 'OPTIONS'])
def predict():
    if request.method == 'OPTIONS':
        return make_response('', 204)
    data = request.get_json(force=True)
    raw  = data.get('symptoms', [])
    if not raw:
        return jsonify({'error': 'No symptoms provided'}), 400

    # Normalize input
    norm = [s.lower().strip().replace(' ', '_') for s in raw]

    vec = np.zeros(len(symptom_list), dtype=np.int8)
    matched = []
    for s in norm:
        if s in sym_idx_api:
            vec[sym_idx_api[s]] = 1
            matched.append(s)

    if not vec.any():
        return jsonify({'error': 'No recognized symptoms',
                        'provided': norm,
                        'hint': 'Call /symptoms to see all valid symptom names'}), 400

    pred  = model.predict([vec])[0]
    probs = model.predict_proba([vec])[0]
    conf  = float(np.max(probs))
    top3  = [{'disease': model.classes_[i], 'confidence': round(float(probs[i])*100, 1)}
             for i in np.argsort(probs)[::-1][:3]]

    drow = desc_df[desc_df['Disease'] == pred]
    desc = drow['Description'].values[0] if len(drow) else ''

    prow  = prec_df[prec_df['Disease'] == pred]
    precs = ([str(p).strip() for p in prow.iloc[0, 1:].values
              if pd.notna(p) and str(p).strip() not in ('', 'nan')]
             if len(prow) else [])

    return jsonify({
        'disease':          pred,
        'confidence':       round(conf * 100, 1),
        'description':      desc,
        'precautions':      precs,
        'top3':             top3,
        'matched_symptoms': matched
    })

if __name__ == '__main__':
    print(f"\n  Ready! {len(symptom_list)} symptoms, {len(model.classes_)} diseases")
    print(f"  Test accuracy: {test_acc*100:.1f}%")
    print(f"  Open http://localhost:3000 after starting node server.js\n")
    app.run(host='127.0.0.1', port=5000, debug=False)
