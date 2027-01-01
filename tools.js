// ==================== 便利ツール ＆ 時計ドロワー（タイマー・ストップウォッチ・テンキー） ====================
const toolTemplates = {
  // 1. 計算系（3種）
  calc: `
    <h3>1. ネザーゲート座標計算機</h3>
    <div class="form-row">
      <select id="calcMode" onchange="calcNether()">
        <option value="toNether">現世 → ネザー (÷8)</option>
        <option value="toOverworld">ネザー → 現世 (×8)</option>
      </select>
      <input type="number" id="coordX" placeholder="X座標" oninput="calcNether()" />
      <input type="number" id="coordZ" placeholder="Z座標" oninput="calcNether()" />
    </div>
    <div class="result-box">
      <span id="netherResult">X: - / Z: -</span>
      <button class="btn-sub" onclick="copyText(document.getElementById('netherResult').innerText)">コピー</button>
    </div>
    <p class="note-small">※統合版は現世側128ブロック・ネザー側16ブロック以内に別ゲートがあると混線しやすいため、安全距離の目安にしてください。</p>

    <h3>2. ブロック・スタック＆シュルカー計算機</h3>
    <div class="form-row">
      <input type="number" id="blockCount" placeholder="必要ブロック数（例: 2500）" oninput="calcStacks()" />
      <select id="stackSize" onchange="calcStacks()">
        <option value="64">64個スタック</option>
        <option value="16">16個スタック</option>
      </select>
    </div>
    <div class="result-box">
      <span id="stackResult">0 スタック + 0 個（シュルカー約 0 箱 / LC約 0 箱）</span>
    </div>

    <h3>3. Realms専用・湧き範囲計算機（シミュレーション距離4チャンク）</h3>
    <div class="form-row">
      <input type="number" id="standY" placeholder="待機場所のY座標（例: 120）" oninput="calcSpawn()" />
    </div>
    <div class="result-box">
      <span id="spawnResult">待機Y座標を入力すると、湧き範囲（24〜44ブロック）を計算します</span>
    </div>
    <p class="note-small">※統合版Realmsはシミュレーション距離4固定のため、プレイヤーから半径24ブロック未満は湧かず、44ブロックを超えると即デスポーンします。</p>
  `,

  // 2. 装備エンチャント構成（運営指定）
  enchant: `
    <h3>装備のおすすめエンチャント構成</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>部位</th><th>おすすめエンチャント構成</th></tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>ヘルメット</strong></td>
            <td>爆発耐性Ⅳ・水中呼吸Ⅲ・水中採掘・耐久力Ⅲ・修繕</td>
          </tr>
          <tr>
            <td><strong>チェストプレート</strong></td>
            <td>ダメージ軽減Ⅳ・耐久力Ⅲ・棘の鎧Ⅲ・修繕</td>
          </tr>
          <tr>
            <td><strong>レギンス</strong></td>
            <td>火炎耐性Ⅳ・耐久力Ⅲ・修繕（今後：スニーク速度上昇Ⅲ）</td>
          </tr>
          <tr>
            <td><strong>ブーツ</strong></td>
            <td>落下耐性Ⅳ・ダメージ軽減Ⅳ・水中歩行Ⅲ・耐久力Ⅲ・修繕（今後：ソウルスピードⅢ）</td>
          </tr>
        </tbody>
      </table>
    </div>
  `,

  // 3. ポーション一覧
  potion: `
    <h3>ポーション醸造レシピ一覧（ベース：水入り瓶＋ネザーウォート＝奇妙なポーション）</h3>
    <div class="form-row">
      <input type="text" placeholder="効果名や材料で検索..." oninput="filterToolTable('potionTable', this.value)" />
    </div>
    <div class="table-wrap">
      <table id="potionTable">
        <thead>
          <tr><th>ポーション名</th><th>基本材料（奇妙なポーションに投入）</th><th>延長（赤石）</th><th>強化（グロウストーン）</th></tr>
        </thead>
        <tbody>
          <tr><td>治癒（即時回復）</td><td>きらめくスイカの薄切り</td><td>なし</td><td>回復量アップ（Ⅱ）</td></tr>
          <tr><td>再生</td><td>ガストの涙</td><td>1:30</td><td>0:22（Ⅱ）</td></tr>
          <tr><td>俊敏（スピード）</td><td>砂糖</td><td>8:00</td><td>1:30（Ⅱ）</td></tr>
          <tr><td>跳躍</td><td>ウサギの足</td><td>8:00</td><td>1:30（Ⅱ）</td></tr>
          <tr><td>力</td><td>ブレイズパウダー</td><td>8:00</td><td>1:30（Ⅱ）</td></tr>
          <tr><td>耐火</td><td>マグマクリーム</td><td>8:00</td><td>なし</td></tr>
          <tr><td>水中呼吸</td><td>フグ</td><td>8:00</td><td>なし</td></tr>
          <tr><td>暗視</td><td>金のニンジン</td><td>8:00</td><td>なし</td></tr>
          <tr><td>透明化</td><td>暗視＋発酵したクモの目</td><td>8:00</td><td>なし</td></tr>
          <tr><td>低速落下</td><td>ファントムの皮膜</td><td>4:00</td><td>なし</td></tr>
          <tr><td>亀のマスター</td><td>カメの甲羅</td><td>0:40</td><td>0:20（耐性Ⅳ・鈍足Ⅵ）</td></tr>
          <tr><td>毒</td><td>クモの目</td><td>1:30</td><td>0:21（Ⅱ）</td></tr>
          <tr><td>弱化</td><td>水入り瓶＋発酵したクモの目（ウォート不要）</td><td>4:00</td><td>なし</td></tr>
          <tr><td>鈍化</td><td>俊敏 or 跳躍＋発酵したクモの目</td><td>4:00</td><td>0:20（Ⅳ）</td></tr>
          <tr><td>負傷（ダメージ）</td><td>治癒 or 毒＋発酵したクモの目</td><td>なし</td><td>ダメージ量アップ（Ⅱ）</td></tr>
          <tr><td>腐敗（統合版限定）</td><td>ウィザーローズ</td><td>なし</td><td>衰弱Ⅱ効果</td></tr>
          <tr><td>虫食い / 滲出 / 織糸 / 蓄風</td><td>石 / スライムブロック / クモの巣 / ブリーズロッド</td><td>なし</td><td>なし</td></tr>
        </tbody>
      </table>
    </div>
  `,

  // 4. 村人の職業と取引
  villager: `
    <h3>村人の職業ブロック＆主な取引内容</h3>
    <div class="form-row">
      <input type="text" placeholder="職業名や欲しいアイテムで検索..." oninput="filterToolTable('villagerTable', this.value)" />
    </div>
    <div class="table-wrap">
      <table id="villagerTable">
        <thead>
          <tr><th>職業</th><th>職業ブロック</th><th>主な買取（エメラルド獲得）</th><th>主な販売（目玉アイテム）</th></tr>
        </thead>
        <tbody>
          <tr><td>司書</td><td>書見台</td><td>紙、本</td><td>各種エンチャント本、名札、ランタン、時計、コンパス</td></tr>
          <tr><td>農民</td><td>コンポスター</td><td>小麦、ニンジン、ジャガイモ、ビートルート、カボチャ、スイカ</td><td>パン、パンプキンパイ、金のニンジン、きらめくスイカ</td></tr>
          <tr><td>矢師</td><td>矢細工台</td><td>棒（32本→1エメ）、糸、火打石</td><td>矢、弓、クロスボウ、効果付きの矢</td></tr>
          <tr><td>防具鍛冶</td><td>溶鉱炉</td><td>石炭、鉄インゴット、溶岩入りバケツ</td><td>ダイヤ防具一式（エンチャ付き）、鎖防具</td></tr>
          <tr><td>武器鍛冶</td><td>砥石</td><td>石炭、鉄インゴット、火打石</td><td>ダイヤの剣、ダイヤの斧（エンチャ付き）</td></tr>
          <tr><td>道具鍛冶</td><td>鍛冶台</td><td>石炭、鉄インゴット、火打石</td><td>ダイヤのツルハシ・シャベル・クワ・斧</td></tr>
          <tr><td>聖職者</td><td>醸造台</td><td>腐った肉、金インゴット、ウサギの足</td><td>レッドストーン、ラピスラズリ、グロウストーン、エンダーパール、経験値の瓶</td></tr>
          <tr><td>製図家</td><td>製図台</td><td>紙、板ガラス</td><td>海洋探検家の地図、森林探検家の地図、トライアルチャンバーの地図、旗の模様</td></tr>
          <tr><td>石工</td><td>石切台</td><td>粘土玉、石、花崗岩、閃緑岩、安山岩</td><td>クォーツブロック、レンガ、彩釉テラコッタ各種</td></tr>
          <tr><td>羊飼い</td><td>機織り機</td><td>羊毛（白・茶・黒・灰）</td><td>全16色の羊毛・カーペット・ベッド・染料・絵画</td></tr>
          <tr><td>釣り人</td><td>樽</td><td>糸、石炭、生鱈、生鮭</td><td>焚き火、エンチャントされた釣竿、熱帯魚入りバケツ</td></tr>
          <tr><td>肉屋</td><td>燻製器</td><td>生豚肉、生鶏肉、生羊肉、スイートベリー</td><td>焼き豚、焼き鳥、ウサギシチュー</td></tr>
          <tr><td>革細工師</td><td>大釜</td><td>革、火打石、ウサギの皮</td><td>革防具各種、サドル（鞍）</td></tr>
        </tbody>
      </table>
    </div>
  `,

  // 5. 鍛冶型・複製素材
  smithing: `
    <h3>鍛冶型（ネザライト強化・防具装飾）入手場所＆複製アイテム</h3>
    <p class="note-small">複製レシピ：<strong>ダイヤモンド7個 ＋ 鍛冶型1個 ＋ 下記の複製素材1個</strong></p>
    <div class="form-row" style="margin-top:8px;">
      <input type="text" placeholder="鍛冶型名や場所・素材で検索..." oninput="filterToolTable('smithingTable', this.value)" />
    </div>
    <div class="table-wrap">
      <table id="smithingTable">
        <thead>
          <tr><th>鍛冶型名</th><th>主な入手場所</th><th>複製に使う素材ブロック</th></tr>
        </thead>
        <tbody>
          <tr><td>ネザライト強化</td><td>砦の遺跡（ピグリン要塞・宝物部屋）</td><td>ネザーラック</td></tr>
          <tr><td>監視者（Ward）</td><td>古代都市</td><td>深層岩の丸石</td></tr>
          <tr><td>静寂（Silence）</td><td>古代都市（超レア）</td><td>深層岩の丸石</td></tr>
          <tr><td>尖塔（Spire）</td><td>エンドシティ</td><td>プルプァブロック</td></tr>
          <tr><td>ブタ鼻（Snout）</td><td>砦の遺跡</td><td>ブラックストーン</td></tr>
          <tr><td>あばら模様（Rib）</td><td>ネザー要塞</td><td>ネザーラック</td></tr>
          <tr><td>目（Eye）</td><td>要塞（エンドポータルのある遺跡）</td><td>エンドストーン</td></tr>
          <tr><td>略奪者（Sentry）</td><td>ピリジャーの前哨基地</td><td>丸石</td></tr>
          <tr><td>砂丘（Dune）</td><td>砂漠のピラミッド</td><td>砂岩</td></tr>
          <tr><td>密林（Wild）</td><td>ジャングルの寺院</td><td>苔むした丸石</td></tr>
          <tr><td>海洋（Coast）</td><td>難破船</td><td>丸石</td></tr>
          <tr><td>潮流（Tide）</td><td>海底神殿（エルダーガーディアン）</td><td>プリズマリン</td></tr>
          <tr><td>ヴェックス（Vex）</td><td>森の洋館</td><td>丸石</td></tr>
          <tr><td>先駆者 / 牧者 / 職人 / 主人</td><td>旅路の遺跡（怪しげな砂利）</td><td>テラコッタ</td></tr>
          <tr><td>ボルト（Bolt）</td><td>トライアルチャンバー</td><td>銅ブロック（または酸化銅）</td></tr>
          <tr><td>フロー（Flow）</td><td>トライアルチャンバー（不吉な宝物庫）</td><td>ブリーズロッド</td></tr>
        </tbody>
      </table>
    </div>
  `,

  // 6. 鉱石の最適高度
  ores: `
    <h3>オーバーワールド（安い → 高価の順）</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>鉱石</th><th>生成範囲（Y座標）</th><th>一番出やすい最適高度</th><th>メモ</th></tr>
        </thead>
        <tbody>
          <tr><td>石炭</td><td>Y = 0 〜 320</td><td><strong>Y = 95</strong>（高い山はさらに多い）</td><td>Y=0以下には生成されない</td></tr>
          <tr><td>銅</td><td>Y = -16 〜 112</td><td><strong>Y = 48</strong></td><td>鍾乳洞バイオームだと大量に出る</td></tr>
          <tr><td>鉄</td><td>Y = -64 〜 320</td><td><strong>Y = 16</strong> または <strong>Y = 232（高い山）</strong></td><td>石だらけの山頂バイオームなら露出しやすい</td></tr>
          <tr><td>金</td><td>Y = -64 〜 32</td><td><strong>Y = -16</strong></td><td>メサ（荒野）なら Y=32〜256 でも大量生成</td></tr>
          <tr><td>ラピスラズリ</td><td>Y = -64 〜 64</td><td><strong>Y = 0</strong></td><td>空気（洞窟）に触れていると生成率が下がる</td></tr>
          <tr><td>レッドストーン</td><td>Y = -64 〜 15</td><td><strong>Y = -59</strong></td><td>ダイヤ掘りと同じ高さで一緒に集まる</td></tr>
          <tr><td>エメラルド</td><td>Y = -16 〜 320</td><td><strong>Y = 232（高い山）</strong></td><td>山岳系バイオーム限定（交易で集める方が早い）</td></tr>
          <tr><td>ダイヤモンド</td><td>Y = -64 〜 16</td><td><strong>Y = -58 〜 -59</strong></td><td>溶岩湖（Y=-54）の少し下が安全で効率的</td></tr>
        </tbody>
      </table>
    </div>

    <h3>ネザー（安い → 高価の順）</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>鉱石</th><th>生成範囲（Y座標）</th><th>一番出やすい最適高度</th><th>メモ</th></tr>
        </thead>
        <tbody>
          <tr><td>ネザークォーツ</td><td>Y = 10 〜 117</td><td><strong>全域で均一（Y = 15〜110）</strong></td><td>経験値稼ぎ・観察者やコンパレーター素材に必須</td></tr>
          <tr><td>ネザー金鉱石</td><td>Y = 10 〜 117</td><td><strong>Y = 15 前後</strong></td><td>幸運のツルハシで金塊が多く取れる</td></tr>
          <tr><td>古代の残骸（ネザライト）</td><td>Y = 8 〜 119</td><td><strong>Y = 15</strong></td><td>ベッド爆破やTNT採掘が定番</td></tr>
        </tbody>
      </table>
    </div>

    <h3>エンド</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>鉱石</th><th>生成範囲（Y座標）</th><th>一番出やすい最適高度</th><th>メモ</th></tr>
        </thead>
        <tbody>
          <tr><td>現在なし</td><td>-</td><td>-</td><td>-</td></tr>
        </tbody>
      </table>
    </div>

    <h3>次のアプデ用シフト枠</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>鉱石</th><th>生成範囲（Y座標）</th><th>一番出やすい最適高度</th><th>メモ</th></tr>
        </thead>
        <tbody>
          <tr><td>現在なし</td><td>-</td><td>-</td><td>-</td></tr>
        </tbody>
      </table>
    </div>
  `,

  // 7. 光源リスト（15〜1全網羅）
  lights: `
    <h3>光源リスト（明るさレベル 15 〜 1 全網羅・統合版）</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>明るさ</th><th>光源ブロック・アイテム（統合版）</th><th>水中設置</th><th>メモ</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>15</strong></td><td>グロウストーン、シーランタン、シュルームライト、カエルライト（3色）、ランタン、ジャック・オ・ランタン、レッドストーンランプ（点灯）、ビーコン、コンジット、溶岩、焚き火、銅の電球（未酸化・点灯）、エンドゲートウェイ</td><td>シーランタン・コンジット・ランタン可</td><td>最大光量。敵の湧き潰し範囲が最も広い（半径7マス先まで明るさ8以上）</td></tr>
          <tr><td><strong>14</strong></td><td>松明、エンドロッド、洞窟のツタ（グロウベリー実り時）</td><td>不可（松明は流れる）</td><td>標準の松明</td></tr>
          <tr><td><strong>13</strong></td><td>かまど / 溶鉱炉 / 燻製器（燃焼中）</td><td>不可</td><td>精錬中のみ発光</td></tr>
          <tr><td><strong>12</strong></td><td>ろうそく（4本点灯）、風化した銅の電球（点灯）</td><td>不可</td><td>装飾用</td></tr>
          <tr><td><strong>11</strong></td><td>ネザーポータル</td><td>不可</td><td>ポータル面から発光</td></tr>
          <tr><td><strong>10</strong></td><td>魂の松明、魂のランタン、魂の焚き火</td><td>魂のランタン可</td><td><strong>氷や雪を溶かさない</strong>・ピグリン除け</td></tr>
          <tr><td><strong>9</strong></td><td>ろうそく（3本点灯）、錆びた銅の電球（点灯）</td><td>不可</td><td>装飾用</td></tr>
          <tr><td><strong>8</strong></td><td>（該当ブロックなし）</td><td>-</td><td>-</td></tr>
          <tr><td><strong>7</strong></td><td>レッドストーントーチ（点灯）、発光する額縁、ヒカリゴケ（1面）、エンダーチェスト、赤石鉱石（触れた時）</td><td>ヒカリゴケ可</td><td>洞窟内の自然湧き潰し（明るさ0防止）に便利</td></tr>
          <tr><td><strong>6</strong></td><td>ろうそく（2本点灯）、シーピクルス（水中2個）</td><td>シーピクルス可</td><td>水中個数で明るさ変化（3＋3×個数）</td></tr>
          <tr><td><strong>5</strong></td><td>（該当ブロックなし）</td><td>-</td><td>-</td></tr>
          <tr><td><strong>4</strong></td><td>酸化した銅の電球（点灯）</td><td>可</td><td>最も暗い銅の電球</td></tr>
          <tr><td><strong>3</strong></td><td>ろうそく（1本点灯）、シーピクルス（水中1個）、マグマブロック</td><td>シーピクルス可</td><td>マグマブロックは隣接光源を記憶する場合あり</td></tr>
          <tr><td><strong>2</strong></td><td>（該当ブロックなし）</td><td>-</td><td>-</td></tr>
          <tr><td><strong>1</strong></td><td>醸造台、ドラゴンの卵、スカルクセンサー（動作中）、ブラウンマッシュルーム、調律されたスカルクセンサー</td><td>一部可</td><td>キノコやドラゴンの卵もごくわずかに発光</td></tr>
        </tbody>
      </table>
    </div>
  `,

  // 8. コンパレーター出力強度＆全検知ブロック一覧
  comparator: `
    <h3>レッドストーンコンパレーター 信号強度（1〜15）一覧表</h3>
    <p class="note-small">計算式（強度2以上）：必要アイテム数 ＝ ceil（スロット数 × 最大スタック数 ÷ 14 × (目標強度 - 1)）</p>
    <div class="table-wrap">
      <table>
        <thead>
          <tr>
            <th>出力強度</th>
            <th>ホッパー（5枠）<br>64個 / 16個 / 1個</th>
            <th>ドロッパー・ディスペンサー（9枠）<br>64個 / 16個 / 1個</th>
            <th>チェスト・樽・シュルカー（27枠）<br>64個 / 16個 / 1個</th>
            <th>ラージチェスト（54枠）<br>64個 / 16個 / 1個</th>
          </tr>
        </thead>
        <tbody>
          <tr><td><strong>強度 1</strong></td><td>1 / 1 / 1</td><td>1 / 1 / 1</td><td>1 / 1 / 1</td><td>1 / 1 / 1</td></tr>
          <tr><td><strong>強度 2</strong></td><td>23 / 6 / 1</td><td>42 / 11 / 1</td><td>1st+60 / 31 / 2</td><td>3st+55 / 62 / 4</td></tr>
          <tr><td><strong>強度 3</strong></td><td>46 / 12 / 1</td><td>1st+19 / 21 / 2</td><td>3st+55 / 62 / 4</td><td>7st+46 / 7st+12 / 8</td></tr>
          <tr><td><strong>強度 4</strong></td><td>1st+5 / 18 / 2</td><td>1st+60 / 31 / 2</td><td>5st+50 / 5st+13 / 6</td><td>11st+37 / 11st+10 / 12</td></tr>
          <tr><td><strong>強度 5</strong></td><td>1st+28 / 23 / 2</td><td>2st+38 / 42 / 3</td><td>7st+46 / 7st+12 / 8</td><td>15st+28 / 15st+8 / 16</td></tr>
          <tr><td><strong>強度 6</strong></td><td>1st+51 / 29 / 2</td><td>3st+15 / 52 / 4</td><td>9st+41 / 9st+11 / 10</td><td>19st+19 / 19st+6 / 20</td></tr>
          <tr><td><strong>強度 7</strong></td><td>2st+10 / 35 / 3</td><td>3st+56 / 3st+14 / 4</td><td>11st+37 / 11st+10 / 12</td><td>23st+10 / 23st+4 / 24</td></tr>
          <tr><td><strong>強度 8</strong></td><td>2st+32 / 40 / 3</td><td>4st+32 / 4st+8 / 5</td><td>13st+32 / 13st+8 / 14</td><td>27st+0 / 27st+0 / 27</td></tr>
          <tr><td><strong>強度 9</strong></td><td>2st+55 / 46 / 4</td><td>5st+10 / 5st+3 / 6</td><td>15st+28 / 15st+8 / 16</td><td>30st+55 / 30st+14 / 31</td></tr>
          <tr><td><strong>強度 10</strong></td><td>3st+14 / 52 / 4</td><td>5st+51 / 5st+13 / 6</td><td>17st+23 / 17st+7 / 18</td><td>34st+46 / 34st+12 / 35</td></tr>
          <tr><td><strong>強度 11</strong></td><td>3st+37 / 58 / 4</td><td>6st+28 / 6st+7 / 7</td><td>19st+19 / 19st+6 / 20</td><td>38st+37 / 38st+10 / 39</td></tr>
          <tr><td><strong>強度 12</strong></td><td>3st+60 / 3st+15 / 4</td><td>7st+5 / 7st+2 / 8</td><td>21st+14 / 21st+5 / 22</td><td>42st+28 / 42st+8 / 43</td></tr>
          <tr><td><strong>強度 13</strong></td><td>4st+19 / 4st+5 / 5</td><td>7st+46 / 7st+12 / 8</td><td>23st+10 / 23st+4 / 24</td><td>46st+19 / 46st+6 / 47</td></tr>
          <tr><td><strong>強度 14</strong></td><td>4st+42 / 4st+11 / 5</td><td>8st+23 / 8st+6 / 9</td><td>25st+5 / 25st+3 / 26</td><td>50st+10 / 50st+4 / 51</td></tr>
          <tr><td><strong>強度 15</strong></td><td>5st / 5st / 5（満タン）</td><td>9st / 9st / 9（満タン）</td><td>27st / 27st / 27（満タン）</td><td>54st / 54st / 54（満タン）</td></tr>
        </tbody>
      </table>
    </div>
    <p class="note-small">※「st」＝スタック（例：1st+60 ＝ 1スタック＋60個 ＝ 124個）</p>

    <h3>コンパレーターが検知できる全ブロック一覧</h3>
    <div class="table-wrap">
      <table>
        <thead>
          <tr><th>ブロック名</th><th>スロット数 / 段階</th><th>出力の仕組み</th></tr>
        </thead>
        <tbody>
          <tr><td>チェスト / トラップチェスト / 樽 / シュルカーボックス</td><td>27スロット</td><td>中身の埋まり具合に応じて 0〜15</td></tr>
          <tr><td>ラージチェスト / ラージトラップチェスト</td><td>54スロット</td><td>中身の埋まり具合に応じて 0〜15</td></tr>
          <tr><td>ホッパー / チェスト付きトロッコ / ホッパー付きトロッコ</td><td>5スロット</td><td>中身の埋まり具合に応じて 0〜15（トロッコはディテクターレール上）</td></tr>
          <tr><td>ドロッパー / ディスペンサー / 自動作業台（クラフター）</td><td>9スロット</td><td>クラフターは埋まっているスロット数（0〜9）をそのまま出力</td></tr>
          <tr><td>かまど / 溶鉱炉 / 燻製器</td><td>3スロット</td><td>材料・燃料・完成品の3枠の合計埋まり具合で 0〜15</td></tr>
          <tr><td>醸造台</td><td>5スロット</td><td>瓶3枠＋材料1枠＋ブレイズパウダー1枠の合計で 0〜15</td></tr>
          <tr><td>チゼルされた本棚</td><td>6スロット</td><td><strong>最後に本を出し入れしたスロット番号（1〜6）</strong>を出力</td></tr>
          <tr><td>飾り壺（Decorated Pot）</td><td>1スロット（最大64個）</td><td>中のアイテム数に応じて 0〜15（1個で強度1、64個で強度15）</td></tr>
          <tr><td>書見台（本と羽根ペン / 署名済みの本）</td><td>開いているページ</td><td>現在開いているページ割合に応じて 1〜15</td></tr>
          <tr><td>コンポスター</td><td>堆肥レベル 0〜8</td><td>空＝0、満タン（骨粉回収直前）＝8</td></tr>
          <tr><td>大釜（水・溶岩・粉雪・ポーション）</td><td>水量レベル</td><td>水・粉雪・ポーションは量に応じて 1〜3、溶岩は 3</td></tr>
          <tr><td>ミツバチの巣 / 養蜂箱</td><td>ハチミツレベル 0〜5</td><td>ハチミツの溜まり具合に応じて 0〜5（5でハサミ・瓶回収可能）</td></tr>
          <tr><td>額縁（通常の額縁・輝く額縁）</td><td>回転角度 8段階</td><td>アイテムなし＝0、あり＝1、回転させるごとに 2〜8</td></tr>
          <tr><td>ジュークボックス</td><td>レコードの種類</td><td>再生中のレコードIDに応じて 1〜15 を出力</td></tr>
          <tr><td>ケーキ</td><td>残り切れ数（7切れ）</td><td>丸ごと＝14、1切れ食べるごとに2ずつ減る（残り1切れ＝2）</td></tr>
          <tr><td>リスポーンアンカー</td><td>チャージ段階 0〜4</td><td>0＝0、1＝3、2＝7、3＝11、4（最大）＝15</td></tr>
          <tr><td>スカルクセンサー / 調律されたスカルクセンサー</td><td>振動の種類</td><td>検知した振動の周波数（1〜15）を出力</td></tr>
          <tr><td>銅の電球</td><td>点灯状態</td><td>消灯＝0、点灯＝15（酸化度に関わらず一定）</td></tr>
          <tr><td>エンドポータルフレーム</td><td>エンダーアイの有無</td><td>アイなし＝0、アイがはまっている＝15</td></tr>
        </tbody>
      </table>
    </div>
  `
};

