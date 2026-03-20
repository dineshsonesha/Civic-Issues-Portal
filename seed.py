"""
Civic Issue Portal - Seed Data Script
Run this AFTER the backend is running to populate sample data.

Usage: python seed.py
"""
import requests
import json
import random
from datetime import datetime, timedelta

BASE = "http://localhost:5000/api"

# ── Admin login ───────────────────────────────────────────────────────────────
ADMIN_EMAIL    = "admin@civic.gov"
ADMIN_PASSWORD = "Admin@123"

# ── Sample citizen users ──────────────────────────────────────────────────────
CITIZENS = [
    {"name": "Priya Sharma",  "email": "priya.sharma@demo.com",  "password": "Demo@1234"},
    {"name": "Rahul Menon",   "email": "rahul.menon@demo.com",   "password": "Demo@1234"},
    {"name": "Anita Joshi",   "email": "anita.joshi@demo.com",   "password": "Demo@1234"},
    {"name": "Suresh Kumar",  "email": "suresh.kumar@demo.com",  "password": "Demo@1234"},
    {"name": "Meena Patel",   "email": "meena.patel@demo.com",   "password": "Demo@1234"},
]

# ── Sample issues ─────────────────────────────────────────────────────────────
# Locations spread across major Indian cities
SAMPLE_ISSUES = [
    # Delhi
    { "title": "Giant pothole on Janpath causing accidents", "description": "A massive pothole has appeared near the intersection of Janpath and Kasturba Gandhi Marg. Multiple two-wheelers have already fallen. Urgent repair needed.", "category": "pothole", "severity": "critical", "latitude": 28.6139, "longitude": 77.2090, "frequency": "daily", "status": "pending" },
    { "title": "Overflowing garbage bin near Connaught Place", "description": "The garbage collection bin at CP inner circle has been overflowing for 5 days. Foul smell is affecting shopkeepers and passersby.", "category": "garbage", "severity": "high", "latitude": 28.6327, "longitude": 77.2202, "frequency": "daily", "status": "in_progress" },
    { "title": "Broken streetlight on Rajpath", "description": "3 consecutive streetlights are broken on Rajpath near the India Gate lawns. This creates safety issues for evening walkers.", "category": "streetlight", "severity": "medium", "latitude": 28.6129, "longitude": 77.2295, "frequency": "every_night", "status": "resolved" },
    { "title": "Water leakage from main pipe in Lodi Colony", "description": "A major water pipe has been leaking near 14 Lodi Colony for 2 weeks. The road is now waterlogged and damaging the surface.", "category": "water_leakage", "severity": "high", "latitude": 28.5930, "longitude": 77.2257, "frequency": "constant", "status": "in_progress" },
    # Mumbai
    { "title": "Road completely damaged near Bandra station", "description": "The service road parallel to Bandra railway station western side is completely broken with large craters. Very dangerous for bikes.", "category": "road_damage", "severity": "critical", "latitude": 19.0596, "longitude": 72.8380, "frequency": "daily", "status": "pending" },
    { "title": "Clogged drainage causing flooding on Link Road", "description": "The drainage channels on SV Road near Goregaon are completely clogged. Even light rain causes 2-3 feet of water logging.", "category": "drainage", "severity": "high", "latitude": 19.1593, "longitude": 72.8488, "frequency": "after_rain", "status": "pending" },
    { "title": "Garbage dumping near Marine Drive", "description": "Illegal garbage dumping is happening openly near the Marine Drive parking lot. The waste is reaching into the sea.", "category": "garbage", "severity": "high", "latitude": 18.9435, "longitude": 72.8237, "frequency": "daily", "status": "resolved" },
    # Bangalore
    { "title": "Pothole on Koramangala 5th block main road", "description": "There are 7-8 potholes in a 100-meter stretch near Koramangala 5th block. A scooty rider was injured last week.", "category": "pothole", "severity": "high", "latitude": 12.9352, "longitude": 77.6245, "frequency": "daily", "status": "pending" },
    { "title": "Broken streetlights near Indiranagar 100ft road", "description": "Every alternate streetlight is broken making this stretch very dark and unsafe at night. Many IT professionals use this route.", "category": "streetlight", "severity": "medium", "latitude": 12.9784, "longitude": 77.6408, "frequency": "every_night", "status": "in_progress" },
    { "title": "Water supply disruption in Whitefield", "description": "No water supply for 3 consecutive days in Whitefield Phase 2 area. Residents are dependent on private tankers at high cost.", "category": "water_leakage", "severity": "critical", "latitude": 12.9698, "longitude": 77.7500, "frequency": "daily", "status": "resolved" },
    # Jaipur
    { "title": "Overflowing sewage near Johari Bazaar", "description": "Sewage line overflow near Johari Bazaar causing health hazard. Tourists and shoppers are affected.", "category": "drainage", "severity": "critical", "latitude": 26.9239, "longitude": 75.8267, "frequency": "constant", "status": "rejected" },
    { "title": "Large tree blocking road in Civil Lines", "description": "A large tree fell after recent rains and is partially blocking the road near Civil Lines PS. Traffic is moving slowly.", "category": "other", "severity": "medium", "latitude": 26.9154, "longitude": 75.7929, "frequency": "one_time", "status": "resolved" },
    # Chennai
    { "title": "Road cave-in near Anna Salai", "description": "Road has caved in at Anna Salai near the Bus Terminus due to underground cable work. No repair done in 3 weeks.", "category": "road_damage", "severity": "critical", "latitude": 13.0827, "longitude": 80.2707, "frequency": "constant", "status": "pending" },
    { "title": "Missing manhole cover on Mount Road", "description": "A manhole cover is missing on Mount Road creating a dangerous open pit. Risk of severe accidents especially at night.", "category": "drainage", "severity": "critical", "latitude": 13.0604, "longitude": 80.2742, "frequency": "constant", "status": "in_progress" },
    { "title": "Garbage pile near Marina Beach", "description": "Large garbage pile near Marina Beach entry point 4 is ruining the scenic view and creating hygiene issues.", "category": "garbage", "severity": "medium", "latitude": 13.0499, "longitude": 80.2824, "frequency": "daily", "status": "resolved" },
]

