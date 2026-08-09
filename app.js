/* ===================================
   脊振 沢登りルートマップ - Main App
   =================================== */

// ==========================================
// Configuration & Constants
// ==========================================
const CONFIG = {
  map: {
    center: [33.475, 130.305],
    zoom: 14,
    minZoom: 11,
    maxZoom: 18,
  },
  tiles: {
    topo: {
      url: 'https://cyberjapandata.gsi.go.jp/xyz/std/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://maps.gsi.go.jp/" target="_blank">国土地理院</a>',
      name: '地形図（標準）',
    },
    photo: {
      url: 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg',
      attribution: '&copy; <a href="https://maps.gsi.go.jp/" target="_blank">国土地理院</a>',
      name: '航空写真',
    },
    pale: {
      url: 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://maps.gsi.go.jp/" target="_blank">国土地理院</a>',
      name: '淡色地図',
    },
  },
  gradeColors: {
    A: '#ef4444',
    B: '#f59e0b',
    C: '#22c55e',
  },
  markerIcons: {
    waterfall: '💧',
    rope: '🔶',
    entry: '🟢',
    parking: '🅿️',
    junction: '🔀',
    gorge: '🪨',
    dam: '⬛',
    summit: '⛰️',
  },
};

// Area metadata
const AREAS = {
  takigawa: {
    name: '滝川',
    nameEn: 'Takigawa',
    description: '脊振山塊のトップ。沢のスケール、遡行距離、滝の数で第一級。花乱の滝（15m）を擁する。全ての滝を登るなら登攀具必携。沢筋に沿って登山路が伸びている。',
    center: [33.475, 130.302],
    zoom: 14,
    grade: 'A',
    duration: '5〜6時間',
    approach: '国道263号線を三瀬峠へ向かい、水源地前バス停の広場付近。滝川に掛かる橋の手前を左折、焼き肉屋を過ぎた先の広場（3台駐車可能）。',
    dataNote: '地図線は入渓点〜10m滝付近の公開河川線です。10m滝より上流は位置を確認できないため表示していません。',
    yamap: 'https://yamap.com/activities?query=%E8%84%8A%E6%8C%AF+%E6%BB%9D%E5%B7%9D+%E6%B2%A2%E7%99%BB%E3%82%8A',
    yamareco: 'https://www.yamareco.com/modules/yamareco/search_record.php?request=1&subGenre=&dFrom=&dTo=&tFrom=&tTo=&areaGroupId=&areaId=&ptid=&uid=&word=%E8%84%8A%E6%8C%AF+%E6%BB%9D%E5%B7%9D+%E6%B2%A2',
  },
  bouzugawa: {
    name: '坊主川（金山沢）',
    nameEn: 'Bouzugawa (Kanayamazawa)',
    description: '滝川と並び称される沢。岩盤が露出した美しい沢筋。坊主ヶ滝（15m）から連続する滝群が圧巻。一の沢・二の沢・三の沢の支流も滝の宝庫。坊主ヶ滝を登り三の沢へ繋ぐと脊振山塊で最も充実した滝登攀。',
    center: [33.472, 130.320],
    zoom: 15,
    grade: 'A',
    duration: '4〜5時間',
    approach: '国道263号線から多々良瀬バス停で左折。わかば苑を通り過ぎ、林道早良線経由で坊主川橋へ。橋手前に2台、300m先に数台の駐車スペース。',
    dataNote: '地図線は坊主川橋付近〜二俣の公開河川線です。一・二・三の沢は従来データが本流の複製だったため、座標確認まで非表示にしています。',
    yamap: 'https://yamap.com/activities?query=%E8%84%8A%E6%8C%AF+%E9%87%91%E5%B1%B1%E6%B2%A2+%E5%9D%8A%E4%B8%BB+%E6%B2%A2',
    yamareco: 'https://www.yamareco.com/modules/yamareco/search_record.php?request=1&subGenre=&dFrom=&dTo=&tFrom=&tTo=&areaGroupId=&areaId=&ptid=&uid=&word=%E8%84%8A%E6%8C%AF+%E9%87%91%E5%B1%B1%E6%B2%A2+%E5%9D%8A%E4%B8%BB',
  },
  nogouchi: {
    name: '野河内渓谷',
    nameEn: 'Nogouchi Keikoku',
    description: '渓谷沿いに遊歩道がある沢筋。過去の災害や林道規制の影響を受けるため、現地の通行情報と掲示を必ず確認してください。沢登りの難易度は水量や崩落で変化します。',
    center: [33.489, 130.283],
    zoom: 15,
    grade: 'B',
    duration: '3〜4時間',
    approach: '国道263号線沿い、野河内渓谷入口の無料駐車場（約10台、トイレ併設）。遊歩道を約700m歩いた先で入渓。',
    dataNote: '地図線は公開河川線で、遡行GPS軌跡ではありません。既存の滝・林道合流点は河川線と最大約450mずれていたため、位置確認まで非表示にしています。',
    yamap: 'https://yamap.com/activities?query=%E9%87%8E%E6%B2%B3%E5%86%85%E6%B8%93%E8%B0%B7+%E6%B2%A2%E7%99%BB%E3%82%8A',
    yamareco: 'https://www.yamareco.com/modules/yamareco/search_record.php?request=1&subGenre=&dFrom=&dTo=&tFrom=&tTo=&areaGroupId=&areaId=&ptid=&uid=&word=%E9%87%8E%E6%B2%B3%E5%86%85%E6%B8%93%E8%B0%B7+%E6%B2%A2',
  },
};