// ツールタブ切り替え
function switchTool(key, btn) {
  document.querySelectorAll("#toolTabs button").forEach(b => b.classList.remove("active"));
  if (btn) btn.classList.add("active");
  const box = document.getElementById("toolContent");
  if (box) box.innerHTML = toolTemplates[key] || "";
}

// 計算機1：ネザーゲート座標
function calcNether() {
  const mode = document.getElementById("calcMode").value;
  const x = parseFloat(document.getElementById("coordX").value);
  const z = parseFloat(document.getElementById("coordZ").value);
  const out = document.getElementById("netherResult");
  if (isNaN(x) || isNaN(z)) { out.innerText = "X: - / Z: -"; return; }
  const f = mode === "toNether" ? 1 / 8 : 8;
  out.innerText = `X: ${Math.round(x * f)}, Z: ${Math.round(z * f)}`;
}

// 計算機2：スタック・シュルカー
function calcStacks() {
  const count = parseInt(document.getElementById("blockCount").value, 10);
  const size = parseInt(document.getElementById("stackSize").value, 10);
  const out = document.getElementById("stackResult");
  if (isNaN(count) || count < 0) {
    out.innerText = "0 スタック + 0 個（シュルカー約 0 箱 / LC約 0 箱）";
    return;
  }
  const stacks = Math.floor(count / size);
  const rem = count % size;
  const sb = (stacks / 27).toFixed(2);
  const lc = (stacks / 54).toFixed(2);
  out.innerText = `${stacks} スタック + ${rem} 個（シュルカー約 ${sb} 箱 / LC約 ${lc} 箱）`;
}

