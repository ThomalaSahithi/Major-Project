import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib

# Load dataset
df = pd.read_csv("Training.csv")

# Separate disease column
y = df["Disease"]

# Drop disease column
symptoms = df.drop("Disease", axis=1)

# Convert symptom text to one-hot encoding
X = pd.get_dummies(symptoms)

# Train model
model = RandomForestClassifier(n_estimators=100)
model.fit(X, y)

# Save model
joblib.dump(model, "disease_model.pkl")

# Save feature columns (needed later for prediction)
joblib.dump(X.columns.tolist(), "symptom_columns.pkl")

print("Model trained successfully!")