// ==========================================
// State
// ==========================================
const state = {
  map: null,
  layers: {
    routes: {},     // keyed by area
    points: {},     // keyed by area
    trails: null,
    ropeMarkers: L.layerGroup(),
    parkingMarkers: L.layerGroup(),
  },
  activeArea: null,
  filters: {
    trails: true,
    rope: true,
    parking: true,
    grades: { A: true, B: true, C: true },
  },
  sidebarOpen: true,
  data: {
    routes: null,
    points: null,
    trails: null,
  },
};


// ==========================================
// Initialize
// ==========================================
document.addEventListener('DOMContentLoaded', async () => {
  initMap();
  initUI();
  await loadData();
  renderRouteCards();
  renderExternalLinks();
  renderData();
});


// ==========================================
// Map Initialization
// ==========================================
function initMap() {
  state.map = L.map('map', {
    center: CONFIG.map.center,
    zoom: CONFIG.map.zoom,
    minZoom: CONFIG.map.minZoom,
    maxZoom: CONFIG.map.maxZoom,
    zoomControl: false,
  });

  // Add zoom control top-right
  L.control.zoom({ position: 'topright' }).addTo(state.map);

  // Base layers
  const topoLayer = L.tileLayer(CONFIG.tiles.topo.url, {
    attribution: CONFIG.tiles.topo.attribution,
    maxZoom: 18,
  });

  const photoLayer = L.tileLayer(CONFIG.tiles.photo.url, {
    attribution: CONFIG.tiles.photo.attribution,
    maxZoom: 18,
  });

  const paleLayer = L.tileLayer(CONFIG.tiles.pale.url, {
    attribution: CONFIG.tiles.pale.attribution,
    maxZoom: 18,
  });

  topoLayer.addTo(state.map);
  state.map.attributionControl.addAttribution(
    '<a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap contributors</a>'
  );

  // Layer control
  const baseLayers = {};
  baseLayers[CONFIG.tiles.topo.name] = topoLayer;
  baseLayers[CONFIG.tiles.photo.name] = photoLayer;
  baseLayers[CONFIG.tiles.pale.name] = paleLayer;

  L.control.layers(baseLayers, null, { position: 'topright' }).addTo(state.map);
}