// 計算機3：Realms湧き範囲
function calcSpawn() {
  const y = parseFloat(document.getElementById("standY").value);
  const out = document.getElementById("spawnResult");
  if (isNaN(y)) {
    out.innerText = "待機Y座標を入力すると、湧き範囲（24〜44ブロック）を計算します";
    return;
  }
  out.innerText = `湧き範囲（真下・真上目安）：Y = ${y - 44} 〜 ${y - 24} および Y = ${y + 24} 〜 ${y + 44}（24マス以内は湧き停止、44マス超は即デスポーン）`;
}

// テーブル検索
function filterToolTable(tableId, query) {
  const q = query.toLowerCase();
  const rows = document.querySelectorAll(`#${tableId} tbody tr`);
  rows.forEach(tr => {
    tr.style.display = tr.innerText.toLowerCase().includes(q) ? "" : "none";
  });
}

// 初期表示（計算系）
const initToolBox = document.getElementById("toolContent");
if (initToolBox) initToolBox.innerHTML = toolTemplates.calc;

// ==================== 便利ツール：電卓を「計算系」タブ内に統合 ====================
toolTemplates.calc += `
  <h3>4. シンプル電卓（資材・座標計算の補助に）</h3>
  <div style="max-width:320px; margin:10px auto;">
    <div class="result-box" style="margin-bottom:10px; justify-content:space-between; align-items:center; min-height:48px;">
      <span id="calcScreen" style="font-size:1.4rem; font-weight:bold; word-break:break-all;">0</span>
      <button type="button" class="btn-sub" onclick="copyText(document.getElementById('calcScreen').innerText)">コピー</button>
    </div>
    <div style="display:grid; grid-template-columns:repeat(4, 1fr); gap:6px;">
      <button type="button" class="btn-del" style="padding:12px 0;" onclick="calcKey('C')">C</button>
      <button type="button" class="btn-sub" style="padding:12px 0;" onclick="calcKey('BS')">⌫</button>
      <button type="button" class="btn-sub" style="padding:12px 0;" onclick="calcKey('/')">÷</button>
      <button type="button" class="btn-sub" style="padding:12px 0;" onclick="calcKey('*')">×</button>

      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('7')">7</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('8')">8</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('9')">9</button>
      <button type="button" class="btn-sub" style="padding:12px 0;" onclick="calcKey('-')">−</button>

      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('4')">4</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('5')">5</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('6')">6</button>
      <button type="button" class="btn-sub" style="padding:12px 0;" onclick="calcKey('+')">＋</button>

      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('1')">1</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('2')">2</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('3')">3</button>
      <button type="button" class="btn-primary" style="grid-row:span 2; font-size:1.2rem;" onclick="calcKey('=')">＝</button>

      <button type="button" class="btn-sub" style="grid-column:span 2; padding:12px 0; font-size:1.1rem;" onclick="calcKey('0')">0</button>
      <button type="button" class="btn-sub" style="padding:12px 0; font-size:1.1rem;" onclick="calcKey('.')">.</button>
    </div>
  </div>
`;

let _calcExpr = "";

