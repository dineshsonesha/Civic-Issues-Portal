import sys
try:
    import pkg_resources
    print("Packages:", [p.project_name for p in pkg_resources.working_set])
except:
    print("pkg_resources not found")
print("Python path:", sys.executable)
try:
    import flask
    print("Flask imported successfully")
except Exception as e:
    print("Flask import error:", e)
