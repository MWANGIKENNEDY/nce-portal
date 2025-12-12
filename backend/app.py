from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI()

# CORS configuration
origins = [
    "http://localhost:3000",
    "http://localhost:3001", 
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dummy Data
alarms_data = [
    {
        "neName": "ATN_001",
        "alarmName": "POWER_FAIL",
        "severity": "critical",
        "firstOccurTime": "2025-01-10 14:03:20",
        "description": "AC power failure"
    },
    {
        "neName": "ATN_002",
        "alarmName": "LINK_DOWN",
        "severity": "major",
        "firstOccurTime": "2025-01-11 08:30:11",
        "description": "GE interface down"
    },
    {
        "neName": "PTN_003",
        "alarmName": "ETH_LOS",
        "severity": "minor",
        "firstOccurTime": "2025-01-11 09:15:00",
        "description": "Ethernet Loss of Signal"
    },
    {
        "neName": "ATN_001",
        "alarmName": "DC_FAIL",
        "severity": "critical",
        "firstOccurTime": "2025-01-12 01:22:15",
        "description": "DC power failure"
    }
]

# Models
class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    token: str
    message: str

class Alarm(BaseModel):
    neName: str
    alarmName: str
    severity: str
    firstOccurTime: str
    description: str

# Helper for power alarms
def is_power_alarm(alarm: dict) -> bool:
    keywords = ["POWER", "PWR", "AC_FAIL", "DC_FAIL", "POWER_OFF", "MAINPWR"]
    return any(k in alarm["alarmName"] for k in keywords)

# Endpoints

@app.get("/alarms", response_model=List[Alarm])
def get_alarms():
    return alarms_data

@app.get("/power-alarms", response_model=List[Alarm])
def get_power_alarms():
    filtered = [a for a in alarms_data if is_power_alarm(a)]
    return filtered

@app.get("/report")
def get_report():
    report_lines = ["ATN/PTN POWER ALARM REPORT", ""]
    power_alarms = [a for a in alarms_data if is_power_alarm(a)]
    
    for alarm in power_alarms:
        report_lines.append(f"NE Name: {alarm['neName']}")
        report_lines.append(f"Alarm: {alarm['alarmName']}")
        report_lines.append(f"Severity: {alarm['severity']}")
        report_lines.append(f"First Occurred: {alarm['firstOccurTime']}")
        report_lines.append(f"Description: {alarm['description']}")
        report_lines.append("-------------------------------------------")
    
    return "\n".join(report_lines)

@app.post("/login", response_model=LoginResponse)
def login(creds: LoginRequest):
    if creds.username == "demo" and creds.password == "demo123":
        return {"token": "demo-token", "message": "Login successful"}
    raise HTTPException(status_code=401, detail="Invalid credentials")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8001)
