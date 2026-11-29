# Miscellaneous Notes

## Vedic Astrology Engine Status

- Python FastAPI server running at `http://127.0.0.1:8000`
- All SPEC.md calculations verified
- 22/22 pytest tests passing
- Server implementation complete for initial feature set

## Pending Items (from SPEC.md)

The following SPEC.md items remain for future implementation:

1. ** `/api/v1/panchang`**: Additional fields (karana, yoga) partially covered
2. ** `/api/v1/kundli/varga`**: Divisional charts (D2-D60) not yet implemented
3. ** `/api/v1/dasha/vimshottari`**: Full dasha with antardasha/pratyantardasha
4. ** `/api/v1/doshas`**: Manglik analysis, Kaal Sarp, Sade Sati, Pitra Dosha
5. ** `/api/v1/match`**: Ashtakoota compatibility, nakshatra matching
6. ** `/api/v1/strengths/shadbala`**: 6 strength calculations
7. ** `/api/v1/strengths/bhavabala`**: House strength calculations
8. ** `/api/v1/yogas`**: Yoga detection engine
9. ** `/api/v1/transits`**: Real-time transit calculations

These require proper Swiss Ephemeris integration for accurate astronomical calculations.

## Project Structure

```
G:\Claude Project\Astrology\
├── vedic-engine/          # Python backend
│   ├── server.py          # FastAPI with 4 endpoints
│   ├── test_benchmark.py  # 22 passing pytest tests
│   ├── calculator.py      # Core calculation engine
│   └── requirements.txt
├── SPEC.md                # Detailed specification
└── web/                   # Next.js frontend (pending)
```

## Next Steps

1. Integrate PySwisseph for accurate astronomical calculations
2. Implement divisional varga charts (D2-D60)
3. Add dasha sub-periods (antardasha, pratyantardasha)
4. Add dosha and compatibility endpoints
5. Develop Next.js frontend per SPEC.md UX flow