// ==========================================
// UI Initialization
// ==========================================
function initUI() {
  // Safety banner
  const bannerClose = document.getElementById('banner-close');
  bannerClose.addEventListener('click', () => {
    const banner = document.getElementById('safety-banner');
    banner.classList.add('hidden');
    document.getElementById('app-container').classList.add('no-banner');
    state.map.invalidateSize();
  });

  // Sidebar toggle
  const sidebarToggle = document.getElementById('sidebar-toggle');
  const sidebarOpen = document.getElementById('sidebar-open');

  sidebarToggle.addEventListener('click', () => toggleSidebar(false));
  sidebarOpen.addEventListener('click', () => toggleSidebar(true));

  // Filter toggles
  document.getElementById('filter-trails').addEventListener('change', (e) => {
    state.filters.trails = e.target.checked;
    updateLayerVisibility();
  });

  document.getElementById('filter-rope').addEventListener('change', (e) => {
    state.filters.rope = e.target.checked;
    updateLayerVisibility();
  });

  document.getElementById('filter-parking').addEventListener('change', (e) => {
    state.filters.parking = e.target.checked;
    updateLayerVisibility();
  });

  // Grade filters
  document.querySelectorAll('.grade-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('active');
      const grade = btn.dataset.grade;
      state.filters.grades[grade] = btn.classList.contains('active');
      updateLayerVisibility();
    });
  });

  // Modal close
  document.getElementById('modal-close')?.addEventListener('click', () => {
    document.getElementById('point-modal').style.display = 'none';
  });
}


function toggleSidebar(open) {
  const sidebar = document.getElementById('sidebar');
  const openBtn = document.getElementById('sidebar-open');

  state.sidebarOpen = open;

  if (open) {
    sidebar.classList.remove('sidebar--closed');
    sidebar.classList.add('sidebar--open');
    openBtn.style.display = 'none';
  } else {
    sidebar.classList.remove('sidebar--open');
    sidebar.classList.add('sidebar--closed');
    openBtn.style.display = 'flex';
  }

  // Invalidate map size after transition
  setTimeout(() => state.map.invalidateSize(), 450);
}


// ==========================================
// Data Loading
// ==========================================
async function loadData() {
  try {
    const [routesRes, pointsRes, trailsRes] = await Promise.all([
      fetch('data/routes.geojson'),
      fetch('data/points.geojson'),
      fetch('data/trails.geojson'),
    ]);

    for (const response of [routesRes, pointsRes, trailsRes]) {
      if (!response.ok) throw new Error(`${response.url}: HTTP ${response.status}`);
    }

    state.data.routes = await routesRes.json();
    state.data.points = await pointsRes.json();
    state.data.trails = await trailsRes.json();
  } catch (err) {
    console.error('Failed to load GeoJSON data:', err);
  }
}


