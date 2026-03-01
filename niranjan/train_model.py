import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import r2_score, mean_absolute_error
import joblib

# Load dataset
df = pd.read_csv("data/final_pune_waste_ml_dataset.csv")

print("Dataset Loaded:", df.shape)

# Encode categorical columns
le_zone = LabelEncoder()
le_ward = LabelEncoder()

df["zone_encoded"] = le_zone.fit_transform(df["zone"])
df["ward_encoded"] = le_ward.fit_transform(df["ward"])

# Features
X = df[[
    "zone_encoded",
    "ward_encoded",
    "households",
    "weekend_flag",
    "festival_flag"
]]

y = df["predicted_waste_tpd"]

# Train-test split
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)

# Model
model = RandomForestRegressor(n_estimators=150, random_state=42)
model.fit(X_train, y_train)

# Evaluation
predictions = model.predict(X_test)

print("Model Performance:")
print("R2 Score:", round(r2_score(y_test, predictions), 3))
print("MAE:", round(mean_absolute_error(y_test, predictions), 3))

# Save model & encoders
joblib.dump(model, "waste_model.pkl")
joblib.dump(le_zone, "zone_encoder.pkl")
joblib.dump(le_ward, "ward_encoder.pkl")

print("Model saved successfully.")