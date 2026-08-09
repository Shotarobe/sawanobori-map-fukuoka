#!/usr/bin/env python3
"""Build the public route layer from explicitly selected OpenStreetMap ways.

The output intentionally contains only portions that can be matched to an OSM
watercourse. It is not a navigation track and it does not fill gaps by drawing
straight lines. Route endpoints are clipped to documented landmarks.
"""

from __future__ import annotations

import argparse
import json
import math
import urllib.parse
import urllib.request
from pathlib import Path
from typing import Any


OVERPASS_URL = "https://overpass.kumi.systems/api/interpreter"
USER_AGENT = "SefuriSawanoboriMap/2.0 (+https://github.com/Shotarobe/sawanobori-map-fukuoka)"


ROUTES: tuple[dict[str, Any], ...] = (
    {
        "name": "滝川本流（公開河川線確認区間）",
        "name_en": "Takigawa mapped section",
        "area": "takigawa",
        "grade": "A",
        "duration": "5〜6時間（全行程の参考値）",
        "description": "入渓点から10m滝付近まで、公開河川線と対応が取れる区間。上流は位置を確認できないため表示していません。",
        "way_ids": [
            819284961,
            819284960,
            819351678,
            59967567,
            819293213,
            819293212,
            819293200,
            819293202,
            819293203,
            819293201,
            819293204,
            819293205,
            59969315,
        ],
        "reverse_ways": True,
        "start": [130.307193, 33.493434],
        "end": [130.302142, 33.475844],
        "coverage": "入渓点〜10m滝付近",
    },
    {
        "name": "坊主川（金山沢）本流（公開河川線確認区間）",
        "name_en": "Bouzugawa mapped section",
        "area": "bouzugawa",
        "grade": "A",
        "duration": "4〜5時間（全行程の参考値）",
        "description": "坊主川橋付近から二俣まで、公開河川線と対応が取れる区間。支流は正確な座標を確認できないため表示していません。",
        "way_ids": [59968843],
        "reverse_ways": True,
        "start": [130.323981, 33.475839],
        "end": [130.316904, 33.468170],
        "coverage": "坊主川橋付近〜二俣",
    },
    {
        "name": "野河内渓谷（公開河川線確認区間）",
        "name_en": "Nogouchi mapped section",
        "area": "nogouchi",
        "grade": "B",
        "duration": "3〜4時間（全行程の参考値）",
        "description": "遊歩道入口付近から公開河川線の上流端までの沢筋。遡行GPS軌跡ではなく、通行可能性を保証する線ではありません。",
        "way_ids": [820333840],
        "reverse_ways": True,
        "start": [130.290793, 33.493605],
        "end": [130.2697433, 33.4868911],
        "coverage": "遊歩道入口付近〜公開河川線の上流端",
    },
)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--source",
        type=Path,
        help="Use a cached Overpass JSON response instead of downloading it.",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=Path("data/routes.geojson"),
    )
    return parser.parse_args()


def fetch_osm() -> dict[str, Any]:
    way_ids = sorted({way_id for route in ROUTES for way_id in route["way_ids"]})
    query = f"[out:json][timeout:90];way(id:{','.join(map(str, way_ids))});out tags geom;"
    body = urllib.parse.urlencode({"data": query}).encode("utf-8")
    request = urllib.request.Request(
        OVERPASS_URL,
        data=body,
        headers={"User-Agent": USER_AGENT},
    )
    with urllib.request.urlopen(request, timeout=120) as response:
        return json.loads(response.read().decode("utf-8"))


def distance_metres(a: list[float], b: list[float]) -> float:
    mean_lat = math.radians((a[1] + b[1]) / 2)
    dx = math.radians(a[0] - b[0]) * 6_371_000 * math.cos(mean_lat)
    dy = math.radians(a[1] - b[1]) * 6_371_000
    return math.hypot(dx, dy)


def nearest_index(line: list[list[float]], point: list[float]) -> tuple[int, float]:
    distances = [distance_metres(coord, point) for coord in line]
    index = min(range(len(line)), key=distances.__getitem__)
    return index, distances[index]


def join_ways(route: dict[str, Any], ways: dict[int, dict[str, Any]]) -> list[list[float]]:
    merged: list[list[float]] = []
    for way_id in route["way_ids"]:
        way = ways.get(way_id)
        if not way or not way.get("geometry"):
            raise ValueError(f"OSM way {way_id} is missing geometry")
        line = [[node["lon"], node["lat"]] for node in way["geometry"]]
        if route["reverse_ways"]:
            line.reverse()
        if merged:
            gap = distance_metres(merged[-1], line[0])
            if gap > 2:
                raise ValueError(f"OSM ways do not connect at {way_id}: {gap:.1f} m gap")
            if gap < 0.2:
                line = line[1:]
        merged.extend(line)

    start_index, start_gap = nearest_index(merged, route["start"])
    end_index, end_gap = nearest_index(merged, route["end"])
    if start_gap > 15 or end_gap > 15:
        raise ValueError(
            f"{route['name']} endpoint is too far from OSM geometry: "
            f"start={start_gap:.1f} m end={end_gap:.1f} m"
        )
    if start_index >= end_index:
        raise ValueError(f"{route['name']} endpoints are reversed or overlap")
    return merged[start_index : end_index + 1]


def build(data: dict[str, Any]) -> dict[str, Any]:
    ways = {item["id"]: item for item in data.get("elements", []) if item.get("type") == "way"}
    source_date = data.get("osm3s", {}).get("timestamp_osm_base", "unknown")
    features = []
    for route in ROUTES:
        coordinates = join_ways(route, ways)
        properties = {
            key: route[key]
            for key in ("name", "name_en", "area", "grade", "duration", "description")
        }
        properties.update(
            {
                "coverage": route["coverage"],
                "geometry_status": "mapped_watercourse",
                "field_verified": False,
                "source": "OpenStreetMap contributors",
                "source_url": "https://www.openstreetmap.org/copyright",
                "source_license": "ODbL 1.0",
                "source_date": source_date,
                "osm_way_ids": route["way_ids"],
            }
        )
        features.append(
            {
                "type": "Feature",
                "geometry": {"type": "LineString", "coordinates": coordinates},
                "properties": properties,
            }
        )
    return {"type": "FeatureCollection", "features": features}


def main() -> None:
    args = parse_args()
    data = json.loads(args.source.read_text()) if args.source else fetch_osm()
    output = build(data)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(
        json.dumps(output, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    for feature in output["features"]:
        print(f"{feature['properties']['name']}: {len(feature['geometry']['coordinates'])} points")


if __name__ == "__main__":
    main()
