export const APPLICATION_MAP: Record<string, Record<string, string[]>> = {
  "Smart Buildings": {
    "BAS": ["acuvim3", "acuviml", "acurev2100"],
    "EMS": ["acuviml", "acurev2100"],
    "Sub Metering (Resi)": ["acurev2100", "acurev1310"],
    "Sub Metering (C+I)": ["acurev4100", "acuviml", "acurev2100"],
    "Code Compliance": ["acurev4100"]
  },
  "Data Centers": {
    "Power Distribution": ["acuvim3", "acuvim2", "acurev4100"],
    "Critical Power Systems": ["acuvim3", "acuvim2", "acudc262"],
    "Efficiency + Performance": ["acuvim2", "acurev4100"]
  },
  "Energy Transition": {
    "BESS": ["acuvim3", "acuvim2"],
    "EVSE": ["acuviml", "acurev2100", "acudc261", "acudc262", "acudc300"],
    "Solar + Renewables": ["acuvim3", "acuviml", "acudc262"]
  },
  "Power Quality": {
    "Diagnostic (PQ Reporting + RCA)": ["acuvim3"],
    "Compliance (Grid codes + standards)": ["acuvim3"]
  },
  "Industrials": {
    "Switchgear and Panel Shops": ["acuvim2", "acuviml"],
    "Industrial Automation": ["acuvim2"],
    "Heavy Industrials": ["acuvim2", "acurev4100"],
    "Transformers + Protection": ["acuvim3"]
  }
};