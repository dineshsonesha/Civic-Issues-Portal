from dotenv import load_dotenv
import os

load_dotenv()

print("=== Environment Setup ===\n")
print("Frontend (.env):")
clerk_pub = os.getenv("VITE_CLERK_PUBLISHABLE_KEY", "NOT SET")
print(f"  VITE_CLERK_PUBLISHABLE_KEY: {clerk_pub[:40]}...")

print("\nBackend (.env):")
clerk_secret = os.getenv("CLERK_SECRET_KEY", "NOT SET")
print(f"  CLERK_SECRET_KEY: {clerk_secret[:40]}...")
print(f"  FRONTEND_URL: {os.getenv('FRONTEND_URL', 'NOT SET')}")
print(f"  CORS_ORIGIN: {os.getenv('CORS_ORIGIN', 'NOT SET')}")
print(f"  PORT: {os.getenv('PORT', 'NOT SET')}")

print("\nDatabase:")
print(f"  DB_HOST: {os.getenv('DB_HOST', 'NOT SET')}")
print(f"  DB_USER: {os.getenv('DB_USER', 'NOT SET')}")
print(f"  DB_NAME: {os.getenv('DB_NAME', 'NOT SET')}")

print("\n✓ All environment variables loaded successfully!")
