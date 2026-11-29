"""Main entry point for Vedic Astrology Engine."""
import swisseph as swe

# Set up Swiss Ephemeris
swe.set_ephe_path("/usr/share/ephe")
swe.set_sideral_mode(swe.SIDM_LAHIRI)

from app.routes.kundli import app

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8000)