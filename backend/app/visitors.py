import ipaddress
import json
from datetime import datetime, timedelta, timezone
from typing import Any

import httpx
import jwt
from fastapi import Depends, HTTPException, Request, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from app.config import JWT_ALGORITHM, JWT_SECRET

_GEO_CACHE: dict[str, dict[str, str]] = {}
_insights_bearer = HTTPBearer(auto_error=False)


def get_client_ip(request: Request) -> str:
    forwarded_for = request.headers.get("x-forwarded-for", "")
    if forwarded_for:
        first_ip = forwarded_for.split(",")[0].strip()
        if first_ip:
            return first_ip
    real_ip = request.headers.get("x-real-ip", "").strip()
    if real_ip:
        return real_ip
    if request.client and request.client.host:
        return request.client.host
    return "unknown"


def lookup_ip_location(ip: str) -> dict[str, str]:
    if not ip or ip == "unknown":
        return {"city": "", "region": "", "country": "Unknown", "isp": ""}

    if ip in _GEO_CACHE:
        return _GEO_CACHE[ip]

    try:
        parsed = ipaddress.ip_address(ip)
        if parsed.is_private or parsed.is_loopback or parsed.is_reserved or parsed.is_link_local:
            result = {
                "city": "Localhost",
                "region": "Local",
                "country": "Private Network",
                "isp": "",
            }
            _GEO_CACHE[ip] = result
            return result
    except ValueError:
        return {"city": "", "region": "", "country": "Unknown", "isp": ""}

    try:
        resp = httpx.get(
            f"http://ip-api.com/json/{ip}?fields=status,country,regionName,city,isp",
            timeout=2.0,
        )
        if resp.status_code == 200:
            data = resp.json()
            if data.get("status") == "success":
                result = {
                    "city": str(data.get("city") or ""),
                    "region": str(data.get("regionName") or ""),
                    "country": str(data.get("country") or ""),
                    "isp": str(data.get("isp") or ""),
                }
                _GEO_CACHE[ip] = result
                return result
    except Exception:
        pass

    return {"city": "", "region": "", "country": "Unknown", "isp": ""}


def parse_user_agent(ua: str) -> str:
    if not ua:
        return "Unknown Device"

    browser = "Browser"
    if "Edg/" in ua:
        browser = "Edge"
    elif "OPR/" in ua or "Opera" in ua:
        browser = "Opera"
    elif "Chrome/" in ua and "Chromium" not in ua:
        browser = "Chrome"
    elif "Firefox/" in ua:
        browser = "Firefox"
    elif "Safari/" in ua and "Chrome/" not in ua:
        browser = "Safari"

    os_name = "Unknown OS"
    if "Windows" in ua:
        os_name = "Windows"
    elif "iPhone" in ua or "iPad" in ua:
        os_name = "iOS"
    elif "Android" in ua:
        os_name = "Android"
    elif "Mac OS X" in ua or "Macintosh" in ua:
        os_name = "macOS"
    elif "Linux" in ua:
        os_name = "Linux"

    return f"{browser} on {os_name}"


def merge_pages_visited(existing_json: str, new_path: str) -> str:
    try:
        pages: list[str] = json.loads(existing_json) if existing_json else []
    except Exception:
        pages = []
    if new_path and new_path not in pages:
        pages.append(new_path)
    return json.dumps(pages[-25:])


def parse_pages_visited(existing_json: str) -> list[str]:
    try:
        data: Any = json.loads(existing_json) if existing_json else []
        return [str(item) for item in data] if isinstance(data, list) else []
    except Exception:
        return []


def create_insights_token() -> str:
    now = datetime.now(timezone.utc)
    payload = {
        "sub": "visitor-insights",
        "role": "insights",
        "type": "insights_access",
        "iat": now,
        "exp": now + timedelta(hours=8),
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def require_insights_token(
    credentials: HTTPAuthorizationCredentials = Depends(_insights_bearer),
) -> dict[str, Any]:
    if not credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Insights password authentication required",
        )
    try:
        payload = jwt.decode(credentials.credentials, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.PyJWTError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired insights session",
        ) from exc

    if payload.get("type") != "insights_access" or payload.get("role") != "insights":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Insufficient insights permissions",
        )
    return payload
