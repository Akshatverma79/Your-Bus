from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import random

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Or specify your frontend domain
    allow_methods=["*"],
    allow_headers=["*"],
)

# Sample base coordinates for 3 buses
bus_data = {
    "BUS202": {"lat": 28.6139, "lng": 77.2090},
    "BUS101": {"lat": 28.7041, "lng": 77.1025},
    "BUS303": {"lat": 28.5355, "lng": 77.3910},
}


@app.get("/api/bus-location/{bus_number}")
def get_bus_location(bus_number: str):
    if bus_number.upper() not in bus_data:
        return {"error": "Bus not found"}

    # Slight random offset
    lat = bus_data[bus_number.upper()]["lat"] + random.uniform(-0.0005, 0.0005)
    lng = bus_data[bus_number.upper()]["lng"] + random.uniform(-0.0005, 0.0005)
    return {"bus": bus_number.upper(), "lat": lat, "lng": lng}
