import joblib
import pandas as pd
from optimizer import (
    calculate_trucks_required,
    calculate_efficiency,
    shortest_route
)

# Load model & encoders
model = joblib.load("waste_model.pkl")
le_zone = joblib.load("zone_encoder.pkl")
le_ward = joblib.load("ward_encoder.pkl")

zone = "Nagar Road-Wadgaon Sheri"
ward = "Viman Nagar"

households = 109555
weekend_flag = 1
festival_flag = 0

input_data = pd.DataFrame([{
    "zone_encoded": le_zone.transform([zone])[0],
    "ward_encoded": le_ward.transform([ward])[0],
    "households": households,
    "weekend_flag": weekend_flag,
    "festival_flag": festival_flag
}])

predicted_waste = model.predict(input_data)[0]

trucks_needed = calculate_trucks_required(predicted_waste)
optimized_allocation = trucks_needed * 5

efficiency = calculate_efficiency(predicted_waste, optimized_allocation)

# Example route optimization
destination = "Wadgaon-Sheri-Kalyani nagar"
route, distance = shortest_route(ward, destination)

result = {
    "zone": zone,
    "ward": ward,
    "predicted_waste_tpd": round(float(predicted_waste), 2),
    "trucks_needed": trucks_needed,
    "optimized_allocation_tpd": optimized_allocation,
    "efficiency_improvement_percent": efficiency,
    "optimized_route": route,
    "route_distance_km": distance
}

print("\nSMART WASTE ALLOCATION + ROUTE OPTIMIZATION")
print(result)
print("Raw Prediction:", predicted_waste)