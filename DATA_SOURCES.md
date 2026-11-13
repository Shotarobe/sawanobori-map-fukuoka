# データ出典と精度

このサイトの線は、現地で記録したGPSトラックではありません。沢登りの可否や安全を保証するナビゲーションデータとして使用しないでください。

## このアプリの出発点

このアプリは、米澤氏が制作した「脊振山塊北面の沢」を、現在の地図UIで見やすく整理し直すことから始まりました。

- 元資料・総合入口: https://quac.sakura.ne.jp/2-6.htlm/2-6-1.html
- 製作: 米澤氏（元資料の記載に基づく）

元資料に掲載された文章、写真、概念図、遡行図を転載・トレースするものではありません。ルート名、難易度、滝の並び、所要時間などの情報を照合材料として整理し、地図の線形には利用条件が明確な公開データを使用しています。

## ルート線

`data/routes.geojson` は OpenStreetMap の公開河川線から、資料上の入渓点・分岐と対応が取れる区間だけを抽出した派生データです。

- 出典: © OpenStreetMap contributors
- ライセンス: Open Database License (ODbL) 1.0
- ライセンス情報: https://www.openstreetmap.org/copyright
- 取得基準日時: GeoJSON各Featureの `source_date` を参照
- 使用したway ID: GeoJSON各Featureの `osm_way_ids` を参照
- 生成方法: `python3 scripts/build_routes_from_osm.py`

表示対象は次の範囲に限定しています。

- 滝川: 入渓点〜10m滝付近
- 坊主川（金山沢）: 坊主川橋付近〜二俣
- 野河内渓谷: 遊歩道入口付近〜公開河川線の上流端

一の沢・二の沢・三の沢は、従来データが坊主川本流とほぼ同じ線を複製しており、支流位置を表していなかったため非表示にしました。利用条件が明確なGPS実測データを得られた場合に再追加します。

`data/trails.geojson` は、リポジトリ直下で `python3 fetch_trails.py` を実行すると、OpenStreetMapのOverpass APIから取得した登山道・歩道で更新できます。

`data/routes.geojson` と、OpenStreetMap由来の `data/trails.geojson` をデータとして再配布・改変する場合は、ODbL 1.0の条件に従ってください。

## 地名・遡行情報の照合

ルート名、滝の並び、所要時間などの事実関係は、以下を照合材料にしています。写真・概念図・GPS軌跡の転載やトレースは行っていません。

- 脊振山塊北面の沢（元資料・総合入口）: https://quac.sakura.ne.jp/2-6.htlm/2-6-1.html
- 脊振山塊北面の沢「金山の沢筋概説」（滝川・坊主川の詳細）: https://quac.sakura.ne.jp/2-6.htlm/2-6-6.html
- 福岡市「野河内渓谷」: https://www.city.fukuoka.lg.jp/sawaraku/sawaraku-tamatebako/kankou/nogouchikeikoku/nogouchikeikokutankentai/nogouchi_index.html
- 福岡市「林道の通行規制について」: https://www.city.fukuoka.lg.jp/nosui/shinrin-rinsei/shisei/rindoutukoukisei.html

## 地図と地点

- 背景地図・航空写真: 国土地理院の地理院タイル
- 滝、駐車場、分岐などの地点: 資料記載を基にした概略位置で、現地未確認

公開河川線との対応が取れない地点は `coordinate_status: "unverified"` とし、サイト上では非表示にしています。表示される地点も実測点とは限らないため、現地の地形、標識、管理者の案内を優先してください。
