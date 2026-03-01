import pandas as pd
import numpy as np

print("🔄 Starting Preprocessing for Pune Waste Dataset...\n")

# -------------------------------
# 1️⃣ Load Dataset
# -------------------------------
df = pd.read_csv("data/pune_waste_full_dataset.csv")

print("Original Shape:", df.shape)

# -------------------------------
# 2️⃣ Basic Cleaning
# -------------------------------

# Remove duplicate rows
df = df.drop_duplicates()

# Clean column names
df.columns = df.columns.str.strip().str.lower()

# Check missing values
print("\nMissing Values:\n", df.isnull().sum())

# Fill missing numeric values with median (if any)
numeric_cols = df.select_dtypes(include=[np.number]).columns
for col in numeric_cols:
    df[col] = df[col].fillna(df[col].median())

# Drop rows if critical fields missing
df = df.dropna(subset=["zone", "ward", "waste_tpd"])

print("\nAfter Cleaning Shape:", df.shape)

# -------------------------------
# 3️⃣ Feature Engineering
# -------------------------------

# Convert date to datetime
df["date"] = pd.to_datetime(df["date"])

# Extract useful time features
df["day_of_week"] = df["date"].dt.dayofweek
df["month"] = df["date"].dt.month

# Weekend consistency check
df["weekend_flag"] = df["day_of_week"].apply(lambda x: 1 if x >= 5 else 0)

# -------------------------------
# 4️⃣ Outlier Handling
# -------------------------------

# Remove extreme waste values using IQR method
Q1 = df["waste_tpd"].quantile(0.25)
Q3 = df["waste_tpd"].quantile(0.75)
IQR = Q3 - Q1

lower_bound = Q1 - 1.5 * IQR
upper_bound = Q3 + 1.5 * IQR

df = df[(df["waste_tpd"] >= lower_bound) & (df["waste_tpd"] <= upper_bound)]

print("\nAfter Outlier Removal Shape:", df.shape)

# -------------------------------
# 5️⃣ Final Dataset Save
# -------------------------------

df.to_csv("data/processed_pune_waste_dataset.csv", index=False)

print("\n✅ Preprocessing Completed Successfully.")
print("Processed Dataset Shape:", df.shape)