def register_user(user):
    r = requests.post(f"{BASE}/auth/register", json=user, timeout=10)
    if r.status_code in (200, 201):
        print(f"  ✓ Registered: {user['email']}")
        return True
    elif r.status_code == 409:
        print(f"  → Already exists: {user['email']}")
        return True
    else:
        print(f"  ✗ Failed to register {user['email']}: {r.text[:80]}")
        return False

def login_user(email, password):
    r = requests.post(f"{BASE}/auth/login", json={"email": email, "password": password}, timeout=10)
    if r.status_code == 200:
        return r.json().get("token") or r.json().get("access_token")
    print(f"  ✗ Login failed for {email}: {r.text[:80]}")
    return None

def post_issue(issue, token):
    headers = {"Authorization": f"Bearer {token}"}
    r = requests.post(f"{BASE}/issues", data=issue, headers=headers, timeout=10)
    if r.status_code in (200, 201):
        issue_id = r.json().get("id") or r.json().get("issue_id")
        print(f"    ✓ Issue posted: [{issue['severity'].upper()}] {issue['title'][:50]}…")
        return issue_id
    else:
        print(f"    ✗ Failed: {r.text[:100]}")
        return None

def update_issue_status(issue_id, status, admin_token):
    headers = {"Authorization": f"Bearer {admin_token}"}
    r = requests.patch(f"{BASE}/issues/{issue_id}/status", json={"status": status}, headers=headers, timeout=10)
    if r.status_code == 200:
        print(f"      → Status set to '{status}'")
    else:
        print(f"      → Status update failed: {r.text[:60]}")

def main():
    print("\n" + "="*55)
    print("  CIVIC GRIEVANCE PORTAL — Seed Data Script")
    print("="*55 + "\n")

    # 1. Register citizens
    print("1. Registering sample citizen users…")
    for citizen in CITIZENS:
        register_user(citizen)

    # 2. Admin token
    print(f"\n2. Logging in as admin ({ADMIN_EMAIL})…")
    admin_token = login_user(ADMIN_EMAIL, ADMIN_PASSWORD)
    if not admin_token:
        print("  ✗ Admin login failed. Make sure the backend is running and admin user exists.")
        return

    # 3. Post issues as different citizens
    print("\n3. Posting 15 sample civic issues…")
    citizen_tokens = []
    for c in CITIZENS:
        token = login_user(c["email"], c["password"])
        if token:
            citizen_tokens.append(token)

    if not citizen_tokens:
        print("  ✗ No citizen tokens available. Cannot post issues.")
        return

    ISSUE_IDS = []
    for i, issue in enumerate(SAMPLE_ISSUES):
        token = citizen_tokens[i % len(citizen_tokens)]
        issue_id = post_issue(issue, token)
        if issue_id:
            ISSUE_IDS.append((issue_id, issue.get("status", "pending")))

    # 4. Update statuses via admin
    print(f"\n4. Updating issue statuses via admin…")
    for issue_id, status in ISSUE_IDS:
        if status != "pending":
            update_issue_status(issue_id, status, admin_token)

    print(f"\n{'='*55}")
    print(f"  ✅  Done! {len(ISSUE_IDS)} issues seeded successfully.")
    print(f"\n  Admin Login:")
    print(f"    Email:    {ADMIN_EMAIL}")
    print(f"    Password: {ADMIN_PASSWORD}")
    print(f"    URL:      http://localhost:5173/admin/login")
    print(f"{'='*55}\n")

if __name__ == "__main__":
    main()
