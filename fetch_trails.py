import json
import urllib.request
import urllib.parse

query = """
[out:json][timeout:90];
(
  way["highway"="path"](33.44,130.25,33.50,130.33);
  way["highway"="footway"](33.44,130.25,33.50,130.33);
);
out body geom;
"""

url = "https://overpass-api.de/api/interpreter"
data = urllib.parse.urlencode({'data': query}).encode('utf-8')

req = urllib.request.Request(url, data=data, headers={'User-Agent': 'SefuriMapBot/1.0'})

try:
    with urllib.request.urlopen(req, timeout=100) as response:
        result = json.loads(response.read().decode('utf-8'))

        features = []
        for el in result.get('elements', []):
            if el['type'] == 'way' and 'geometry' in el:
                coords = [[node['lon'], node['lat']] for node in el['geometry']]

                name = el.get('tags', {}).get('name', '登山道')

                features.append({
                    "type": "Feature",
                    "geometry": {
                        "type": "LineString",
                        "coordinates": coords
                    },
                    "properties": {
                        "name": name,
                        "area": "general"
                    }
                })

        geojson = {
            "type": "FeatureCollection",
            "features": features
        }

        with open("data/trails.geojson", "w") as f:
            json.dump(geojson, f, indent=2)

        print(f"Successfully fetched and saved {len(features)} trails from OSM to data/trails.geojson.")
except Exception as e:
    raise SystemExit(f"Error fetching data: {e}") from e
