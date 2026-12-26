import json, os, sys, urllib.request
from datetime import datetime, timedelta, timezone
TB = timezone(timedelta(hours=4))
server = (os.environ.get("NTFY_SERVER") or "https://ntfy.sh").rstrip("/")
topic = os.environ.get("NTFY_TOPIC")
token = os.environ.get("NTFY_TOKEN")
if not topic: sys.exit("Missing NTFY_TOPIC secret")
def push(title, msg, at=None, tags="", priority=3):
    body = {"topic": topic, "title": title, "message": msg, "priority": priority,
            "click": "https://japantour2027.netlify.app/#reservations"}
    if tags: body["tags"] = [t.strip() for t in tags.split(",")]
    if at: body["at"] = str(int(at.timestamp()))
    req = urllib.request.Request(server, data=json.dumps(body).encode(), method="POST",
                                 headers={"Content-Type": "application/json"})
    if token: req.add_header("Authorization", "Bearer " + token)
    with urllib.request.urlopen(req, timeout=20) as r: print(r.status, title, at)
R = json.load(open("reminders.json"))["reminders"]
now = datetime.now(TB)
if os.environ.get("TEST") == "true":
    nxt = sorted([r for r in R if datetime.fromisoformat(r["at"]) > now], key=lambda r: r["at"])
    push("Japan 2027 reminders are working", "Next: " + (nxt[0]["title"] + " - " + nxt[0]["at"][:16].replace("T", " ") if nxt else "none"), tags="white_check_mark")
    sys.exit()
# runs once a day just after 02:00 Tbilisi: schedule every reminder that falls on today's date
for r in R:
    t = datetime.fromisoformat(r["at"])
    if t.date() == now.date():
        push(r["title"], r["msg"], at=t if t > now else None, tags=r.get("tags", ""), priority=r.get("priority", 3))