function formatCalcDisplay(expr) {
  if (!expr) return "0";
  return expr.replace(/\*/g, "×").replace(/\//g, "÷");
}

function calcKey(k) {
  const scr = document.getElementById("calcScreen");
  if (!scr) return;
  if (k === "C") {
    _calcExpr = "";
    scr.innerText = "0";
    return;
  }
  if (k === "BS") {
    _calcExpr = _calcExpr.slice(0, -1);
    scr.innerText = formatCalcDisplay(_calcExpr);
    return;
  }
  if (k === "=") {
    if (!_calcExpr) return;
    try {
      const safe = _calcExpr.replace(/[^0-9+\-*/.]/g, "");
      const ans = Function('"use strict";return (' + safe + ')')();
      if (!isFinite(ans)) throw new Error();
      _calcExpr = String(Math.round(ans * 100000000) / 100000000);
      scr.innerText = _calcExpr;
    } catch (e) {
      scr.innerText = "エラー";
      _calcExpr = "";
    }
    return;
  }
  if (["+", "-", "*", "/"].includes(k) && ["+", "-", "*", "/"].includes(_calcExpr.slice(-1))) {
    _calcExpr = _calcExpr.slice(0, -1) + k;
  } else {
    _calcExpr += k;
  }
  scr.innerText = formatCalcDisplay(_calcExpr);
}

// 初期表示の「計算系」画面にも電卓を即時反映
const _refreshCalcBox = document.getElementById("toolContent");
if (_refreshCalcBox) _refreshCalcBox.innerHTML = toolTemplates.calc;

// タブ表記を「計算系（4種）」に更新
document.querySelectorAll("#toolTabs button").forEach(btn => {
  if (btn.innerText.includes("3種")) btn.innerText = btn.innerText.replace("3種", "4種");
});

// ==================== アンケート機能（運営公式枠 ＋ 誰でも作成枠 ＋ 複数選択・匿名・リミット対応） ====================
function getPollsList() {
  try {
    const arr = JSON.parse(localStorage.getItem("realms_polls") || "[]");
    return Array.isArray(arr) ? arr : [];
  } catch (e) {
    return [];
  }
}

function savePollsList(list) {
  localStorage.setItem("realms_polls", JSON.stringify(list));
  renderPollsPage();
  renderAdminPollsList();
  updatePollBadge();
}

function isPollExpiredOrFull(p) {
  if (p.closed) return true;
  if (p.deadline && Date.now() >= new Date(p.deadline).getTime()) return true;
  if (p.maxVoters && p.maxVoters > 0) {
    const uniqueVoters = new Set();
    (p.options || []).forEach(o => (o.voters || []).forEach(v => uniqueVoters.add(v)));
    if (uniqueVoters.size >= p.maxVoters) return true;
  }
  return false;
}

function createPollCommon(isOfficial) {
  const prefix = isOfficial ? "adminPoll" : "userPoll";
  const titleEl = document.getElementById(prefix + "Title");
  const title = titleEl ? titleEl.value.trim() : "";
  if (!title) {
    alert("アンケートの質問文を入力してください");
    return;
  }
  const opts = [];
  for (let i = 1; i <= 5; i++) {
    const v = document.getElementById(prefix + "Opt-" + i)?.value.trim();
    if (v) opts.push({ text: v, voters: [] });
  }
  if (opts.length < 2) {
    alert("選択肢を2つ以上入力してください");
    return;
  }

  const allowMulti = !!document.getElementById(prefix + "Multi")?.checked;
  const isAnon = !!document.getElementById(prefix + "Anon")?.checked;
  const deadlineVal = document.getElementById(prefix + "Deadline")?.value || "";
  const maxVotersVal = parseInt(document.getElementById(prefix + "MaxVoters")?.value || "0", 10) || 0;

  const author = isOfficial ? "運営" : ((typeof playerName !== "undefined" && playerName) ? playerName : "メンバー");
  const now = new Date();
  const dateStr = `${now.getMonth() + 1}/${now.getDate()}`;
  const list = getPollsList();

  list.unshift({
    id: String(Date.now()),
    isOfficial: !!isOfficial,
    title,
    author,
    date: dateStr,
    closed: false,
    allowMulti,
    isAnon,
    deadline: deadlineVal,
    maxVoters: maxVotersVal,
    options: opts
  });

  if (titleEl) titleEl.value = "";
  for (let i = 1; i <= 5; i++) {
    const el = document.getElementById(prefix + "Opt-" + i);
    if (el) el.value = "";
  }
  if (document.getElementById(prefix + "Multi")) document.getElementById(prefix + "Multi").checked = false;
  if (document.getElementById(prefix + "Anon")) document.getElementById(prefix + "Anon").checked = false;
  if (document.getElementById(prefix + "Deadline")) document.getElementById(prefix + "Deadline").value = "";
  if (document.getElementById(prefix + "MaxVoters")) document.getElementById(prefix + "MaxVoters").value = "";

  savePollsList(list);
  if (typeof showToast === "function") showToast(isOfficial ? "公式アンケートを公開しました！" : "アンケートを作成しました！");
}

function votePollOption(pollId, optIdx) {
  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "ゲスト";
  const list = getPollsList();
  const poll = list.find(p => p.id === pollId);
  if (!poll || isPollExpiredOrFull(poll)) return;

  const targetOpt = poll.options[optIdx];
  if (!targetOpt) return;
  targetOpt.voters = targetOpt.voters || [];
  const already = targetOpt.voters.includes(me);

  if (poll.allowMulti) {
    if (already) {
      targetOpt.voters = targetOpt.voters.filter(u => u !== me);
    } else {
      targetOpt.voters.push(me);
    }
  } else {
    poll.options.forEach(o => {
      o.voters = (o.voters || []).filter(u => u !== me);
    });
    if (!already) {
      targetOpt.voters.push(me);
    }
  }
  savePollsList(list);
}

function toggleClosePoll(pollId) {
  const list = getPollsList();
  const poll = list.find(p => p.id === pollId);
  if (!poll) return;
  poll.closed = !poll.closed;
  if (!poll.closed) {
    poll.deadline = "";
    poll.maxVoters = 0;
  }
  savePollsList(list);
}

function deletePoll(pollId) {
  if (!confirm("このアンケートを削除しますか？")) return;
  const list = getPollsList().filter(p => p.id !== pollId);
  savePollsList(list);
}

function buildPollCardHtml(p, me) {
  const isClosed = isPollExpiredOrFull(p);
  const totalVotes = p.options.reduce((sum, o) => sum + (o.voters?.length || 0), 0);
  const uniqueVoters = new Set();
  p.options.forEach(o => (o.voters || []).forEach(v => uniqueVoters.add(v)));

  const isAdmin = typeof isAdminDevice !== "undefined" && isAdminDevice;
  const canManage = p.isOfficial ? isAdmin : (p.author === me || isAdmin);

  const badges = [
    `<span class="tag">${isClosed ? "締切済み" : "受付中"}</span>`,
    p.allowMulti ? `<span class="tag">複数選択OK</span>` : `<span class="tag">1つ選択</span>`,
    p.isAnon ? `<span class="tag">匿名投票</span>` : ""
  ].filter(Boolean).join(" ");

  const limitInfo = [];
  if (p.deadline) {
    const d = new Date(p.deadline);
    limitInfo.push(`期限: ${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}まで`);
  }
  if (p.maxVoters > 0) {
    limitInfo.push(`上限: ${uniqueVoters.size}/${p.maxVoters}人`);
  }

  const optsHtml = p.options.map((o, idx) => {
    const voters = o.voters || [];
    const pct = totalVotes > 0 ? Math.round((voters.length / totalVotes) * 100) : 0;
    const isMine = voters.includes(me);
    return `
      <div onclick="${isClosed ? "" : `votePollOption('${p.id}', ${idx})`}" style="cursor:${isClosed ? "default" : "pointer"}; position:relative; border:1px solid ${isMine ? "var(--accent, #4caf50)" : "rgba(128,128,128,0.3)"}; border-radius:8px; padding:8px 10px; margin-bottom:6px; overflow:hidden; background:rgba(128,128,128,0.06);">
        <div style="position:absolute; top:0; left:0; bottom:0; width:${pct}%; background:${isMine ? "rgba(76, 175, 80, 0.25)" : "rgba(128, 128, 128, 0.18)"}; transition:width 0.25s; pointer-events:none;"></div>
        <div style="position:relative; display:flex; justify-content:space-between; align-items:center; gap:8px;">
          <span style="font-weight:${isMine ? "bold" : "normal"};">${isMine ? "✔ " : ""}${escapeHtml(o.text)}</span>
          <span style="font-size:0.82rem; white-space:nowrap;"><strong>${voters.length}票</strong> (${pct}%)</span>
        </div>
        ${!p.isAnon && voters.length > 0 ? `<div class="note-small" style="position:relative; margin:3px 0 0; font-size:0.72rem;">投票: ${voters.map(v => escapeHtml(v)).join(", ")}</div>` : ""}
      </div>
    `;
  }).join("");

  return `
    <div class="wish-item" style="margin-bottom:10px; padding:10px;">
      <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px; margin-bottom:8px;">
        <div>
          <div style="margin-bottom:4px;">${badges}</div>
          <strong style="font-size:0.96rem;">${escapeHtml(p.title)}</strong>
          <div class="note-small" style="margin-top:2px;">作成: ${escapeHtml(p.author)} (${escapeHtml(p.date)}) ・ 合計 ${totalVotes}票 ${limitInfo.length ? `（${limitInfo.join(" / ")}）` : ""}</div>
        </div>
        ${canManage ? `
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn-sub" onclick="toggleClosePoll('${p.id}')">${isClosed ? "再開" : "締切"}</button>
            <button type="button" class="btn-del" onclick="deletePoll('${p.id}')">削除</button>
          </div>
        ` : ""}
      </div>
      ${optsHtml}
    </div>
  `;
}

function renderPollsPage() {
  const officialBox = document.getElementById("officialPollListBox");
  const userBox = document.getElementById("userPollListBox");
  if (!officialBox || !userBox) return;

  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "ゲスト";
  const list = getPollsList();
  const officials = list.filter(p => p.isOfficial);
  const users = list.filter(p => !p.isOfficial);

  officialBox.innerHTML = officials.length === 0
    ? `<p class="note-small">現在、運営からのアンケートはありません。</p>`
    : officials.map(p => buildPollCardHtml(p, me)).join("");

  userBox.innerHTML = users.length === 0
    ? `<p class="note-small">現在、メンバー作成のアンケートはありません。上の「＋ 新規作成」から作れます！</p>`
    : users.map(p => buildPollCardHtml(p, me)).join("");
}

function renderAdminPollsList() {
  const wrap = document.getElementById("adminOfficialPollsList");
  if (!wrap) return;
  const officials = getPollsList().filter(p => p.isOfficial);
  wrap.innerHTML = officials.length === 0
    ? `<p class="note-small">作成済みの公式アンケートはありません。</p>`
    : officials.map(p => {
      const closed = isPollExpiredOrFull(p);
      return `
        <div class="wish-item" style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
          <div>
            <span class="tag">${closed ? "締切済み" : "受付中"}</span>
            <strong style="margin-left:6px;">${escapeHtml(p.title)}</strong>
          </div>
          <div style="display:flex; gap:4px;">
            <button type="button" class="btn-sub" onclick="toggleClosePoll('${p.id}')">${closed ? "再開" : "締切"}</button>
            <button type="button" class="btn-del" onclick="deletePoll('${p.id}')">削除</button>
          </div>
        </div>
      `;
    }).join("");
}

function updatePollBadge() {
  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "ゲスト";
  const list = getPollsList();
  const hasUnvoted = list.some(p => !isPollExpiredOrFull(p) && !p.options.some(o => (o.voters || []).includes(me)));
  document.getElementById("badgePoll")?.classList.toggle("show", hasUnvoted);
  document.getElementById("homeBadgePoll")?.classList.toggle("show", hasUnvoted);
}

function buildPollFormHtml(prefix, btnLabel, isOfficial) {
  return `
    <div class="form-row"><input type="text" id="${prefix}Title" placeholder="アンケートの質問文を入力" /></div>
    <div class="form-row"><input type="text" id="${prefix}Opt-1" placeholder="選択肢 1（必須）" /></div>
    <div class="form-row"><input type="text" id="${prefix}Opt-2" placeholder="選択肢 2（必須）" /></div>
    <div class="form-row"><input type="text" id="${prefix}Opt-3" placeholder="選択肢 3（任意）" /></div>
    <div class="form-row"><input type="text" id="${prefix}Opt-4" placeholder="選択肢 4（任意）" /></div>
    <div class="form-row"><input type="text" id="${prefix}Opt-5" placeholder="選択肢 5（任意）" /></div>
    <div style="display:flex; flex-wrap:wrap; gap:12px; margin:8px 0; font-size:0.85rem; align-items:center;">
      <label style="cursor:pointer; display:flex; align-items:center; gap:4px;">
        <input type="checkbox" id="${prefix}Multi" /> 複数選択OK
      </label>
      <label style="cursor:pointer; display:flex; align-items:center; gap:4px;">
        <input type="checkbox" id="${prefix}Anon" /> 匿名投票（名前を隠す）
      </label>
    </div>
    <div class="form-row" style="margin-bottom:8px;">
      <input type="datetime-local" id="${prefix}Deadline" title="自動締切日時（空欄なら無期限）" style="font-size:0.82rem;" />
      <input type="number" id="${prefix}MaxVoters" min="1" placeholder="人数上限（空欄なら無制限）" style="max-width:170px;" />
    </div>
    <button type="button" class="btn-primary" onclick="createPollCommon(${isOfficial})">${btnLabel}</button>
  `;
}

(function initPollsFeature() {
  const container = document.querySelector(".container");
  if (container && !document.getElementById("page-poll")) {
    const div = document.createElement("div");
    div.id = "page-poll";
    div.className = "page";
    div.innerHTML = `
      <button class="back-btn" onclick="goPage('home')">← ホームに戻る</button>
      <div class="card">
        <div class="card-head">
          <h2>運営からのアンケート</h2>
        </div>
        <div id="officialPollListBox"></div>
      </div>

      <div class="card" style="margin-top:12px;">
        <div class="card-head">
          <h2>みんなのアンケート（誰でも作成可能）</h2>
          <button type="button" class="btn-sub" onclick="const w=document.getElementById('userPollCreateWrap');w.style.display=w.style.display==='none'?'block':'none'">＋ 新規作成</button>
        </div>
        <div id="userPollCreateWrap" style="display:none; padding:8px 0 12px; border-bottom:1px solid rgba(128,128,128,0.2); margin-bottom:10px;">
          ${buildPollFormHtml("userPoll", "アンケートを公開する", false)}
        </div>
        <div id="userPollListBox"></div>
      </div>
    `;
    container.appendChild(div);
  }

  const sideNav = document.querySelector(".sidebar-nav");
  if (sideNav && !document.getElementById("side-poll")) {
    const btn = document.createElement("button");
    btn.id = "side-poll";
    btn.innerHTML = `<span>アンケート</span><span id="badgePoll" class="nav-badge"></span>`;
    btn.onclick = () => {
      goPage("poll");
      renderPollsPage();
    };
    sideNav.insertBefore(btn, document.getElementById("side-settings") || null);
  }

  const homeGrid = document.querySelector("#page-home .home-grid");
  if (homeGrid && !document.getElementById("homeMenuPoll")) {
    const item = document.createElement("div");
    item.id = "homeMenuPoll";
    item.className = "home-item";
    item.innerHTML = `<span class="home-item-title">アンケート</span><span id="homeBadgePoll" class="home-badge"></span>`;
    item.onclick = () => {
      goPage("poll");
      renderPollsPage();
    };
    homeGrid.appendChild(item);
  }

  const adminPage = document.getElementById("page-admin");
  const adminCard = document.querySelector("#page-admin .card");
  if (adminPage && adminCard && !document.getElementById("adminPollTitle")) {
    const h3 = document.createElement("h3");
    h3.dataset.acc = "1";
    h3.innerText = "公式アンケートの作成・管理（運営枠）";
    h3.style.cssText = "cursor:pointer;padding:12px 10px;margin:6px 0 0;background:rgba(128,128,128,0.12);border-radius:8px;display:flex;justify-content:space-between;align-items:center;";
    const sp = document.createElement("span");
    sp.innerText = "▼";
    h3.appendChild(sp);

    const wrap = document.createElement("div");
    wrap.style.cssText = "display:none;padding:10px 0 14px;border-bottom:1px solid rgba(128,128,128,0.25);";
    wrap.innerHTML = `
      <p class="note-small" style="margin-bottom:8px;">複数選択・匿名投票・期限日時・投票人数上限を設定して公式アンケートを作成できます。</p>
      ${buildPollFormHtml("adminPoll", "公式アンケートを公開", true)}
      <div id="adminOfficialPollsList" style="margin-top:12px;"></div>
    `;
    h3.onclick = () => {
      const isOpen = wrap.style.display === "block";
      wrap.style.display = isOpen ? "none" : "block";
      sp.innerText = isOpen ? "▼" : "▲";
    };
    adminCard.append(h3, wrap);
    renderAdminPollsList();
  }

  renderPollsPage();
  updatePollBadge();
  setInterval(() => {
    if (typeof currentPage !== "undefined" && currentPage === "poll") renderPollsPage();
    updatePollBadge();
  }, 4000);
})();
// ==================== サイト内横断検索（安全ガード付き確定版） ====================
function runPortalGlobalSearch(rawQuery) {
  const resBox = document.getElementById("portalGlobalSearchResults");
  const clearBtn = document.getElementById("portalGlobalSearchClear");
  if (!resBox) return;

  const q = String(rawQuery || "").trim().toLowerCase();
  if (clearBtn) clearBtn.style.display = q ? "inline-block" : "none";

  if (!q) {
    resBox.style.display = "none";
    resBox.innerHTML = "";
    return;
  }

  const hits = new Array();

  try {
    const cList = JSON.parse(localStorage.getItem("realms_coords") || "[]");
    cList.forEach(c => {
      if (`${c.world || ""} ${c.name || ""} ${c.pos || ""}`.toLowerCase().includes(q)) {
        hits.push({ cat: "座標共有", title: `[${c.world}] ${c.name}`, sub: c.pos, page: "coord", copyVal: c.pos });
      }
    });
  } catch (e) {}

  try {
    const wList = JSON.parse(localStorage.getItem("realms_wishes") || "[]");
    wList.forEach(w => {
      const postsTxt = (w.posts || new Array()).map(p => `${p.user || ""} ${p.text || ""}`).join(" ");
      if (`${w.title || ""} ${w.desc || ""} ${w.author || ""} ${postsTxt}`.toLowerCase().includes(q)) {
        hits.push({ cat: "やりたいこと", title: w.title, sub: w.desc ? w.desc.slice(0, 40) : `提案: ${w.author || ""}`, page: "wish", wishId: w.id });
      }
    });
  } catch (e) {}

  try {
    const qList = JSON.parse(localStorage.getItem("realms_questions") || "[]");
    qList.forEach(item => {
      const ansTxt = (item.answers || new Array()).map(a => `${a.author || ""} ${a.body || ""}`).join(" ");
      if (`${item.body || ""} ${item.author || ""} ${ansTxt}`.toLowerCase().includes(q)) {
        hits.push({ cat: "質問掲示板", title: (item.body || "").slice(0, 40), sub: item.solved ? "解決済み" : "回答募集中", page: "qa" });
      }
    });
  } catch (e) {}

  try {
    const nList = JSON.parse(localStorage.getItem("realms_notices") || "[]");
    nList.forEach(n => {
      if (`${n.date || ""} ${n.text || ""}`.toLowerCase().includes(q)) {
        hits.push({ cat: "お知らせ", title: (n.text || "").slice(0, 40), sub: n.date || "", page: "news" });
      }
    });
  } catch (e) {}

  try {
    const chatList = JSON.parse(localStorage.getItem("realms_chats") || "[]");
    chatList.forEach(c => {
      if (c.to && c.to !== "ALL") return;
      if (`${c.user || ""} ${c.text || ""}`.toLowerCase().includes(q)) {
        hits.push({ cat: "全体チャット", title: `${c.user}: ${(c.text || "").slice(0, 38)}`, sub: c.time || "", page: "chat" });
      }
    });
  } catch (e) {}

  try {
    const pList = JSON.parse(localStorage.getItem("realms_polls") || "[]");
    pList.forEach(p => {
      const optTxt = (p.options || new Array()).map(o => o.text || o).join(" ");
      if (`${p.title || ""} ${optTxt}`.toLowerCase().includes(q)) {
        hits.push({ cat: "アンケート", title: p.title, sub: `作成: ${p.author || "運営"}`, page: "poll" });
      }
    });
  } catch (e) {}

  resBox.style.display = "block";
  if (hits.length === 0) {
    resBox.innerHTML = `<p class="note-small" style="margin:4px 0;">一致する情報は見つかりませんでした。</p>`;
    return;
  }

  resBox.innerHTML = hits.slice(0, 15).map(h => `
    <div class="wish-item" onclick="jumpFromGlobalSearch('${h.page}', '${h.wishId || ""}')" style="cursor:pointer;padding:8px 10px;margin-bottom:5px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
      <div style="overflow:hidden;">
        <div style="font-size:0.72rem;opacity:0.75;">${escapeHtml(h.cat)}</div>
        <div style="font-weight:bold;font-size:0.88rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(h.title)}</div>
        ${h.sub ? `<div class="note-small" style="margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(h.sub)}</div>` : ""}
      </div>
      ${h.copyVal
        ? `<button type="button" class="btn-sub" style="white-space:nowrap;font-size:0.75rem;" data-copy="${escapeHtml(h.copyVal)}" onclick="event.stopPropagation();copyText(this.dataset.copy)">コピー</button>`
        : `<span class="note-small" style="margin:0;white-space:nowrap;">開く</span>`}
    </div>
  `).join("");
}

function jumpFromGlobalSearch(page, wishId) {
  if (typeof goPage === "function") goPage(page);
  if (page === "wish" && wishId && typeof openWishThread === "function") {
    setTimeout(() => openWishThread(wishId), 60);
  }
}

function clearPortalGlobalSearch() {
  const inp = document.getElementById("portalGlobalSearchInput");
  if (inp) inp.value = "";
  runPortalGlobalSearch("");
}

(function initPortalGlobalSearchAndHeader() {
  const homePage = document.getElementById("page-home");
  if (homePage && !document.getElementById("portalGlobalSearchCard")) {
    const card = document.createElement("div");
    card.id = "portalGlobalSearchCard";
    card.className = "card";
    card.style.cssText = "padding:10px 12px;margin-bottom:12px;";
    card.innerHTML = `
      <div class="form-row" style="margin-bottom:0;align-items:center;">
        <input type="text" id="portalGlobalSearchInput" placeholder="サイト内を一括検索（座標・企画・Q&A・お知らせ・チャット）" oninput="runPortalGlobalSearch(this.value)" style="font-size:0.86rem;" />
        <button type="button" id="portalGlobalSearchClear" class="btn-sub" style="display:none;white-space:nowrap;" onclick="clearPortalGlobalSearch()">クリア</button>
      </div>
      <div id="portalGlobalSearchResults" style="display:none;margin-top:8px;max-height:300px;overflow-y:auto;"></div>
    `;
    const homeGrid = homePage.querySelector(".home-grid");
    if (homeGrid && homeGrid.parentElement) homeGrid.parentElement.insertBefore(card, homeGrid);
    else homePage.insertBefore(card, homePage.firstChild);
  }

  const themeBtn = document.querySelector('[onclick*="toggleTheme"]');
  if (themeBtn) {
    themeBtn.innerHTML = `<span style="display:block;font-size:0.76rem;font-weight:bold;line-height:1.15;">白 / 黒</span><span style="display:block;font-size:0.66rem;line-height:1.15;opacity:0.9;">切り替え</span>`;
    themeBtn.style.cssText += ";padding:4px 8px;min-width:54px;text-align:center;flex-shrink:0;white-space:nowrap;";
  }
  const headerEl = document.querySelector("header, .header, .top-bar");
  if (headerEl) {
    headerEl.style.gap = "6px";
    const titleEl = headerEl.querySelector("h1, .header-title, .brand-title, span");
    if (titleEl && titleEl.innerText.includes("Realms")) {
      titleEl.style.cssText += ";font-size:clamp(0.95rem, 4.2vw, 1.25rem);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;";
    }
  }

  if (!document.getElementById("portalMotionStyle")) {
    const style = document.createElement("style");
    style.id = "portalMotionStyle";
    style.textContent = `
      @keyframes portalPageEnter { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
      .page.active { animation: portalPageEnter 0.22s ease both; }
      .card { box-shadow: 0 6px 18px rgba(0,0,0,0.14), inset 0 1px 0 rgba(255,255,255,0.08); border: 1px solid rgba(128,128,128,0.22); }
      .home-item, .wish-item, .qa-item, .event-item, .sched-item, .member-card { box-shadow: 0 3px 10px rgba(0,0,0,0.10); transition: transform 0.14s ease; }
      .home-item:active, .btn-primary:active, .btn-sub:active, .btn-del:active, .vote-btn:active, .chip:active { transform: scale(0.96); }
    `;
    document.head.appendChild(style);
  }
})();

// ==================== カスタムバッジ（7ジャンル×鉱石ランク・レート制） ====================
const BADGE_CATEGORIES = [
  { id: "mine", icon: "⛏️", label: "採掘" },
  { id: "build", icon: "🏠", label: "建築" },
  { id: "land", icon: "🧱", label: "整地" },
  { id: "pvp", icon: "⚔️", label: "PvP・討伐" },
  { id: "farm", icon: "🌾", label: "農業" },
  { id: "adv", icon: "🧭", label: "冒険開拓" },
  { id: "legend", icon: "👑", label: "王冠レジェンド" }
];

const BADGE_TIERS = [
  { id: "coal1", label: "石炭 1", color: "#757575", bg: "rgba(117,117,117,0.22)" },
  { id: "coal2", label: "石炭 2", color: "#757575", bg: "rgba(117,117,117,0.22)" },
  { id: "coal3", label: "石炭 3", color: "#757575", bg: "rgba(117,117,117,0.22)" },
  { id: "copper1", label: "銅 1", color: "#d97736", bg: "rgba(217,119,54,0.22)" },
  { id: "copper2", label: "銅 2", color: "#d97736", bg: "rgba(217,119,54,0.22)" },
  { id: "copper3", label: "銅 3", color: "#d97736", bg: "rgba(217,119,54,0.22)" },
  { id: "iron1", label: "鉄 1", color: "#cfd8dc", bg: "rgba(207,216,220,0.22)" },
  { id: "iron2", label: "鉄 2", color: "#cfd8dc", bg: "rgba(207,216,220,0.22)" },
  { id: "iron3", label: "鉄 3", color: "#cfd8dc", bg: "rgba(207,216,220,0.22)" },
  { id: "gold1", label: "金 1", color: "#ffd54f", bg: "rgba(255,213,79,0.22)" },
  { id: "gold2", label: "金 2", color: "#ffd54f", bg: "rgba(255,213,79,0.22)" },
  { id: "gold3", label: "金 3", color: "#ffd54f", bg: "rgba(255,213,79,0.22)" },
  { id: "rs1", label: "レッドストーン 1", color: "#ff5252", bg: "rgba(255,82,82,0.22)" },
  { id: "rs2", label: "レッドストーン 2", color: "#ff5252", bg: "rgba(255,82,82,0.22)" },
  { id: "rs3", label: "レッドストーン 3", color: "#ff5252", bg: "rgba(255,82,82,0.22)" },
  { id: "lapis1", label: "ラピスラズリ 1", color: "#448aff", bg: "rgba(68,138,255,0.22)" },
  { id: "lapis2", label: "ラピスラズリ 2", color: "#448aff", bg: "rgba(68,138,255,0.22)" },
  { id: "lapis3", label: "ラピスラズリ 3", color: "#448aff", bg: "rgba(68,138,255,0.22)" },
  { id: "lapis4", label: "ラピスラズリ 4", color: "#448aff", bg: "rgba(68,138,255,0.22)" },
  { id: "lapis5", label: "ラピスラズリ 5", color: "#448aff", bg: "rgba(68,138,255,0.22)" },
  { id: "dia1", label: "ダイヤ 1", color: "#00e5ff", bg: "rgba(0,229,255,0.22)" },
  { id: "dia2", label: "ダイヤ 2", color: "#00e5ff", bg: "rgba(0,229,255,0.22)" },
  { id: "dia3", label: "ダイヤ 3", color: "#00e5ff", bg: "rgba(0,229,255,0.22)" },
  { id: "dia4", label: "ダイヤ 4", color: "#00e5ff", bg: "rgba(0,229,255,0.22)" },
  { id: "dia5", label: "ダイヤ 5", color: "#00e5ff", bg: "rgba(0,229,255,0.22)" },
  { id: "netherite", label: "ネザライト", color: "#ce93d8", bg: "rgba(156,39,176,0.28)" }
];

let isMinecraftUI = localStorage.getItem("realms_mc_ui") === "on";
let myMcBadge = localStorage.getItem("realms_mc_badge") || "none";
let _mapWorldFilter = "現世";

function getGrantedBadges() {
  try {
    const arr = JSON.parse(localStorage.getItem("realms_custom_badges") || "[]");
    return Array.isArray(arr) ? arr : new Array();
  } catch (e) { return new Array(); }
}

function saveGrantedBadges(list) {
  localStorage.setItem("realms_custom_badges", JSON.stringify(list));
  renderAdminBadgeManager();
  renderMyBadgeSelector();
  renderMcXpBar();
}

function formatBadgeText(b) {
  if (!b) return "";
  const tierTxt = b.tierId === "netherite" ? `ネザライト [レート ${b.rate || 1000}]` : (b.tierLabel || "");
  return `${b.icon} ${b.title}（${tierTxt}）`;
}

function getMyEquippedBadgeObj() {
  if (!myMcBadge || myMcBadge === "none") return null;
  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "";
  return getGrantedBadges().find(b => b.id === myMcBadge && b.holder === me) || null;
}

function adminCreateAndGrantBadge() {
  const catId = document.getElementById("adminBadgeCat")?.value || "mine";
  const tierId = document.getElementById("adminBadgeTier")?.value || "coal1";
  const rateVal = parseInt(document.getElementById("adminBadgeRate")?.value || "1000", 10) || 1000;
  const title = document.getElementById("adminBadgeTitle")?.value.trim() || "";
  const selMember = document.getElementById("adminBadgeMemberSel")?.value || "";
  const customMember = document.getElementById("adminBadgeMemberInp")?.value.trim() || "";
  const holder = customMember || selMember;

  if (!title) { alert("バッジ・称号名を入力してください（例：ブランチマイニング王、第1回PvP優勝）"); return; }
  if (!holder) { alert("授与するメンバーを選択または入力してください"); return; }

  const cat = BADGE_CATEGORIES.find(c => c.id === catId) || BADGE_CATEGORIES[0];
  const tier = BADGE_TIERS.find(t => t.id === tierId) || BADGE_TIERS[0];
  const now = new Date();
  const list = getGrantedBadges();

  list.unshift({
    id: "bdg-" + Date.now(),
    catId: cat.id,
    catLabel: cat.label,
    icon: cat.icon,
    tierId: tier.id,
    tierLabel: tier.label,
    tierColor: tier.color,
    tierBg: tier.bg,
    rate: tier.id === "netherite" ? rateVal : null,
    title,
    holder,
    date: `${now.getMonth() + 1}/${now.getDate()}`
  });

  document.getElementById("adminBadgeTitle").value = "";
  if (document.getElementById("adminBadgeMemberInp")) document.getElementById("adminBadgeMemberInp").value = "";
  saveGrantedBadges(list);
  if (typeof showToast === "function") showToast(`${holder}さんにバッジを授与しました！`);
}

function adminUpdateBadgeRate(id) {
  const inp = document.getElementById("bdgRateInp-" + id);
  const newRate = parseInt(inp ? inp.value : "1000", 10);
  if (isNaN(newRate)) return;
  const list = getGrantedBadges();
  const b = list.find(x => x.id === id);
  if (!b) return;
  b.rate = newRate;
  saveGrantedBadges(list);
  if (typeof showToast === "function") showToast(`レートを ${newRate} に更新しました`);
}

function adminRevokeBadge(id) {
  if (!confirm("このバッジの授与を取り消しますか？")) return;
  saveGrantedBadges(getGrantedBadges().filter(b => b.id !== id));
}

function selectMyMcBadge(badgeId) {
  myMcBadge = badgeId;
  localStorage.setItem("realms_mc_badge", badgeId);
  renderMyBadgeSelector();
  renderMcXpBar();
  const sEl = document.getElementById("sidebarPlayerInfo");
  if (sEl && typeof playerName !== "undefined") {
    const bObj = getMyEquippedBadgeObj();
    sEl.innerText = `ログイン中: ${bObj ? `[${formatBadgeText(bObj)}] ` : ""}${playerName || "ゲスト"}`;
  }
  if (typeof showToast === "function") showToast("装着バッジを変更しました！");
}
function renderAdminBadgeManager() {
  const wrap = document.getElementById("adminBadgeManagerBox");
  if (!wrap) return;
  const list = getGrantedBadges();

  const sel = document.getElementById("adminBadgeMemberSel");
  if (sel && typeof members !== "undefined" && Array.isArray(members)) {
    const curVal = sel.value;
    sel.innerHTML = `<option value="">-- メンバーを選択 --</option>` + members.map(m => `<option value="${escapeHtml(m.name)}">${escapeHtml(m.name)}</option>`).join("");
    if (curVal) sel.value = curVal;
  }

  wrap.innerHTML = list.length === 0
    ? `<p class="note-small">まだ授与された特別バッジはありません。</p>`
    : list.map(b => `
      <div class="wish-item" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px;padding:8px 10px;flex-wrap:wrap;">
        <div>
          <span class="tag" style="background:${b.tierBg || "rgba(128,128,128,0.2)"};border:1px solid ${b.tierColor || "#888"};">${escapeHtml(b.icon)} ${escapeHtml(b.catLabel)} / ${escapeHtml(b.tierLabel)}</span>
          <strong style="margin-left:4px;">${escapeHtml(b.title)}</strong>
          <div class="note-small" style="margin:3px 0 0;">授与先: <strong>${escapeHtml(b.holder)}</strong> (${escapeHtml(b.date)})</div>
        </div>
        <div style="display:flex;gap:4px;align-items:center;">
          ${b.tierId === "netherite" ? `
            <input type="number" id="bdgRateInp-${b.id}" value="${b.rate || 1000}" style="width:76px;padding:4px 6px;font-size:0.8rem;" />
            <button type="button" class="btn-sub" style="padding:4px 8px;font-size:0.76rem;" onclick="adminUpdateBadgeRate('${b.id}')">レート更新</button>
          ` : ""}
          <button type="button" class="btn-del" onclick="adminRevokeBadge('${b.id}')">取消</button>
        </div>
      </div>
    `).join("");
}

function renderMyBadgeSelector() {
  const wrap = document.getElementById("myGrantedBadgesContainer");
  if (!wrap) return;
  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "ゲスト";
  const mine = getGrantedBadges().filter(b => b.holder === me);

  if (mine.length === 0) {
    wrap.innerHTML = `<p class="note-small">現在持っている特別バッジはありません（イベント優勝やギネス記録で管理者から授与されます）。</p>`;
    return;
  }

  wrap.innerHTML = `
    <div class="chip-group">
      <div class="chip${myMcBadge === "none" ? " selected" : ""}" onclick="selectMyMcBadge('none')">なし</div>
      ${mine.map(b => `
        <div class="chip${myMcBadge === b.id ? " selected" : ""}" style="border-color:${b.tierColor || "#888"};" onclick="selectMyMcBadge('${b.id}')">${escapeHtml(formatBadgeText(b))}</div>
      `).join("")}
    </div>
  `;
}

function getPortalXp() {
  return parseInt(localStorage.getItem("realms_portal_xp") || "15", 10);
}

function addPortalXp(amount = 10) {
  const prevXp = getPortalXp();
  const prevLv = Math.floor(prevXp / 100) + 1;
  const nextXp = prevXp + amount;
  const nextLv = Math.floor(nextXp / 100) + 1;
  localStorage.setItem("realms_portal_xp", String(nextXp));
  renderMcXpBar();
  if (nextLv > prevLv && typeof showToast === "function") {
    showToast(`レベルアップ！ Lv.${nextLv} になりました！`);
  }
}

function renderMcXpBar() {
  const barWrap = document.getElementById("mcXpBarContainer");
  if (!barWrap) return;
  barWrap.style.display = isMinecraftUI ? "block" : "none";
  if (!isMinecraftUI) return;
  const xp = getPortalXp();
  const lv = Math.floor(xp / 100) + 1;
  const pct = xp % 100;
  const bObj = getMyEquippedBadgeObj();
  const name = (typeof playerName !== "undefined" && playerName) ? playerName : "ゲスト";
  barWrap.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;margin-bottom:3px;flex-wrap:wrap;gap:4px;">
      <span><strong>${escapeHtml(name)}</strong> ${bObj ? `<span class="tag" style="margin-left:4px;background:${bObj.tierBg};border:1px solid ${bObj.tierColor};">${escapeHtml(formatBadgeText(bObj))}</span>` : ""}</span>
      <span style="color:#7cfc00;font-weight:bold;">Lv.${lv} (${pct}/100 XP)</span>
    </div>
    <div style="height:8px;background:#1b1b1b;border:2px solid #3c3c3c;border-radius:2px;overflow:hidden;">
      <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#4caf50,#8bc34a);"></div>
    </div>
  `;
}

function toggleMinecraftUI() {
  isMinecraftUI = !isMinecraftUI;
  localStorage.setItem("realms_mc_ui", isMinecraftUI ? "on" : "off");
  applyMinecraftUIState();
  if (typeof showToast === "function") showToast(isMinecraftUI ? "マイクラ風UIに切り替えました！" : "通常UIに戻しました");
}

function applyMinecraftUIState() {
  document.body.classList.toggle("mc-theme", isMinecraftUI);
  const btn = document.getElementById("btnToggleMcUi");
  if (btn) btn.innerText = `UIテーマ切替：現在 ${isMinecraftUI ? "マイクラ風UI" : "通常UI"}`;
  renderMcXpBar();
}

function triggerNetherPortalFlash() {
  if (!isMinecraftUI) return;
  let overlay = document.getElementById("netherPortalOverlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "netherPortalOverlay";
    overlay.style.cssText = "position:fixed;inset:0;pointer-events:none;z-index:9998;opacity:0;background:radial-gradient(circle, rgba(168,85,247,0.35) 0%, rgba(88,28,135,0.65) 100%);transition:opacity 0.22s ease;";
    document.body.appendChild(overlay);
  }
  overlay.style.opacity = "1";
  setTimeout(() => { overlay.style.opacity = "0"; }, 220);
}

function setCoordMapWorld(w) { _mapWorldFilter = w; renderCoordMiniMap(); }

function renderCoordMiniMap() {
  const box = document.getElementById("coordMiniMapBox");
  if (!box) return;
  let list = new Array();
  try { list = JSON.parse(localStorage.getItem("realms_coords") || "[]"); } catch (e) {}
  const points = new Array();
  list.forEach(c => {
    if (c.world !== _mapWorldFilter) return;
    const m = String(c.pos || "").match(/X\s*[:：]?\s*(-?\d+).*?Z\s*[:：]?\s*(-?\d+)/i);
    if (m) points.push({ name: c.name, pos: c.pos, x: parseInt(m[1], 10), z: parseInt(m[2], 10) });
  });
  const maxRange = Math.max(500, ...points.map(p => Math.max(Math.abs(p.x), Math.abs(p.z))) * 1.15);
  const pinsHtml = points.map(p => {
    const leftPct = 50 + (p.x / maxRange) * 44;
    const topPct = 50 + (p.z / maxRange) * 44;
    return `<div data-copy="${escapeHtml(p.pos)}" onclick="copyText(this.dataset.copy)" style="position:absolute;left:${leftPct}%;top:${topPct}%;transform:translate(-50%,-50%);cursor:pointer;text-align:center;z-index:2;"><div style="width:10px;height:10px;background:#ff3b30;border:2px solid #fff;border-radius:50%;margin:0 auto;"></div><span style="display:inline-block;background:rgba(0,0,0,0.75);color:#fff;font-size:0.65rem;padding:1px 4px;border-radius:3px;white-space:nowrap;">${escapeHtml(p.name)}</span></div>`;
  }).join("");
  box.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
      <strong style="font-size:0.88rem;">座標ミニマップ（ピンをタップでコピー）</strong>
      <div style="display:flex;gap:4px;">${["現世", "ネザー", "エンド"].map(w => `<button type="button" class="${_mapWorldFilter === w ? "btn-primary" : "btn-sub"}" style="padding:3px 8px;font-size:0.75rem;" onclick="setCoordMapWorld('${w}')">${w}</button>`).join("")}</div>
    </div>
    <div style="position:relative;height:200px;border-radius:8px;overflow:hidden;border:2px solid #8b7355;background-color:#d8c39e;background-image:linear-gradient(rgba(139,115,85,0.22) 1px, transparent 1px),linear-gradient(90deg, rgba(139,115,85,0.22) 1px, transparent 1px);background-size:20px 20px;">
      <div style="position:absolute;left:50%;top:0;bottom:0;width:1px;background:rgba(139,115,85,0.5);"></div>
      <div style="position:absolute;top:50%;left:0;right:0;height:1px;background:rgba(139,115,85,0.5);"></div>
      <span style="position:absolute;left:51%;top:51%;font-size:0.62rem;color:#5c4931;font-weight:bold;">(0,0)</span>
      ${pinsHtml}
      ${points.length === 0 ? `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#5c4931;font-size:0.8rem;">このワールドの座標ピンはまだありません</div>` : ""}
    </div>
  `;
}
// ==================== 運営管理メニュー切替システム（アコーディオン廃止） ＆ 初期マウント ====================
let _adminMenuSections = new Array();
let _activeAdminTabIdx = 0;

function selectAdminMenuTab(idx) {
  _activeAdminTabIdx = idx;
  _adminMenuSections.forEach((sec, i) => {
    const isSel = i === idx;
    if (sec.btn) {
      sec.btn.className = isSel ? "btn-primary" : "btn-sub";
      sec.btn.style.fontWeight = isSel ? "bold" : "normal";
    }
    if (sec.panel) {
      sec.panel.style.display = isSel ? "block" : "none";
    }
  });
  if (typeof renderAdminBadgeManager === "function") renderAdminBadgeManager();
  if (typeof renderAdminRoomLinkInputs === "function") renderAdminRoomLinkInputs();
}

function buildAdminTabMenuUI() {
  const adminCard = document.querySelector("#page-admin .card");
  if (!adminCard) return;

  // 既存のアコーディオン見出し（h3）とその中身を収集してメニュータブに変換
  const headings = Array.from(adminCard.querySelectorAll("h3"));
  if (headings.length === 0) return;

  let navGrid = document.getElementById("adminMenuTabGrid");
  if (!navGrid) {
    navGrid = document.createElement("div");
    navGrid.id = "adminMenuTabGrid";
    navGrid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(135px,1fr));gap:6px;padding:8px 0 12px;border-bottom:1px solid rgba(128,128,128,0.28);margin-bottom:12px;";
    const firstH3 = headings[0];
    adminCard.insertBefore(navGrid, firstH3);
  }

  navGrid.innerHTML = "";
  _adminMenuSections = new Array();

  headings.forEach((h3, idx) => {
    // 見出しテキストから矢印（▼/▲）を除去して綺麗なメニュー名にする
    const rawTitle = h3.innerText.replace(/[▼▲]/g, "").trim();
    const shortTitle = rawTitle
      .replace("（複数追加・全員共有）", "")
      .replace("（運営枠）", "")
      .replace("（イベント優勝・ギネス記録）", "")
      .replace("（Discord設定）", "");

    // h3 の直後にあるコンテンツパネルを取得（または生成）
    let panel = h3.nextElementSibling;
    if (!panel || panel.tagName === "H3") {
      panel = document.createElement("div");
      h3.after(panel);
    }

    // 見出し自体は非表示にし、上部のメニューボタンで切り替える
    h3.style.display = "none";
    h3.onclick = null;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = idx === _activeAdminTabIdx ? "btn-primary" : "btn-sub";
    btn.style.cssText = "padding:8px 6px;font-size:0.78rem;text-align:center;line-height:1.25;";
    btn.innerText = shortTitle;
    btn.onclick = () => selectAdminMenuTab(idx);

    navGrid.appendChild(btn);
    _adminMenuSections.push({ btn, panel, title: shortTitle });
  });

  selectAdminMenuTab(Math.min(_activeAdminTabIdx, _adminMenuSections.length - 1));
}

(function initAdminTabsAndPlayPack() {
  // 1. マイクラ風UI専用CSS
  if (!document.getElementById("mcThemeStyle")) {
    const st = document.createElement("style");
    st.id = "mcThemeStyle";
    st.textContent = `body.mc-theme { background-color: #1d1f1d; background-image: radial-gradient(rgba(76,175,80,0.08) 1px, transparent 0); background-size: 16px 16px; } body.mc-theme.light { background-color: #e8efe6; } body.mc-theme .card { border: 2px solid #555 !important; border-radius: 4px !important; box-shadow: inset 2px 2px 0 rgba(255,255,255,0.12), inset -2px -2px 0 rgba(0,0,0,0.35), 0 4px 0 rgba(0,0,0,0.25) !important; } body.mc-theme .home-item { border: 2px solid #5b8731 !important; border-radius: 4px !important; box-shadow: inset 2px 2px 0 rgba(255,255,255,0.15), 0 3px 0 #2d4716 !important; } body.mc-theme .btn-primary { background: #4caf50 !important; border: 2px solid #2e7d32 !important; border-radius: 3px !important; }`;
    document.head.appendChild(st);
  }

  // 2. ホーム上部に経験値バー枠
  const homePage = document.getElementById("page-home");
  if (homePage && !document.getElementById("mcXpBarContainer")) {
    const xpDiv = document.createElement("div");
    xpDiv.id = "mcXpBarContainer";
    xpDiv.className = "card";
    xpDiv.style.cssText = "padding:8px 12px;margin-bottom:10px;display:none;";
    homePage.insertBefore(xpDiv, homePage.firstChild);
  }

  // 3. 座標共有ページにミニマップ枠
  const coordCard = document.querySelector("#page-coord .card");
  if (coordCard && !document.getElementById("coordMiniMapBox")) {
    const mapDiv = document.createElement("div");
    mapDiv.id = "coordMiniMapBox";
    mapDiv.style.cssText = "margin-bottom:12px;";
    const tbl = coordCard.querySelector("table, .table-wrap, #coordBody");
    if (tbl && tbl.parentElement) tbl.parentElement.insertBefore(mapDiv, tbl);
    else coordCard.appendChild(mapDiv);
  }

  // 4. 運営管理画面に「特別バッジ作成・授与」セクションを追加してメニュータブ化
  const adminCard = document.querySelector("#page-admin .card");
  if (adminCard && !document.getElementById("adminBadgeTitle")) {
    const h3 = document.createElement("h3");
    h3.dataset.acc = "1";
    h3.innerText = "特別バッジ作成・授与";
    const wrap = document.createElement("div");
    wrap.style.cssText = "padding:6px 0 12px;";
    wrap.innerHTML = `
      <p class="note-small" style="margin-bottom:6px;">ジャンル・クラス（石炭1〜ダイヤ5・ネザライトレート）・称号名を選んでメンバーに授与できます。</p>
      <div class="form-row" style="margin-bottom:6px;">
        <select id="adminBadgeCat" style="max-width:155px;">
          ${BADGE_CATEGORIES.map(c => `<option value="${c.id}">${c.icon} ${c.label}</option>`).join("")}
        </select>
        <select id="adminBadgeTier" style="max-width:160px;" onchange="document.getElementById('adminBadgeRate').style.display=this.value==='netherite'?'inline-block':'none'">
          ${BADGE_TIERS.map(t => `<option value="${t.id}">${t.label}</option>`).join("")}
        </select>
        <input type="number" id="adminBadgeRate" value="1000" placeholder="初期レート(1000)" style="display:none;max-width:120px;" />
      </div>
      <div class="form-row" style="margin-bottom:6px;">
        <input type="text" id="adminBadgeTitle" placeholder="バッジ・称号名（例：第1回PvP優勝、最深部ギネス）" />
      </div>
      <div class="form-row" style="margin-bottom:10px;">
        <select id="adminBadgeMemberSel" style="max-width:160px;"><option value="">-- メンバーを選択 --</option></select>
        <input type="text" id="adminBadgeMemberInp" placeholder="またはメンバー名を直接入力" />
        <button type="button" class="btn-primary" onclick="adminCreateAndGrantBadge()">作成して授与</button>
      </div>
      <div id="adminBadgeManagerBox"></div>
    `;
    adminCard.append(h3, wrap);
    renderAdminBadgeManager();
  }

  // 5. 個人設定画面に「マイクラ風UI切替」と「授与された特別バッジ装着」を追加
  const settingsCard = document.querySelector("#page-settings .card");
  if (settingsCard && !document.getElementById("myGrantedBadgesContainer")) {
    const h3 = document.createElement("h3");
    h3.innerText = "マイクラ風UI ＆ 授与された特別バッジ装着";
    const row = document.createElement("div");
    row.className = "form-row";
    row.innerHTML = `<button type="button" id="btnToggleMcUi" class="btn-primary" onclick="toggleMinecraftUI()"></button>`;
    const box = document.createElement("div");
    box.id = "myGrantedBadgesContainer";
    box.style.marginBottom = "10px";
    settingsCard.append(h3, row, box);
    renderMyBadgeSelector();
  }

  // 6. 運営管理を開いたときにもメニュータブを再構築
  const _origOpenAdmin = window.openAdminPage;
  if (typeof _origOpenAdmin === "function") {
    window.openAdminPage = function(...args) {
      _origOpenAdmin.apply(this, args);
      buildAdminTabMenuUI();
      renderAdminBadgeManager();
    };
  }
  buildAdminTabMenuUI();

  // 7. ページ遷移時のネザーゲート演出＆XP付与フック
  const _origGoPage = window.goPage;
  if (typeof _origGoPage === "function") {
    window.goPage = function(page, ...args) {
      triggerNetherPortalFlash();
      _origGoPage.call(this, page, ...args);
      if (page === "coord") renderCoordMiniMap();
      if (page === "settings") renderMyBadgeSelector();
      if (page === "admin") buildAdminTabMenuUI();
    };
  }
  ["sendChat", "addCoord", "addWish", "sendWishPost", "addQuestion"].forEach(fnName => {
    const orig = window[fnName];
    if (typeof orig === "function") {
      window[fnName] = function(...args) {
        const res = orig.apply(this, args);
        addPortalXp(10);
        if (fnName === "addCoord") renderCoordMiniMap();
        return res;
      };
    }
  });

  applyMinecraftUIState();
  renderCoordMiniMap();
})();

// ==================== 経験値バー（ノーマルUI統合・バッジ非表示版） ＆ バッジ視認性強化 ====================
let showXpBarSetting = localStorage.getItem("realms_show_xp_bar") !== "off";

function toggleXpBarVisibility() {
  showXpBarSetting = !showXpBarSetting;
  localStorage.setItem("realms_show_xp_bar", showXpBarSetting ? "on" : "off");
  const btn = document.getElementById("btnToggleXpBar");
  if (btn) btn.innerText = `経験値バー表示：現在 ${showXpBarSetting ? "ON（表示）" : "OFF（非表示）"}`;
  if (typeof renderMcXpBar === "function") renderMcXpBar();
  if (typeof showToast === "function") showToast(showXpBarSetting ? "経験値バーを表示しました" : "経験値バーを非表示にしました");
}

function getBadgeVisualStyle(tierId) {
  const id = String(tierId || "");
  if (id.startsWith("coal")) return "background:#1f2328;color:#ffffff;border:1.5px solid #57606a;font-weight:bold;text-shadow:0 1px 1px rgba(0,0,0,0.6);";
  if (id.startsWith("copper")) return "background:#d96b27;color:#ffffff;border:1.5px solid #f59e0b;font-weight:bold;text-shadow:0 1px 1px rgba(0,0,0,0.45);";
  if (id.startsWith("iron")) return "background:#e2e8f0;color:#1e293b;border:1.5px solid #94a3b8;font-weight:bold;";
  if (id.startsWith("gold")) return "background:#facc15;color:#1c1917;border:1.5px solid #ca8a04;font-weight:bold;";
  if (id.startsWith("rs")) return "background:#dc2626;color:#ffffff;border:1.5px solid #f87171;font-weight:bold;text-shadow:0 1px 1px rgba(0,0,0,0.45);";
  if (id.startsWith("lapis")) return "background:#2563eb;color:#ffffff;border:1.5px solid #60a5fa;font-weight:bold;text-shadow:0 1px 1px rgba(0,0,0,0.45);";
  if (id.startsWith("dia")) return "background:#06b6d4;color:#082f49;border:1.5px solid #67e8f9;font-weight:bold;";
  if (id === "netherite") return "background:#7e22ce;color:#ffffff;border:1.5px solid #d8b4fe;font-weight:bold;text-shadow:0 1px 1px rgba(0,0,0,0.5);";
  return "background:rgba(128,128,128,0.25);font-weight:bold;";
}

(function injectXpBarSettingButton() {
  const mcBtn = document.getElementById("btnToggleMcUi");
  if (mcBtn && mcBtn.parentElement && !document.getElementById("btnToggleXpBar")) {
    const xpBtn = document.createElement("button");
    xpBtn.type = "button";
    xpBtn.id = "btnToggleXpBar";
    xpBtn.className = "btn-sub";
    xpBtn.innerText = `経験値バー表示：現在 ${showXpBarSetting ? "ON（表示）" : "OFF（非表示）"}`;
    xpBtn.onclick = toggleXpBarVisibility;
    mcBtn.parentElement.appendChild(xpBtn);
  }
})();

// ==================== バッジ集約表示・自動反映・XP連動システム ====================
const BADGE_TIER_ORDER = [
  "coal1", "coal2", "coal3",
  "copper1", "copper2", "copper3",
  "iron1", "iron2", "iron3",
  "gold1", "gold2", "gold3",
  "rs1", "rs2", "rs3",
  "lapis1", "lapis2", "lapis3", "lapis4", "lapis5",
  "dia1", "dia2", "dia3", "dia4", "dia5",
  "netherite"
];

const BADGE_XP_TABLE = {
  coal1: 30, coal2: 40, coal3: 50,
  copper1: 70, copper2: 90, copper3: 110,
  iron1: 130, iron2: 150, iron3: 170,
  gold1: 200, gold2: 230, gold3: 260,
  rs1: 300, rs2: 330, rs3: 360,
  lapis1: 400, lapis2: 440, lapis3: 480, lapis4: 520, lapis5: 560,
  dia1: 650, dia2: 730, dia3: 810, dia4: 900, dia5: 1000,
  netherite: 1500
};

function getConsolidatedBadgesForUser(userName) {
  const all = typeof getGrantedBadges === "function" ? getGrantedBadges() : [];
  const mine = all.filter(b => b.holder === userName);
  const map = new Map();

  mine.forEach(b => {
    const key = `${b.catId || ""}__${(b.title || "").trim()}`;
    const existing = map.get(key);
    if (!existing) {
      map.set(key, b);
      return;
    }
    const oldRank = BADGE_TIER_ORDER.indexOf(existing.tierId);
    const newRank = BADGE_TIER_ORDER.indexOf(b.tierId);
    if (newRank > oldRank) {
      map.set(key, b);
    } else if (newRank === oldRank && b.tierId === "netherite" && (b.rate || 0) >= (existing.rate || 0)) {
      map.set(key, b);
    }
  });

  return Array.from(map.values());
}

window.adminCreateAndGrantBadge = function() {
  const catId = document.getElementById("adminBadgeCat")?.value || "mine";
  const tierId = document.getElementById("adminBadgeTier")?.value || "coal1";
  const rateVal = parseInt(document.getElementById("adminBadgeRate")?.value || "1000", 10) || 1000;
  const title = document.getElementById("adminBadgeTitle")?.value.trim() || "";
  const selMember = document.getElementById("adminBadgeMemberSel")?.value || "";
  const customMember = document.getElementById("adminBadgeMemberInp")?.value.trim() || "";
  const holder = customMember || selMember;

  if (!title) { alert("バッジ・称号名を入力してください"); return; }
  if (!holder) { alert("授与するメンバーを選択または入力してください"); return; }

  const cat = BADGE_CATEGORIES.find(c => c.id === catId) || BADGE_CATEGORIES[0];
  const tier = BADGE_TIERS.find(t => t.id === tierId) || BADGE_TIERS[0];
  const now = new Date();
  let list = typeof getGrantedBadges === "function" ? getGrantedBadges() : [];

  // 同じメンバー・同じジャンル・同じタイトルの旧ランクがあれば新しいランクへ自動昇格（置換）
  list = list.filter(b => !(b.holder === holder && b.catId === cat.id && (b.title || "").trim() === title));

  list.unshift({
    id: "bdg-" + Date.now(),
    catId: cat.id,
    catLabel: cat.label,
    icon: cat.icon,
    tierId: tier.id,
    tierLabel: tier.label,
    tierColor: tier.color,
    tierBg: tier.bg,
    rate: tier.id === "netherite" ? rateVal : null,
    title,
    holder,
    date: `${now.getMonth() + 1}/${now.getDate()}`
  });

  document.getElementById("adminBadgeTitle").value = "";
  if (document.getElementById("adminBadgeMemberInp")) document.getElementById("adminBadgeMemberInp").value = "";
  saveGrantedBadges(list);
  if (typeof showToast === "function") showToast(`${holder}さんに「${title}（${tier.label}）」を反映しました！`);
};
function syncMyBadgeXpBonus() {
  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "";
  if (!me || me === "ゲスト") return;

  const myBadges = getConsolidatedBadgesForUser(me);
  let targetBadgeXp = 0;
  myBadges.forEach(b => {
    const base = BADGE_XP_TABLE[b.tierId] || 30;
    const rateBonus = (b.tierId === "netherite" && b.rate && b.rate > 1000) ? Math.floor((b.rate - 1000) / 10) : 0;
    targetBadgeXp += base + rateBonus;
  });

  const claimedKey = `realms_claimed_badge_xp_${me}`;
  const alreadyClaimed = parseInt(localStorage.getItem(claimedKey) || "0", 10);

  if (targetBadgeXp > alreadyClaimed) {
    const diff = targetBadgeXp - alreadyClaimed;
    localStorage.setItem(claimedKey, String(targetBadgeXp));
    if (typeof addPortalXp === "function") {
      addPortalXp(diff);
      if (typeof showToast === "function") showToast(`バッジ報酬で +${diff} XP 獲得しました！`);
    }
  }
}

window.renderMyBadgeSelector = function() {
  const wrap = document.getElementById("myGrantedBadgesContainer");
  if (!wrap) return;
  const me = (typeof playerName !== "undefined" && playerName) ? playerName : "ゲスト";
  const mine = getConsolidatedBadgesForUser(me);

  if (mine.length === 0) {
    wrap.innerHTML = `<p class="note-small">現在持っている特別バッジはありません（イベント優勝や記録達成で管理者から授与されると自動で表示されます）。</p>`;
    return;
  }

  wrap.innerHTML = `
    <div class="note-small" style="margin-bottom:6px;">獲得済みバッジ（自動装着・ランクアップ時は最新ランクのみ表示されます）：</div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;">
      ${mine.map(b => `
        <span class="tag" style="${getBadgeVisualStyle(b.tierId)}padding:4px 9px;font-size:0.8rem;">${escapeHtml(formatBadgeText(b))}</span>
      `).join("")}
    </div>
  `;
};

(function applyConsolidatedBadgesAndXp() {
  const _baseRenderMembers = window.renderMembers;
  if (typeof _baseRenderMembers === "function") {
    window.renderMembers = function(...args) {
      _baseRenderMembers.apply(this, args);
      const grid = document.getElementById("memberGrid");
      if (!grid) return;

      grid.querySelectorAll(".member-card").forEach(card => {
        card.querySelector(".member-badges-row")?.remove();
        const nameEl = card.querySelector("strong");
        if (!nameEl) return;
        const mName = nameEl.innerText.trim();
        const hisBadges = getConsolidatedBadgesForUser(mName);

        if (hisBadges.length > 0) {
          const row = document.createElement("div");
          row.className = "member-badges-row";
          row.style.cssText = "display:flex;flex-wrap:wrap;gap:5px;margin-top:6px;padding-top:6px;border-top:1px dashed rgba(128,128,128,0.28);";
          row.innerHTML = hisBadges.map(b => {
            const txt = typeof formatBadgeText === "function" ? formatBadgeText(b) : `${b.icon} ${b.title}`;
            return `<span class="tag" style="${getBadgeVisualStyle(b.tierId)}font-size:0.74rem;padding:2px 7px;">${escapeHtml(txt)}</span>`;
          }).join("");
          card.appendChild(row);
        }
      });
    };
  }

  syncMyBadgeXpBonus();
  if (typeof window.renderMyBadgeSelector === "function") window.renderMyBadgeSelector();
  if (typeof window.renderMembers === "function") window.renderMembers();
  if (typeof window.renderMcXpBar === "function") window.renderMcXpBar();

  setInterval(syncMyBadgeXpBonus, 4000);
})();

// ==================== ログインボーナス（吹き出しアニメーション） ＆ 通話時間XP（10分=10XP） ====================
const DAILY_LOGIN_BONUS_XP = 20;

function showLoginBonusBubble(xpAmount) {
  let pop = document.getElementById("loginBonusBubblePop");
  if (!pop) {
    pop = document.createElement("div");
    pop.id = "loginBonusBubblePop";
    pop.style.cssText = [
      "position:fixed",
      "top:68px",
      "left:50%",
      "transform:translate(-50%, -14px) scale(0.92)",
      "opacity:0",
      "z-index:9999",
      "pointer-events:none",
      "display:flex",
      "align-items:center",
      "gap:10px",
      "padding:10px 16px",
      "border-radius:14px",
      "background:var(--card, #22262b)",
      "color:var(--text, #f5f5f5)",
      "border:2px solid #10b981",
      "box-shadow:0 8px 24px rgba(0,0,0,0.32)",
      "font-size:0.9rem",
      "font-weight:bold",
      "white-space:nowrap",
      "transition:opacity 0.32s ease, transform 0.36s cubic-bezier(0.22, 1, 0.36, 1)"
    ].join(";");
    document.body.appendChild(pop);
  }

  // 参考画像の吹き出しアイコン（2本線入り角丸四角吹き出し）をSVGで再現
  const bubbleSvg = `
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;">
      <path d="M3 4h18v12h-6l-3 4-3-4H3V4z"/>
      <line x1="7.5" y1="8.5" x2="16.5" y2="8.5"/>
      <line x1="7.5" y1="12" x2="13" y2="12"/>
    </svg>
  `;

  pop.innerHTML = `${bubbleSvg}<span>ログインボーナス：<span style="color:#10b981;">+${xpAmount} XP</span></span>`;

  requestAnimationFrame(() => {
    pop.style.opacity = "1";
    pop.style.transform = "translate(-50%, 0) scale(1)";
  });

  setTimeout(() => {
    pop.style.opacity = "0";
    pop.style.transform = "translate(-50%, -10px) scale(0.95)";
  }, 3400);
}

function checkAndGrantDailyLoginBonus() {
  const me = (typeof playerName !== "undefined" && playerName) ? playerName.trim() : "";
  if (!me || me === "ゲスト") return;

  const now = new Date();
  const todayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const storageKey = `realms_daily_login_date_${me}`;
  const lastDate = localStorage.getItem(storageKey) || "";

  if (lastDate === todayKey) return;
  localStorage.setItem(storageKey, todayKey);

  // 吹き出しアニメーションを表示し、少し間を置いてXPバーが伸びるように加算
  showLoginBonusBubble(DAILY_LOGIN_BONUS_XP);
  setTimeout(() => {
    if (typeof addPortalXp === "function") {
      addPortalXp(DAILY_LOGIN_BONUS_XP);
    }
  }, 450);
}
let _lastVoiceTickMs = Date.now();

function isMeInVoiceNow() {
  const me = (typeof playerName !== "undefined" && playerName) ? playerName.trim().toLowerCase() : "";
  if (!me || me === "ゲスト") return false;

  // 1. ポータル側の手動参加状態を確認
  if (typeof getManualVoiceMap === "function") {
    const mMap = getManualVoiceMap();
    if (Object.keys(mMap).some(u => u.trim().toLowerCase() === me)) return true;
  }

  // 2. Discord Widgetの最新キャッシュから通話チャンネル入室中か確認
  try {
    const cache = JSON.parse(localStorage.getItem("realms_discord_cache") || "null");
    if (cache && Array.isArray(cache.members)) {
      const hit = cache.members.find(m => m.channel_id && String(m.username || "").trim().toLowerCase() === me);
      if (hit) return true;
    }
  } catch (e) {}

  return false;
}

function tickVoiceCallXp() {
  const now = Date.now();
  const elapsedSec = Math.floor((now - _lastVoiceTickMs) / 1000);
  if (elapsedSec <= 0) return;
  _lastVoiceTickMs = now;

  const me = (typeof playerName !== "undefined" && playerName) ? playerName.trim() : "";
  if (!me || me === "ゲスト") return;

  if (!isMeInVoiceNow()) return;

  // 異常なバックグラウンド復帰ジャンプ（5分超）は安全のため上限30秒に丸める
  const safeAddSec = Math.min(elapsedSec, 30);
  const secKey = `realms_voice_total_sec_${me}`;
  const grantedBlocksKey = `realms_voice_xp_blocks_${me}`;

  const prevTotalSec = parseInt(localStorage.getItem(secKey) || "0", 10);
  const nextTotalSec = prevTotalSec + safeAddSec;
  localStorage.setItem(secKey, String(nextTotalSec));

  // 10分（600秒）単位で切り捨て計算（10分未満は 0ブロック = 0 XP）
  const prevBlocks = parseInt(localStorage.getItem(grantedBlocksKey) || "0", 10);
  const currentBlocks = Math.floor(nextTotalSec / 600);

  if (currentBlocks > prevBlocks) {
    const newBlocks = currentBlocks - prevBlocks;
    const gainXp = newBlocks * 10;
    localStorage.setItem(grantedBlocksKey, String(currentBlocks));
    if (typeof addPortalXp === "function") {
      addPortalXp(gainXp);
      if (typeof showToast === "function") {
        showToast(`通話参加ボーナス（10分経過）：+${gainXp} XP！`);
      }
    }
  }
}

(function initLoginAndVoiceXpSystem() {
  // ページ読み込み直後にログインボーナス判定（名前入力完了時にもフック）
  setTimeout(checkAndGrantDailyLoginBonus, 600);

  const _origSaveInitName = window.saveInitialPlayerName;
  if (typeof _origSaveInitName === "function") {
    window.saveInitialPlayerName = function(...args) {
      const res = _origSaveInitName.apply(this, args);
      setTimeout(checkAndGrantDailyLoginBonus, 300);
      return res;
    };
  }

  // 通話参加時間の計測ループ（10秒ごとに判定・10分到達で +10 XP）
  _lastVoiceTickMs = Date.now();
  setInterval(tickVoiceCallXp, 10000);
})();

// ==================== 運営管理用：XP・ログインボーナス・通話時間リセット機能 ====================
function adminResetMyXpData(targetType) {
  const me = (typeof playerName !== "undefined" && playerName) ? playerName.trim() : "ゲスト";

  if (targetType === "xp") {
    if (!confirm(`自分の経験値（XP）を初期状態（Lv.1 / 15 XP）にリセットしますか？`)) return;
    localStorage.setItem("realms_portal_xp", "15");
    if (me && me !== "ゲスト") {
      localStorage.removeItem(`realms_claimed_badge_xp_${me}`);
    }
    if (typeof renderMcXpBar === "function") renderMcXpBar();
    if (typeof showToast === "function") showToast("自分のXPをリセットしました");
    return;
  }

  if (targetType === "login") {
    if (!confirm("今日のログインボーナス受取履歴をリセットしますか？（再度受け取れるようになります）")) return;
    if (me && me !== "ゲスト") {
      localStorage.removeItem(`realms_daily_login_date_${me}`);
    }
    if (typeof showToast === "function") showToast("ログインボーナス履歴をリセットしました");
    return;
  }

  if (targetType === "voice") {
    if (!confirm("自分の累計通話時間・通話XPカウントを0にリセットしますか？")) return;
    if (me && me !== "ゲスト") {
      localStorage.removeItem(`realms_voice_total_sec_${me}`);
      localStorage.removeItem(`realms_voice_xp_blocks_${me}`);
    }
    if (typeof showToast === "function") showToast("通話時間カウントをリセットしました");
    return;
  }

  if (targetType === "all") {
    if (!confirm("自分のXP・ログインボーナス・通話時間のすべてを初期状態にリセットしますか？")) return;
    localStorage.setItem("realms_portal_xp", "15");
    if (me && me !== "ゲスト") {
      localStorage.removeItem(`realms_claimed_badge_xp_${me}`);
      localStorage.removeItem(`realms_daily_login_date_${me}`);
      localStorage.removeItem(`realms_voice_total_sec_${me}`);
      localStorage.removeItem(`realms_voice_xp_blocks_${me}`);
    }
    if (typeof renderMcXpBar === "function") renderMcXpBar();
    if (typeof showToast === "function") showToast("XP関連データをすべてリセットしました");
  }
}

(function mountAdminXpResetTab() {
  const adminCard = document.querySelector("#page-admin .card");
  if (!adminCard || document.getElementById("adminXpResetPanel")) return;

  const h3 = document.createElement("h3");
  h3.dataset.acc = "1";
  h3.innerText = "XP・ボーナス初期化";

  const panel = document.createElement("div");
  panel.id = "adminXpResetPanel";
  panel.style.cssText = "padding:6px 0 12px;";
  panel.innerHTML = `
    <p class="note-small" style="margin-bottom:8px;">
      管理人用のテスト・初期化メニューです。ログインボーナスの演出確認や経験値のリセットが行えます。
    </p>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
      <button type="button" class="btn-sub" onclick="adminResetMyXpData('xp')">経験値(XP)のみリセット</button>
      <button type="button" class="btn-sub" onclick="adminResetMyXpData('login')">今日のログイン判定リセット</button>
      <button type="button" class="btn-sub" onclick="adminResetMyXpData('voice')">通話時間カウントリセット</button>
      <button type="button" class="btn-del" onclick="adminResetMyXpData('all')">すべて一括リセット</button>
    </div>
    <div style="padding-top:8px;border-top:1px dashed rgba(128,128,128,0.28);">
      <div class="note-small" style="margin-bottom:6px;">演出テスト（XPは増えず吹き出しアニメーションだけ再生）：</div>
      <button type="button" class="btn-primary" onclick="if(typeof showLoginBonusBubble==='function')showLoginBonusBubble(typeof DAILY_LOGIN_BONUS_XP!=='undefined'?DAILY_LOGIN_BONUS_XP:20)">ログインボーナス演出を再生</button>
    </div>
  `;

  adminCard.append(h3, panel);

  if (typeof buildAdminTabMenuUI === "function") {
    buildAdminTabMenuUI();
  }
})();

// ==================== 経験値バー 強制生成・表示保証パッチ ====================
(function forceShowPortalXpBar() {
  function ensureAndDrawXpBar() {
    const homePage = document.getElementById("page-home");
    if (!homePage) return;

    // 1. バーの枠（#mcXpBarContainer）が無ければホーム一番上に強制作成
    let barWrap = document.getElementById("mcXpBarContainer");
    if (!barWrap) {
      barWrap = document.createElement("div");
      barWrap.id = "mcXpBarContainer";
      barWrap.className = "card";
      homePage.insertBefore(barWrap, homePage.firstChild);
    }

    // 2. 非表示設定になっていない限り必ず描画
    const showSetting = localStorage.getItem("realms_show_xp_bar") !== "off";
    if (!showSetting) {
      barWrap.style.display = "none";
      return;
    }

    const xp = parseInt(localStorage.getItem("realms_portal_xp") || "15", 10) || 15;
    const lv = Math.floor(xp / 100) + 1;
    const pct = xp % 100;
    const remain = 100 - pct;
    const name = localStorage.getItem("realms_player_name") || "ゲスト";
    const isMc = document.body.classList.contains("mc-theme");

    barWrap.style.display = "block";
    if (isMc) {
      barWrap.style.cssText = "padding:8px 12px;margin-bottom:10px;display:block;";
      barWrap.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;margin-bottom:4px;">
          <strong>${name}</strong>
          <span style="color:#7cfc00;font-weight:bold;">Lv.${lv} (${pct}/100 XP)</span>
        </div>
        <div style="height:8px;background:#1b1b1b;border:2px solid #3c3c3c;border-radius:2px;overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#4caf50,#8bc34a);transition:width 0.3s ease;"></div>
        </div>
      `;
    } else {
      barWrap.style.cssText = "padding:9px 14px;margin-bottom:10px;display:block;";
      barWrap.innerHTML = `
        <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;margin-bottom:5px;">
          <span style="font-weight:bold;">${name} <span class="tag" style="margin-left:4px;font-size:0.72rem;padding:1px 7px;">Lv.${lv}</span></span>
          <span class="note-small" style="margin:0;font-size:0.75rem;">${pct} / 100 XP（次まであと ${remain}）</span>
        </div>
        <div style="height:6px;background:rgba(128,128,128,0.22);border-radius:999px;overflow:hidden;">
          <div style="width:${pct}%;height:100%;background:linear-gradient(90deg,#10b981,#34d399);border-radius:999px;transition:width 0.3s ease;"></div>
        </div>
      `;
    }
  }

  window.renderMcXpBar = ensureAndDrawXpBar;
  ensureAndDrawXpBar();
  setTimeout(ensureAndDrawXpBar, 500);
  setTimeout(ensureAndDrawXpBar, 1500);
})();

// ==================== 累進レベル計算システム（レベルが上がるほど必要XPが増加） ====================
function calcLevelProgressFromTotalXp(totalXp) {
  let rem = Math.max(0, parseInt(totalXp, 10) || 0);
  let lv = 1;
  let req = 100; // Lv.1 → Lv.2 の必要XP

  while (rem >= req) {
    rem -= req;
    lv++;
    req = 100 + (lv - 1) * 25; // レベルが1上がるごとに必要XPが +25 ずつ増加
  }

  const pct = Math.min(100, Math.floor((rem / req) * 100));
  return {
    lv: lv,
    currentXp: rem,
    requiredXp: req,
    remainXp: req - rem,
    pct: pct
  };
}

window.addPortalXp = function(amount = 10) {
  const prevTotal = typeof getPortalXp === "function"
    ? getPortalXp()
    : (parseInt(localStorage.getItem("realms_portal_xp") || "15", 10) || 15);
  const prevInfo = calcLevelProgressFromTotalXp(prevTotal);

  const nextTotal = prevTotal + amount;
  localStorage.setItem("realms_portal_xp", String(nextTotal));
  const nextInfo = calcLevelProgressFromTotalXp(nextTotal);

  if (typeof renderMcXpBar === "function") renderMcXpBar();
  if (nextInfo.lv > prevInfo.lv && typeof showToast === "function") {
    showToast(`レベルアップ！ Lv.${nextInfo.lv} になりました！`);
  }
};

window.renderMcXpBar = function() {
  const homePage = document.getElementById("page-home");
  if (!homePage) return;

  let barWrap = document.getElementById("mcXpBarContainer");
  if (!barWrap) {
    barWrap = document.createElement("div");
    barWrap.id = "mcXpBarContainer";
    barWrap.className = "card";
    homePage.insertBefore(barWrap, homePage.firstChild);
  }

  const showSetting = localStorage.getItem("realms_show_xp_bar") !== "off";
  if (!showSetting) {
    barWrap.style.display = "none";
    return;
  }

  const totalXp = parseInt(localStorage.getItem("realms_portal_xp") || "15", 10) || 15;
  const info = calcLevelProgressFromTotalXp(totalXp);
  const name = localStorage.getItem("realms_player_name") || "ゲスト";
  const isMc = document.body.classList.contains("mc-theme");

  barWrap.style.display = "block";
  if (isMc) {
    barWrap.style.cssText = "padding:8px 12px;margin-bottom:10px;display:block;";
    barWrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.78rem;margin-bottom:4px;">
        <strong>${name}</strong>
        <span style="color:#7cfc00;font-weight:bold;">Lv.${info.lv} (${info.currentXp}/${info.requiredXp} XP)</span>
      </div>
      <div style="height:8px;background:#1b1b1b;border:2px solid #3c3c3c;border-radius:2px;overflow:hidden;">
        <div style="width:${info.pct}%;height:100%;background:linear-gradient(90deg,#4caf50,#8bc34a);transition:width 0.35s ease;"></div>
      </div>
    `;
  } else {
    barWrap.style.cssText = "padding:9px 14px;margin-bottom:10px;display:block;";
    barWrap.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.8rem;margin-bottom:5px;">
        <span style="font-weight:bold;">${name} <span class="tag" style="margin-left:4px;font-size:0.72rem;padding:1px 7px;">Lv.${info.lv}</span></span>
        <span class="note-small" style="margin:0;font-size:0.75rem;">${info.currentXp} / ${info.requiredXp} XP（次まであと ${info.remainXp}）</span>
      </div>
      <div style="height:6px;background:rgba(128,128,128,0.22);border-radius:999px;overflow:hidden;">
        <div style="width:${info.pct}%;height:100%;background:linear-gradient(90deg,#10b981,#34d399);border-radius:999px;transition:width 0.35s ease;"></div>
      </div>
    `;
  }
};

if (typeof window.renderMcXpBar === "function") window.renderMcXpBar();

// ==================== メンバー一覧へのレベル（Lv.〇）表示 ＆ 全員同期 ====================
function getMemberLevelsMap() {
  try {
    const obj = JSON.parse(localStorage.getItem("realms_member_levels") || "{}");
    return (obj && typeof obj === "object" && !Array.isArray(obj)) ? obj : {};
  } catch (e) {
    return {};
  }
}

function syncMyLevelToSharedMap() {
  const me = ((typeof playerName !== "undefined" && playerName) ? playerName : (localStorage.getItem("realms_player_name") || "")).trim();
  if (!me || me === "ゲスト") return;

  const totalXp = parseInt(localStorage.getItem("realms_portal_xp") || "15", 10) || 15;
  const info = typeof calcLevelProgressFromTotalXp === "function"
    ? calcLevelProgressFromTotalXp(totalXp)
    : { lv: Math.floor(totalXp / 100) + 1 };

  const map = getMemberLevelsMap();
  const prev = map[me];
  if (!prev || prev.xp !== totalXp || prev.lv !== info.lv) {
    map[me] = { lv: info.lv, xp: totalXp, updatedAt: Date.now() };
    localStorage.setItem("realms_member_levels", JSON.stringify(map));
  }
}

(function hookMemberLevelDisplay() {
  // XP加算時に自分のレベルも即座に共有データへ反映
  const _prevAddXp = window.addPortalXp;
  if (typeof _prevAddXp === "function") {
    window.addPortalXp = function(...args) {
      const res = _prevAddXp.apply(this, args);
      syncMyLevelToSharedMap();
      if (typeof window.renderMembers === "function") window.renderMembers();
      return res;
    };
  }

  // メンバー一覧の各カードに「Lv.〇」タグを追加表示
  const _prevRenderMembersForLv = window.renderMembers;
  if (typeof _prevRenderMembersForLv === "function") {
    window.renderMembers = function(...args) {
      _prevRenderMembersForLv.apply(this, args);
      const grid = document.getElementById("memberGrid");
      if (!grid) return;

      const lvMap = getMemberLevelsMap();
      const me = ((typeof playerName !== "undefined" && playerName) ? playerName : (localStorage.getItem("realms_player_name") || "")).trim();

      grid.querySelectorAll(".member-card").forEach(card => {
        card.querySelector(".member-lv-badge")?.remove();
        const nameEl = card.querySelector("strong");
        if (!nameEl) return;

        const mName = nameEl.innerText.trim();
        let lv = 1;
        if (mName === me) {
          const myXp = parseInt(localStorage.getItem("realms_portal_xp") || "15", 10) || 15;
          lv = typeof calcLevelProgressFromTotalXp === "function" ? calcLevelProgressFromTotalXp(myXp).lv : 1;
        } else if (lvMap[mName] && lvMap[mName].lv) {
          lv = lvMap[mName].lv;
        }

        const lvSpan = document.createElement("span");
        lvSpan.className = "tag member-lv-badge";
        lvSpan.style.cssText = "margin-left:5px;background:rgba(16,185,129,0.18);color:#10b981;border:1px solid rgba(16,185,129,0.45);font-weight:bold;font-size:0.74rem;";
        lvSpan.innerText = `Lv.${lv}`;
        nameEl.after(lvSpan);
      });
    };
  }

  syncMyLevelToSharedMap();
  if (typeof window.renderMembers === "function") window.renderMembers();
  setInterval(syncMyLevelToSharedMap, 5000);
})();