// ==========================================
// Render Route Data on Map
// ==========================================
function renderData() {
  if (!state.data.routes || !state.data.points || !state.data.trails) return;

  // Render routes
  state.data.routes.features.forEach(feature => {
    const area = feature.properties.area;
    const grade = feature.properties.grade;
    const color = CONFIG.gradeColors[grade] || '#ffffff';

    const layer = L.geoJSON(feature, {
      style: {
        color: color,
        weight: 4,
        opacity: 0.85,
        lineJoin: 'round',
        lineCap: 'round',
      },
      onEachFeature: (feat, lyr) => {
        lyr.on('click', () => {
          selectArea(area);
          showRouteDetail(feat.properties);
        });
        lyr.on('mouseover', function() {
          this.setStyle({ weight: 6, opacity: 1 });
          this.bringToFront();
        });
        lyr.on('mouseout', function() {
          this.setStyle({ weight: 4, opacity: 0.85 });
        });

        // Tooltip on hover
        const statusLabel = feat.properties.field_verified ? '現地確認済み' : '公開河川線・現地未確認';
        lyr.bindTooltip(`${feat.properties.name}<br><span class="route-tooltip-status">${statusLabel}</span>`, {
          sticky: true,
          className: 'route-tooltip',
          direction: 'top',
          offset: [0, -10],
        });
      },
    });

    if (!state.layers.routes[area]) {
      state.layers.routes[area] = L.layerGroup();
    }
    state.layers.routes[area].addLayer(layer);
    state.layers.routes[area].addTo(state.map);
  });

  // Render points
  state.data.points.features.forEach(feature => {
    const props = feature.properties;
    if (props.coordinate_status === 'unverified') return;
    const area = props.area;
    const type = props.type;
    const coords = feature.geometry.coordinates;
    const latlng = [coords[1], coords[0]];

    const icon = createCustomIcon(type);
    const marker = L.marker(latlng, { icon });

    // Popup content
    marker.bindPopup(createPopupContent(props), {
      maxWidth: 320,
      minWidth: 220,
      closeButton: true,
    });

    // Add to area layer group
    if (!state.layers.points[area]) {
      state.layers.points[area] = L.layerGroup();
    }
    state.layers.points[area].addLayer(marker);
    state.layers.points[area].addTo(state.map);

    // Also add to rope/parking layer groups for filtering
    if (props.rope === 'required' || props.rope === 'recommended') {
      state.layers.ropeMarkers.addLayer(marker);
    }
    if (type === 'parking') {
      state.layers.parkingMarkers.addLayer(marker);
    }
  });

  // Render trails
  state.layers.trails = L.geoJSON(state.data.trails, {
    style: {
      color: 'rgba(255, 255, 255, 0.5)',
      weight: 2,
      dashArray: '8, 6',
      opacity: 0.6,
    },
    onEachFeature: (feat, lyr) => {
      lyr.bindTooltip(feat.properties.name, {
        sticky: true,
        direction: 'top',
        offset: [0, -10],
      });
    },
  });
  state.layers.trails.addTo(state.map);
}


// ==========================================
// Marker Icons
// ==========================================
function createCustomIcon(type) {
  const emoji = CONFIG.markerIcons[type] || '📍';
  const markerClass = `marker-${type}`;

  return L.divIcon({
    html: `<div class="custom-marker ${markerClass}">${emoji}</div>`,
    className: 'custom-marker-wrapper',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -16],
  });
}


// ==========================================
// Popup Content
// ==========================================
function createPopupContent(props) {
  const type = props.type;
  const typeLabel = getTypeLabel(type);

  let html = `<div class="popup-header">`;
  html += `<div class="popup-title">${CONFIG.markerIcons[type] || '📍'} ${props.name}</div>`;
  html += `<div class="popup-subtitle">${typeLabel}`;
  if (props.height) html += ` · ${props.height}`;
  if (props.area) html += ` · ${AREAS[props.area]?.name || props.area}`;
  html += `</div></div>`;

  html += `<div class="popup-body">`;

  if (props.description) {
    html += `<div class="popup-info-row">
      <span class="popup-info-icon">📝</span>
      <span class="popup-info-text">${props.description}</span>
    </div>`;
  }

  if (props.time_from_entry) {
    html += `<div class="popup-info-row">
      <span class="popup-info-icon">⏱</span>
      <span class="popup-info-text">入渓から約 <strong>${props.time_from_entry}</strong></span>
    </div>`;
  }

  // Rope info
  if (props.rope === 'required') {
    html += `<div class="popup-rope-warning">
      ⚠️ ロープ必要 ${props.rope_note ? '— ' + props.rope_note : ''}
    </div>`;
  } else if (props.rope === 'recommended') {
    html += `<div class="popup-rope-warning" style="opacity: 0.8;">
      🔶 ロープ推奨 ${props.rope_note ? '— ' + props.rope_note : ''}
    </div>`;
  }

  if (props.coordinate_status !== 'verified') {
    html += `<div class="popup-coordinate-note">📍 座標は概略です。現地では地形・標識を優先してください。</div>`;
  }

  html += `</div>`;

  return html;
}


function getTypeLabel(type) {
  const labels = {
    waterfall: '滝',
    rope: 'ロープポイント',
    entry: '入渓点',
    parking: '駐車場',
    junction: '分岐点',
    gorge: 'ゴルジュ',
    dam: '堰堤',
    summit: '山頂',
  };
  return labels[type] || type;
}


// ==========================================
// Route Cards (Sidebar)
// ==========================================
function renderRouteCards() {
  const container = document.getElementById('route-cards');
  container.innerHTML = '';

  Object.entries(AREAS).forEach(([key, area]) => {
    const card = document.createElement('div');
    card.className = 'route-card';
    card.dataset.area = key;
    card.dataset.grade = area.grade;

    const gradeDisplay = area.grade === 'mixed' ? 'A~C' : area.grade;
    const gradeClass = area.grade === 'mixed' ? 'grade-a' : `grade-${area.grade.toLowerCase()}`;

    card.innerHTML = `
      <div class="route-card-info">
        <div class="route-card-name">${area.name}</div>
        <div class="route-card-sub">${area.nameEn} · ${area.duration}</div>
      </div>
      <div class="route-card-grade ${gradeClass}">${gradeDisplay}</div>
    `;

    card.addEventListener('click', () => {
      selectArea(key);
    });

    container.appendChild(card);
  });
}


function selectArea(areaKey) {
  state.activeArea = areaKey;
  const area = AREAS[areaKey];

  // Update card styles
  document.querySelectorAll('.route-card').forEach(card => {
    card.classList.toggle('active', card.dataset.area === areaKey);
  });

  // Fly to area
  state.map.flyTo(area.center, area.zoom, { duration: 1.0 });

  // Show detail panel
  showAreaDetail(areaKey);
}


function showAreaDetail(areaKey) {
  const area = AREAS[areaKey];
  const section = document.getElementById('route-detail');
  const titleEl = document.getElementById('detail-title');
  const contentEl = document.getElementById('detail-content');

  section.style.display = 'block';
  titleEl.textContent = `${area.name} ルート詳細`;

  let html = `<div class="detail-overview">
    <p>${area.description}</p>
    <div class="detail-meta">
      <span class="detail-tag">⏱ ${area.duration}</span>
      <span class="detail-tag">📍 ${area.nameEn}</span>
    </div>
  </div>`;

  const routeFeature = state.data.routes?.features.find(
    feature => feature.properties.area === areaKey
  );
  const sourceDate = routeFeature?.properties.source_date?.slice(0, 10) || '不明';
  html += `<div class="data-quality-note">
    <strong>線の精度について</strong>
    <p>${area.dataNote}</p>
    <p class="data-quality-source">© OpenStreetMap contributors / ODbL 1.0 · 取得基準日 ${sourceDate} · 現地未確認</p>
  </div>`;

  // Approach info
  html += `<div class="detail-overview">
    <p><strong>🚗 アプローチ</strong><br>${area.approach}</p>
  </div>`;

  // List waypoints from data
  if (state.data.points) {
    const areaPoints = state.data.points.features.filter(
      f => f.properties.area === areaKey && f.properties.coordinate_status !== 'unverified'
    );

    if (areaPoints.length > 0) {
      html += `<div class="detail-steps">`;
      areaPoints.forEach(pt => {
        const props = pt.properties;
        const icon = CONFIG.markerIcons[props.type] || '📍';
        const ropeInfo = props.rope === 'required' ? ' ⚠️ロープ必要' :
                        props.rope === 'recommended' ? ' 🔶ロープ推奨' : '';

        html += `<div class="detail-step" data-lat="${pt.geometry.coordinates[1]}" data-lng="${pt.geometry.coordinates[0]}">
          <div class="detail-step-name">${icon} ${props.name}${props.height ? ' (' + props.height + ')' : ''}</div>
          <div class="detail-step-info">${getTypeLabel(props.type)}${ropeInfo}${props.time_from_entry ? ' · ' + props.time_from_entry : ''} · 概略位置</div>
        </div>`;
      });
      html += `</div>`;
    }
  }

  contentEl.innerHTML = html;

  // Add click handlers to steps
  contentEl.querySelectorAll('.detail-step').forEach(step => {
    step.addEventListener('click', () => {
      const lat = parseFloat(step.dataset.lat);
      const lng = parseFloat(step.dataset.lng);
      if (!isNaN(lat) && !isNaN(lng)) {
        state.map.flyTo([lat, lng], 16, { duration: 0.8 });

        // Find and open the marker popup
        openMarkerAt(lat, lng);
      }
    });
  });

  // Scroll to detail section
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}


function showRouteDetail(props) {
  if (props.area) {
    selectArea(props.area);
  }
}


function openMarkerAt(lat, lng) {
  // Find marker near these coordinates
  const tolerance = 0.001;
  for (const areaKey in state.layers.points) {
    state.layers.points[areaKey].eachLayer(layer => {
      if (layer instanceof L.Marker) {
        const pos = layer.getLatLng();
        if (Math.abs(pos.lat - lat) < tolerance && Math.abs(pos.lng - lng) < tolerance) {
          layer.openPopup();
        }
      }
    });
  }
}


// ==========================================
// External Links
// ==========================================
function renderExternalLinks() {
  const container = document.getElementById('external-links');
  container.innerHTML = '';

  Object.entries(AREAS).forEach(([key, area]) => {
    const group = document.createElement('div');
    group.className = 'ext-link-group';
    group.innerHTML = `
      <h3>${area.name}</h3>
      <a class="ext-link" href="${area.yamap}" target="_blank" rel="noopener">YAMAP で記録を探す</a>
      <a class="ext-link" href="${area.yamareco}" target="_blank" rel="noopener">ヤマレコ で記録を探す</a>
    `;
    container.appendChild(group);
  });
}


// ==========================================
// Layer Visibility
// ==========================================
function updateLayerVisibility() {
  // Trails
  if (state.layers.trails) {
    if (state.filters.trails) {
      state.map.addLayer(state.layers.trails);
    } else {
      state.map.removeLayer(state.layers.trails);
    }
  }

  // Routes by grade
  if (state.data.routes) {
    state.data.routes.features.forEach(feature => {
      const area = feature.properties.area;
      const grade = feature.properties.grade;
      const layerGroup = state.layers.routes[area];

      if (layerGroup) {
        if (state.filters.grades[grade]) {
          state.map.addLayer(layerGroup);
        } else {
          // Only remove if ALL routes in this area's group are filtered out
          const areaRoutes = state.data.routes.features.filter(
            f => f.properties.area === area
          );
          const anyVisible = areaRoutes.some(
            f => state.filters.grades[f.properties.grade]
          );
          if (!anyVisible) {
            state.map.removeLayer(layerGroup);
          }
        }
      }
    });
  }

  // Points visibility follows their area's route visibility
  // But rope and parking have separate toggles
  for (const areaKey in state.layers.points) {
    const layerGroup = state.layers.points[areaKey];
    if (layerGroup) {
      // Check if any route in this area is visible
      const areaRoutes = state.data.routes?.features.filter(
        f => f.properties.area === areaKey
      ) || [];
      const anyVisible = areaRoutes.some(
        f => state.filters.grades[f.properties.grade]
      );

      if (anyVisible) {
        state.map.addLayer(layerGroup);
      } else {
        state.map.removeLayer(layerGroup);
      }
    }
  }
}


// ==========================================
// Tooltip styling injection
// ==========================================
(function injectTooltipStyles() {
  const style = document.createElement('style');
  style.textContent = `
    .route-tooltip {
      background: rgba(15, 20, 25, 0.9) !important;
      backdrop-filter: blur(8px);
      color: #e8eef4 !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
      border-radius: 6px !important;
      font-family: 'Noto Sans JP', system-ui, sans-serif !important;
      font-size: 12px !important;
      font-weight: 500 !important;
      padding: 4px 10px !important;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4) !important;
    }
    .route-tooltip::before {
      border-top-color: rgba(15, 20, 25, 0.9) !important;
    }
    .route-tooltip-status {
      color: #fbbf24;
      font-size: 10px;
      font-weight: 400;
    }
    .custom-marker-wrapper {
      background: transparent !important;
      border: none !important;
    }
  `;
  document.head.appendChild(style);
})();
