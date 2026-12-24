// ============================================================
// Pixel Grove スプライト（このプロジェクトで使うぶんだけ抜き出したもの）
// ------------------------------------------------------------
//   出典 : https://goemon-labs.github.io/pixel-grove/
//   索引 : https://raw.githubusercontent.com/goemon-labs/pixel-grove/main/llms.txt
//   作者 : @Goemon_Tokyo
//   ライセンス : CC0 1.0 Universal（商用OK・クレジット表記不要・改変自由）
//
// もとは collection/<batch番号>-16bit.js に10個ずつ入っている。
// 全部読むと容量がふくらむので、使うスプライトの関数だけを ここに まとめてある。
// 足したいときは CLAUDE.md の「アイコン・素材」を見ること。
//
// つかいかた:
//   const draw = PIXEL_SPRITES['slime'];   // なければ undefined
//   ctx.drawImage(draw(frame), 0, 0);      // 71×71 の canvas が かえる（48コマで1周・12fps）
//
// ★注意: スプライト1つにつき canvas は1まいしか なく、呼ぶたびに そこへ 描きなおす。
//        同じ絵を 画面の 2か所に 出すときは、それぞれの canvas に drawImage で
//        うつすこと（かえってきた canvas を そのまま DOM に 入れない）。
// ============================================================
(function () {
  'use strict';

  const SPRITES = {};

  // ---------- slime：スライム（魔物 / batch:831） ----------
  const slime_16bit = (() => {
    // スライム　12fps・36コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 69;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", B: "#59587b", W: "#fffefd", X: "#48dadf",
      z: "#8affff", a: "#1e3574", b: "#1863bd", c: "#15b2ea",
      d: "#4ee3ff", n: "#92f7ff", p: "#ff99ad"
    };

    const gel = { x: -2, y: -2, rows: [
      "............................KKK.....................",
      "..........................KKKKKK....................",
      ".........................KKKKaKKK...................",
      ".........................KKaaaaKK...................",
      "........................KKKabaaKKK..................",
      "........................KKaabbaaKK..................",
      "........................KKabcbaaKKK.................",
      ".......................KKKabccbaaKK.................",
      ".......................KKaabccbaaKKK................",
      "......................KKKabcdccbaaKK................",
      ".....................KKKaabdddccaaKKK...............",
      "....................KKKaabcdnddcbaaKKK..............",
      "..................KKKKaabcdnnnddcbaaKKK.............",
      "................KKKKKaabbdnnnnddcbbaaKK.............",
      "...............KKKKaaabbcdnnnnnddcbbaKKK............",
      "..............KKKaaaabbcdnnnnnndddcbaaKKK...........",
      "............KKKKaaabbcddnnnnnndddddcbaaKKKK.........",
      "...........KKKKaaabbcdnnnnnnndddddddcbaaKKKK........",
      "..........KKKaaabbcdnnnnnnnddddddddddccaaaKKK.......",
      "........KKKKaabbbdnnnnnnnnddddddddddddccaaaKKK......",
      ".......KKKKaabbcdnnnnnnnddddddddddddddddcaaaKKK.....",
      "......KKKaabbbcnnnnnnddddddddddddddddddddcbaaKKK....",
      ".....KKKaabbcdnnndddddddddddddddddddddddddcbaaKK....",
      "....KKKaabbcnnnnddddddddddddddddddddddddKKKbbaKKK...",
      "....KKaabbcnnnnddddddddKKKdddddddddddddKKWWKbbaKKK..",
      "...KKKabcdnnnnndddddddKKWWKddddddddddddKKWWKcbaaKK..",
      "..KKKabcddnnnnddddddddKKWWKddddddddddddKKKKKdcbaKKK.",
      "..KKabbcdnnnnnddddddddKKKKKddddddddddddKKKKKdcbaaKK.",
      ".KKKabcdnnnnndddddddddKKKKKddddddddddddKKKKKddcbaKK.",
      ".KKabbcdddddddddddddddKKKKKddddddddddddKBBBKddcbaKKK",
      ".KKabcddddddddddddddddKBBBKdddddddddddddKKKdddcbbaKK",
      "KKKabcdddddddddddddddddKKKddddddddddddddddddpppbbaKK",
      "KKabcddddddddddddddpppdddddddKKdddddKKdddddpppppbaKK",
      "KKabccdddddddddddpppppppdddddKKKdddKKKddddddpppbbaKK",
      "KKabccdddddddddddddpppddddddddKKKKKKKdddddddcccbbaKK",
      "KKabbccdddcddddddddddddddddddddKKKKKdddddnnnccbbaaKK",
      "KKaabcccccccddddddddddddddddddddddddddddnnnnncbbaaKK",
      "KKaabcccccccddddddddddddddddddddddddddddcnnncbbbaaKK",
      "KKaabbccccccccddddddddddddddddddddddddddccccbbbbaaKK",
      "KKKabbbccccccccccdddddddddddddddddddccdddXccbbbaaKKK",
      ".KKaabbbbcccXXXXXcccccccccccccccccccXXXdXccbbbaaaKK.",
      ".KKKaabbbbcccXXXXXXXXXXXXXXXXXXXXXXXXXXXcbbbbaaaKKK.",
      "..KKKaaabbbbbccXXzzzzzXXXXXXXXXXXXXXXXbbbbbbaaaKKK..",
      "...KKKaaabbbbbbbbzzzzzzzzzzXXXXXXXXbbbbbbbaaaaKKK...",
      "....KKKKaaaabbbbbbbbbzzzzzzXXXXbbbbbbbbaaaaaKKKK....",
      ".....KKKKKaaaaaabbbbbbbbbbbbaaaaaaaaaaaaaaKKKKK.....",
      ".......KKKKKKKaaaaaaaaaaaaaaaaaaaaaaaaKKKKKKK.......",
      ".........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........",
      ".............KKKKKKKKKKKKKKKKKKKKKKKKKK............."
    ] };

    const gloss = { x: 5, y: 14, rows: [
      "................WWW.",
      "...............WWWWW",
      "................WWW.",
      "....................",
      "....................",
      ".........WWWW.......",
      ".......WWWWWW.......",
      ".....WWWWWWWW.......",
      "....WWWWWWWW........",
      "....WWWWWWW.........",
      "...WWWWWW...........",
      "....WWWW............",
      "....................",
      "....................",
      ".WW.................",
      "WWWW................",
      ".WW................."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 11, y + 15, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
      if (sx <= 0 || sy <= 0) return;
      const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
      const x = cx + dx + Math.round((part.x - cx) * sx);
      const y = cy + dy + Math.round((part.y - cy) * sy);
      for (let j = 0; j < h; j++) {
        const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
        for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 36;
      const squeeze = pulse(t, 2, 6, 7, 11);
      const stretchUp = pulse(t, 7, 11, 12, 17);
      const wobble = pulse(t, 13, 17, 18, 22) - .5 * pulse(t, 18, 22, 23, 27);
      const scale = 1 - .14 * squeeze + .10 * stretchUp - .05 * wobble;
      stretch(gel, 24, 45, 1 + (1 - scale) * .59, scale);
      const slip = Math.round(2 * pulse(t, 6, 10, 11, 14) - 2 * pulse(t, 11, 14, 15, 20));
      paint(gloss, Math.round((scale - 1) * 9), Math.round((1 - scale) * 22) + slip);
      return canvas;
    };
  })();
  SPRITES['slime'] = slime_16bit;

  // ---------- slimeking：王冠スライム（魔物 / batch:101） ----------
  const slimeking_16bit = (() => {
    // 王冠スライム　12fps・36コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 80;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", M: "#7e1933", R: "#f43c49",
      P: "#ff8980", H: "#733828", O: "#ca7026", G: "#ffbf2f",
      Y: "#fff28a", V: "#154336", N: "#237942", U: "#4db349",
      L: "#adec55"
    };

    const jelly = { x: -1, y: 11, rows: [
      ".........................KKK........................",
      "........................KKKKKK......................",
      ".......................KKKVKKKKK....................",
      "......................KKKVVVVKKKKK..................",
      ".....................KKKVVVVVVVKKKKK................",
      "..................KKKKKVVVVVVVVVVKKKKK..............",
      "................KKKKKKVVUUUUUUUVVVVKKKK.............",
      "...............KKKKLLLLLLLLLLLLLUUVVVKKK............",
      "..............KKKLLLLLLLLLLLLLLLLLUUVVKK............",
      ".............KKKLLLLLLLLLLLLLLLLLLLUUUKKK...........",
      "............KKKLLLLLLLLLLLLLLLLLLLLLUUUKKK..........",
      "...........KKKLLLLLLLLLLLLLLLLLLLLLLLUUUKKK.........",
      "...........KKLLLLLLLLLLLLLLLLLLLLLLLLLUUUKKK........",
      "..........KKKLLLLLLLLLLLLLLLLLLLLLLLLLUUUUKK........",
      ".........KKKLLLLLLLLLLLLLLLULLLLLLLLLLLUUUKKK.......",
      "........KKKKLLLLLLLLLLLLLLLLLLLUUULLLLLUUUNKK.......",
      ".......KKKVVLLLLLWWWWWLLLLLLLLLLLUULLLLUUUUKKK......",
      "......KKKVVVLLLLLWWWWWLLLLLLLLLLLLUULLLUUUUVKK......",
      "......KKVVVNLLLLLWWWWWLLLLLLLLLLLLLUULLUUUUNKKK.....",
      ".....KKKVNUNLLLLYYYYLLLLLLLLLLLLLLLLUULUUUUNVKKK....",
      "....KKKVUUUNLLLLYYYYLLLLLLLLLLLLLLLLUUKKUUUNVVKKK...",
      "...KKKNUULLNLLLYYYYLLLLKKKLLLLLLLLLLLKWWKUUNNVVKK...",
      "..KKKNUULLLULLYYYYYLLLKKWWKLLLLLLLLLLKWWKUUNNNVKKK..",
      "..KKNUUULLLULLYYYYLLLLKKWWKLLLLLLLLLLKKKKUNNNNNVKK..",
      ".KKKUUUULLLUUYYYYLLLLLKKKKKLLLLLLLLLUKKKKUUNNNNVKK..",
      ".KKNUUUUULLUUYYYYLLLLLKKKKKLLLLLLLLLUKVVKUUUNNNNKK..",
      "KKKNUUUUUUUUUYYYLLLLLLKVVVKLLLLLLLLUUUKKUUUUNNNNKKK.",
      "KKVNUUUUUUUUUUULLLLLLLLKKKLLLWWWKKWWWUUPPPPPNNNNVKK.",
      "KKVNUUUUUUUUUUUULLPPPPPPLLLLLWWWKKWWWUUPPPPPNNNNVKK.",
      "KKVNNUUUUUUUUUUUUUPPPPPPLLLLKKWKKKKWKUUUUUUUNNNNVKK.",
      "KKKVNNUUYYYUUUUUUUUUUULLLLLUKKWRRRRWKUUUUUUUUNNVVKKK",
      ".KKVNNNUYYYUUUUUUUUUUUUUUUUUUKRRRRRKUUUUUUUUUNNVVVKK",
      ".KKVVNNNYYYUUUUUUUUUUUUUUUUUUURRRRRUUUUUUUUUUNVVVVKK",
      "KKKVVVNNNNUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUVVVVVKK",
      "KKVVVVVVNNNNUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUUVVVVKKK",
      "KKVVVVVVVNNNNNUUUUUUUUUUUUUUUUNUUUUUUUUUUUUUUVVVVKK.",
      "KKVVVVVVVVVVNNNNUUUUUUUUUNNNNNNNNUUUUUUUUUUVVVVVVKK.",
      "KKKVVVVVVVVVVVVNNNUUUNNNNNNNNNNNNNNUUUUVVVVVVVVVKKK.",
      ".KKKKVVVVVVVVVVVVVVVNNNNNNNNNNNVVVVVVVVVVVVVVVVVKK..",
      "..KKKKKVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVKKKKK..",
      "....KKKKKVVVVVVVVVVVVVVVVVVVVVKKKKKVVVVVKKKKKKKKK...",
      "......KKKKKKKKKVVVVVVVVKKKKKKKKKKKKKKKKKKKKKKK......",
      "........KKKKKKKKKKKKKKKKKKKKKKK...KKKKKKK...........",
      "..............KKKKKKKKKK............................"
    ] };

    const crown = { x: 8, y: -2, rows: [
      "...............KKKKK................",
      "..............KKKKKKK...............",
      ".............KKKOOOKK...............",
      ".............KKYYYGKKK.......KKKKK..",
      "..KKKKK......KKHGGGHKK......KKKKKKK.",
      ".KKKKKKK.....KKKGGGKKK.....KKKOOOKK.",
      "KKKOOOKK.....KKKHHHKKK.....KKYYYGKKK",
      "KKYYYGKKK....KKHHGGHKKK....KKHGGGHKK",
      "KKHGGGHKK...KKKHGGGHHKK...KKKKGGGKKK",
      "KKKGGGHKKKK.KKHHGYYGHKKK.KKKHHGHKKK.",
      ".KKKHGHHKKKKKKHGGYYGGHKKKKKHHGGKKK..",
      "..KKHGGGHHKKKHHGYYYGGHHKKKHHGGHKK...",
      "..KKKGGYYHHHKHGGYYGGGGHKHHGGGGHKK...",
      "...KKHGYYGGHHHGYYMGGGGGHHGGGGGHKK...",
      "...KKHGYYYGGGGGYMRMGGGGHGGGGGGHKK...",
      "...KKHGGYYGGGGYMPPRMGGGGGGGGGHKKK...",
      "...KKHGGYYGGGGMRPPRRMGGGGGGGGHKK....",
      "...KKHGGYYYGGMRRRRRRRMGGGGGGGHKK....",
      "...KKHHOOOOOOOMRRRRRMOOOOOOOHHKK....",
      "...KKHYYYYYYYYYMRRRMYYYYYYYYYHKK....",
      "...KKHGGGGGGGGGMMRMMGGGGGGGGOHKK....",
      "...KKHOGGGGGGGGGMMMGGGGGGGGOOHKK....",
      "...KKHHOOOOOOOOOOMOOOOOOOOOOHHKK....",
      "...KKKHHHHHHHHHHHHHHHHHHHHHHHKKK....",
      "....KKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
      ".....KKKKKKKKKKKKKKKKKKKKKKKKK......"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 15, y + 17, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 36;
      const dy = [0,0,1,2,2,0,-3,-5,-6,-6,-5,-3,0,3,4,3,1][t] || 0;
      const squash = Math.max(0, dy);
      const w = jelly.rows[0].length + squash * 2;
      const h = jelly.rows.length - squash;
      for (let j = 0; j < h; j++) {
        const row = jelly.rows[Math.floor(j * jelly.rows.length / h)];
        for (let i = 0; i < w; i++) {
          dot(jelly.x + i - squash, jelly.y + j + dy, row[Math.floor(i * row.length / w)]);
        }
      }
      const crownY = [0,0,1,1,2,0,-2,-4,-6,-7,-7,-6,-4,-1,2,4,3,0][t] || 0;
      paint(crown, 0, crownY);
      return canvas;
    };
  })();
  SPRITES['slimeking'] = slimeking_16bit;

  // ---------- bat：夜空コウモリ（魔物 / batch:11） ----------
  const bat_16bit = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 78;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", B: "#7154a4", W: "#fffefd", R: "#b84c8e",
      P: "#ff8dab", G: "#ffbf2f", Y: "#fff28a", O: "#ca7026",
      V: "#33224d", N: "#513978", Q: "#9682db", U: "#ab6fe3",
      L: "#dfaffd"
    };

    const farWing = { x: 42, y: 23, rows: [
      ".................KKKKKKKK....",
      "................KKKKKKKKKK...",
      "...............KKKNNNNNNKKK..",
      "..............KKKKBBBBBBKKKK.",
      ".............KKKVNBBQQQBVVKK.",
      "............KKKVNNBBBBBBVVKK.",
      "...........KKKNNUVVVLUUNNVKK.",
      "..........KKKNNNUVVVLLLUNNKKK",
      ".........KKKNNNUUVVVLLLLUNVKK",
      "........KKKNNUNLLVVVLLLLUNVKK",
      ".......KKKVNUNLLLVVVLLLLUNVKK",
      "......KKKVNUUNLLLVVVLLLLLNVKK",
      ".....KKKVNUUNLLLLVVVUULLLUNKK",
      "....KKKVNNUUNLLLLVVVUUUULUNKK",
      "...KKKVVNUUNLLLLLVVVUUUUUUNKK",
      "..KKKVVNNUUNLLLLVVVNNVVNUUNKK",
      ".KKKVVVNUUNULLLLVVNVVVVVVNNKK",
      "KKKVVVNNUUNUUULVVNVVVVVVVVVKK",
      "KKVVVVNUUNUUUUUVNVVVKKVVVVVKK",
      "KKVVVVNUUNNNNUUUNVKKKKKKVVVKK",
      "KKVVVNNNNNNNNUUNVKKKKKKKKVVKK",
      "KKKVVNNNNVVVVNUNKKK....KKKVKK",
      ".KKVVVVVVVVVVNNVKK......KKKKK",
      ".KKVVVVVVVKKVVNVKK.......KKK.",
      ".KKVVVVKKKKKKVVKKK...........",
      ".KKVVVVKKKKKKKVKK............",
      ".KKKVVKKK...KKKKK............",
      "..KKVVKK.....KKK.............",
      "..KKVKKK.....................",
      "..KKKKK......................",
      "...KKK......................."
    ] };

    const nearWing = { x: 7, y: 22, rows: [
      "....KKKKKKKK.................",
      "...KKKKKKKKKK................",
      "..KKKNNNNNNKKK...............",
      ".KKKKBBBBBBKKKK..............",
      ".KKVVBQQQBBNVKKK.............",
      ".KKVVBBBBBBNNVKKK............",
      ".KKVNNUULVVVUNNKKK...........",
      "KKKNNULLLVVVUNNNKKK..........",
      "KKVNULLLLVVVUUNNNKKK.........",
      "KKVNULLLLVVVLLNUNNKKK........",
      "KKVNULLLLVVVLLLNUNVKKK.......",
      "KKVNLLLLLVVVLLLNUUNVKKK......",
      "KKNULLLUUVVVLLLLNUUNVKKK.....",
      "KKNULUUUUVVVLLLLNUUNNVKKK....",
      "KKNUUUUUUVVVLLLLLNUUNVVKKK...",
      "KKNUUNVVNNVVVLLLLNUUNNVVKKK..",
      "KKNNVVVVVVNVVLLLLUNUUNVVVKKK.",
      "KKVVVVVVVVVNVVLUUUNUUNNVVVKKK",
      "KKVVVVVKKVVVNVUUUUUNUUNVVVVKK",
      "KKVVVKKKKKKVNUUUNNNNUUNVVVVKK",
      "KKVVKKKKKKKKVNUUNNNNNNNNVVVKK",
      "KKVKKK....KKKNUNVVVVNNNNVVKKK",
      "KKKKK......KKVNNVVVVVVVVVVKK.",
      ".KKK.......KKVNVVKKVVVVVVVKK.",
      "...........KKKVVKKKKKKVVVVKK.",
      "............KKVKKKKKKKVVVVKK.",
      "............KKKKK...KKKVVKKK.",
      ".............KKK.....KKVVKK..",
      ".....................KKKVKK..",
      "......................KKKKK..",
      ".......................KKK..."
    ] };

    const body = { x: 22, y: 34, rows: [
      "............KKKKKKKKK........",
      "..........KKKKKKKKKKKKK......",
      ".........KKKKVVVVVVVKKKK.....",
      "........KKKVVVVVVVVVVVKKK....",
      ".......KKKVVVVVVVVVVVVVKKK...",
      "......KKKVVVVNNNNNNVVVVVKKK..",
      ".....KKKVVVNNNNNNNNNNVVVVKKK.",
      ".....KKVVVNNNNNNNNNNNNVVVVKK.",
      "....KKKVVNNNNNNNNNNNNNNVVVKKK",
      "....KKVVNNNNNNNNNNNNNNNNVVVKK",
      "....KKVVNNNNNNNBBBBBBNNNVVVKK",
      "....KKVNNNNNNBBBBBBBBBBNNVVKK",
      "...KKKVNNNNNBBBBBBBBBBBBNVVKK",
      "..KKKKVNNNNNBBBBBBBBBBBBNVVKK",
      ".KKKVVVNNNNNBBBBBBBBBBBBNVVKK",
      "KKKVVVVNNNNBBBBBBBBBBBBBBVVKK",
      "KKVVVVVVNNNNBBUBBBBBBBUBVVKKK",
      "KKKVVVVVNNNNBBBUUBBBUUBBVVKK.",
      ".KKKKVVVVNNNBBBBUUUUUUBBVKKK.",
      "..KKKKKVVVNNNBBBUUUUUBBVKKK..",
      "....KKKVVVVNNNNBBUUBBVVVVKK..",
      "....KKKVVVVVVVVNNNNVVVBBBKK..",
      "....KKVVVVVVBBBVVVVVKVVVVKK..",
      "....KKKKKKKVVVVKKKKKKVVVVKK..",
      ".....KKKKKKVVVVKKKKKKKKKKKK..",
      ".........KKKKKKKK...KKKKKK...",
      "..........KKKKKK............."
    ] };

    const head = { x: 24, y: 17, rows: [
      "...KKK...........................",
      "..KKKKK..........................",
      "..KKNKKKK...................KKK..",
      ".KKKNNKKKK................KKKKKK.",
      ".KKNNBNNKKK.............KKKKKVKK.",
      ".KKBBBBNNKKK...........KKKKVVVKKK",
      ".KKBBBBBNNKKK.........KKKVVVVVNKK",
      ".KKBVBBBBNNKK.........KKVVVVNNNKK",
      ".KKBVVVBBBNKKKKK..KKKKKKVVVNNNNKK",
      "KKKBVRVVVBNNKKKKKKKKKKKVVVNNNRNKK",
      "KKNBVRRVVVBNNKBKKKKBKKVVVNNNRRNKK",
      "KKNBVPRRVVBBNNBBKKBBKVVVVNNRRRVKK",
      "KKNVRPPRVVVBNBBBNBBBBVVVNNNRRRVKK",
      "KKNVRPPPRVVBBBBBBBBBBBNNVNRRRNVKK",
      "KKNVRPPPRRVVNBBBBQQQQBBBBVVRRNVKK",
      "KKNVRRPPPRVVBBBQQQQBBBBBBBVVRNVKK",
      "KKNNVRPPRRRVBQQQQQBBBBBBBBBVVVVKK",
      "KKNNNRRRRRRVNQQQBBBBBBBBBKKKKVVKK",
      "KKKNNVRRRNVKKKKKBBBBBBBBKKKKKKKKK",
      "KKKNNNRRVNKKKKKKKBBBBBBBKWWYYKVKK",
      "KKNNNNNVNNKWYYYGKBBBBBBBKYYYGKVKK",
      "KKNNNNNNNNKWYYYGKBBBBBBBKYGGGKVKK",
      "KKKNNNNNNNKYYGGGKBBBBBBBKGGGOKVKK",
      ".KKVVNNNNNKGGGGOKBBBBBBBBKOOKVVKK",
      ".KKNVVVVNNNKOOOKBBBBBBBBBNKKVVVKK",
      ".KKKVVVVNNNNKKKBBBBBKKNNNNNNPPVKK",
      "..KKKVVVVPPPNNNNNNKKKKKKNNNVVVKKK",
      "...KKVVVVVVVNNNNNKKKKKKKKNVVVVKK.",
      "...KKKVVVVVVNNNNKKWWRRWWKKVVVKKK.",
      "....KKKVVVVVVNNNNKWWPPWWKVVVKKK..",
      ".....KKKVVVVVNNNNNWKRRKWVVVKKK...",
      "......KKKKVVVVVVVVVVVVVVVKKKK....",
      ".......KKKKKVVVVVVVVVVVKKKKK.....",
      ".........KKKKKKKKKKKKKKKKK.......",
      "...........KKKKKKKKKKKKK........."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x, y, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function flap(wing, side, sweep, dy) {
      const length = wing.rows[0].length;
      const span = length - Math.round(1.45 * sweep);
      for (let x = 0; x < span; x++) {
        const i = Math.floor((x + 0.5) * length / span);
        const u = (side < 0 ? span - x - 1 : x) / span;
        const drop = Math.round(sweep * u * 18 + 2 * u);
        const left = wing.x + (side < 0 ? length - span : 0);
        wing.rows.forEach((row, j) => dot(left + x, wing.y + j + drop + dy, row[i]));
      }
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const angle = (frame % 12 + 1) * Math.PI / 6;
      const dy = Math.round(2 * Math.cos(angle + 0.7));
      const sweep = (1 - Math.cos(angle)) * 0.5;
      flap(farWing, 1, sweep, dy);
      paint(body, 0, dy);
      flap(nearWing, -1, sweep, dy);
      paint(head, 0, dy);
      return canvas;
    };
  })();
  SPRITES['bat'] = bat_16bit;

  // ---------- ghost：シーツのおばけ（魔物 / batch:161） ----------
  const ghost_16bit = (() => {
    // シーツのおばけ　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 74;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", B: "#59587b", A: "#acbfe0", C: "#daeaff",
      W: "#fffefd", M: "#7e1933", E: "#bf1c39", r: "#de4180",
      p: "#ff90b5"
    };

    const sheet = { x: -2, y: -1, rows: [
      "........................KKKKKK........................",
      ".....................KKKKKKKKKKK......................",
      "..................KKKKKKKBBCCKKKKK....................",
      "...............KKKKKKKBBWWWWWCCKKKKK..................",
      ".............KKKKKKBWWWWWWWWWWWWWKKKK.................",
      "............KKKKBBWWWWWWWWWWWWWWWWWKKKK...............",
      "...........KKKBBBWWWWWWWWWWWWWWWWWWWKKKK..............",
      "...........KKBBCWWWWWWWWWWWWWWWWWWWWWBKKK.............",
      "..........KKKBBWWWWWWWWWWWWWWWWWWWWWWWCKKK............",
      ".........KKKBBWWWWWWWWWWWWWWWWWWWWWWWWWCKK............",
      ".........KKBBWWWWWWWWWWWWWWWWWWWWWWWWWWWKKK...........",
      ".....KKKKKKBWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK...........",
      "...KKKKKKKBBWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKKK..........",
      ".KKKKKAKKBBWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWKK..........",
      "KKKKWAAAKBBWWWWWWWWWWWWWWWWWWWWWWWWWKKKKWWKK..........",
      "KKAAWWWAABBWWWWWWWWWWKKKKKWWWWWWWWWKKKWWKWKKK..KKK....",
      "KKAAWWWWWAAWWWWWWWWWKKKKWWKWWWWWWWWKKKWWKWBKK.KKKKKK..",
      "KKAWWWWWWWAWWWWWWWWWKKKKWWKWWWWWWWWKKKKKKWWKKKKKCKKKK.",
      "KKKWWWWWWWWWAWWWWWWWKKKKKKKWWWWWWWWKKKKKKWWBKKKCCCCKKK",
      ".KKWWWWWWWWWWWWWWWWWKKKKKKKWWWWWWWWKKKKKKWWBKKCCCCCCKK",
      ".KKAWWWWWWWWWWWWWWWWKKKKKKKWWWWWWWWKKKKKKWWBKCCCCCCCKK",
      ".KKAAAWWWWWWWWWWWWWWKKKKKKKWWWWWWWWKBBBBKWWCCCCCCCCCKK",
      ".KKKAAAAWWWWWWWWWWWWKBBBBBKWWWWWWWWWKKKKWWCCCCCCCCCKKK",
      "..KKKAAAAAWWWWWWWWWWWKKKKKWWWWWWWWWWWWWWWCCCCCCCCCCKK.",
      "...KKKKAAAAAWWWWWWWWWWWWWWWWWWWWWWWWWWpppppCCCCCCCCKK.",
      "....KKKBAAAAAAWWpppppppWWWWWWWKKKKKWWWpppppCCCCCCCKKK.",
      ".....KKBBAAAAAWWpppppppWWWWWWKKKKKKKWWWWWCCCCCCCCKKK..",
      ".....KKBAAAAAAWWWWWWWWWWWWWWKKKKKKKKKWWWWCCCCCCCKKK...",
      ".....KKBAAACAWWWWWWWWWWWWWWKKKKKKKKKKKWWCCCCCCCKKK....",
      ".....KKBAAACCCWWWWWWWWWWWWWKMMMMMMMMMKWWWCCCCKKKK.....",
      ".....KKBAAACCCWWWWWWWWWWWWWWMMMMMMMMMWWWWCCCBKKK......",
      ".....KKBAACCCCWWWWWWWWWWWWWWMMMMMMMMMWWWWCCABKK.......",
      ".....KKBAACCCCWWWWWWWWWWWWWWWWKKKKKWWWWWWWCABKKK......",
      ".....KKBACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCABBKK......",
      "....KKKBACCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCABBKKK.....",
      "....KKBBCCCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWABBBKK.....",
      "...KKKBACCCCCWWWWWWCWWWWWWWWWWWWWWWWWWWWWWWAABBKKK....",
      "...KKBBACCCCCWWWWCCCWWWWWCWWWWWWWWWCCWWWWWWCAABBKK....",
      "..KKKBACCCCCWWWWCCCWWWWCCCCWWWWWWWCCCCCWWWWWAABBKKK...",
      "..KKBBACCCCCWWWCCCCWWWCCCCCCWWWWWCCCCCCCCCWWCAABBKK...",
      ".KKKBACCCCCCWCCCCCCWCCCCCCCCCWWWCCCCCCCCCCCCCAAABKKK..",
      ".KKBBACCCCCCCCCCCCCCCCCCACCCCCWCCCCCCCAACCCCCCAAABKK..",
      "KKKBACCCCAACCCCCCCCCCCAAAAACCCCCCCCCAAAAAACCCCAAABKKK.",
      "KKBBACCAAAAACCCCCCCCAAAAAAAAACCCCCAAAABAAAAAACCAAABKK.",
      "KKBAAAAAAAAAACCCCCAAAAAAAAAAAAACAAAAABBBAAAAAAAAABBKK.",
      "KKKKBBAAAAAAAACCAAAAAAABAAAAAAAAAAAABBBBBAAAAAAABBKKK.",
      ".KKKKKBBBBAAAAAAAAAAABBBBBAAAAAAAABBBBBKBBBAAABBBKKK..",
      "...KKKKKBBBAAAAAAAABBBBBBBBBAAAAABBBBBKKKKBBABBBKKK...",
      ".....KKKKKBBAAAAABBBBBBBKBBBBBAABBBBBKKKKKKBBBBKKK....",
      ".......KKKKBBAABBBBBBBKKKKKBBBBBBBBBKKK..KKKKBKKK.....",
      ".........KKKBBBBBBBBKKKKKKKKBBBBBBBKKK....KKKKKK......",
      "..........KKKBBBBBKKKKK...KKKKBBBBKKK.......KKK.......",
      "...........KKKBBKKKKK......KKKKKBKKK..................",
      "............KKKKKKK..........KKKKKK...................",
      ".............KKKK..............KKK...................."
    ] };

    const tongue = { x: 26, y: 27, rows: [
      "....KKK....",
      "...KEEMK...",
      "..KrEErMK..",
      ".KrrEErrMK.",
      "KrrrEErrrMK",
      "KrrrEErrrMK",
      "KrrrrrrrrMK",
      "KrrpppprrMK",
      "KMrpppprMMK",
      ".KMppppMMK.",
      "..KMrrMMK..",
      "...KMMMK...",
      "....KKK...."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 13, y + 11, 1, 1);
    }

    function bend(part, shift, dy = 0) {
      part.rows.forEach((row, j) => {
        const dx = Math.round(shift(j, part.y + j));
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const phase = t * Math.PI / 24;
      const bob = Math.round(2 * Math.sin(phase));
      bend(sheet, (_, y) => Math.max(0, y - 28) * Math.sin(phase * 2 + y / 5) / 8, bob);
      const length = Math.round(12 * Math.max(0, Math.sin(phase)));
      tongue.rows.forEach((row, j) => {
        const y = tongue.y + j + length - 12;
        if (y < 28) return;
        for (let i = 0; i < row.length; i++) dot(tongue.x + i, y + bob, row[i]);
      });
      return canvas;
    };
  })();
  SPRITES['ghost'] = ghost_16bit;

  // ---------- golem：苔岩のゴーレム（魔物 / batch:31） ----------
  const golem_16bit = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 77;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#4b4147", B: "#716875", S: "#9b9193",
      A: "#beb3aa", C: "#ece0c3", W: "#fffefd", G: "#ffbf2f",
      Y: "#fff28a", O: "#ca7026", V: "#23462b", N: "#458436",
      U: "#83be43", L: "#cfe855"
    };

    const core = { x: 17, y: 25, rows: [
      ".............KKKKKKKKKKKKK..................",
      "..........KKKKKKKKKKKKKKKKKKKKKKKKKK........",
      "......KKKKKKKKDDDDDDDDDDDKKKKKKKKKKKK.......",
      "...KKKKKKKKDDDDDDDDDDDDDDDDDDDDDDDDKKK......",
      ".KKKKKKDDDDDDDDDDDDDDDDDDDDDDDDDDDDDKKKK....",
      "KKKKDDDDDDDDDDDDDDDDDDDDDDDDDDDDBBDDDKKKK...",
      "KKDDDDDDDDDDDDDDDDDDDDDDDDDDBBBBBBDDDDDKKK..",
      "KKDDDDDDDDDDDDDDDDDDDDDDBBBBBBBBBBDDDDDDKKK.",
      "KKDDDBBBBBBBDDDDDDDDBBBBBBBBBBBBBBDDDDDDDKKK",
      "KKDDDDBBBBBBBBBBBBBBBBBBBBBBBBBBBBBDDDDDDDKK",
      "KKDDDDBBBBBBBBBBBBBBBBBBBBBBBBBBAABDDDDDDDKK",
      "KKDDDDDBAAAABBBBBBBBBBBBBBBBAAAAAABDDDDDDDKK",
      "KKDDDDDBBAAAAAAAAAABBBBBAAAAAAAAAABDDDDDDDKK",
      "KKDDDDDDBAAAAAAAAAAAAAAAAAAAAAASSBBDDDDDDDKK",
      "KKDDDDDDBBSSAAAAAAAAAADAAAAASSSSSBBDDDDDDDKK",
      "KKDDDDDDDBBSSSSSAAAADDODDASSSSSSSBBDDDDDDDKK",
      "KKDDDDDDDBBASSSSSSDDOYYGODDSSSSSBBBBDDDDDKKK",
      "KKDDDDDDDDBBASSSSDDOOYYGOODDSSSSBBBBDDDDDKK.",
      "KKDDDDDDDDBBBBSSSSDDOGGGODDSSSBBBBBBDDDDDKK.",
      "KKDDDDDDDDDBBBBBSSSDDOOODDSSBBBBBBBBDDDDDKK.",
      "KKDDDDDDDDDBBBBBBBSSDDODDSBBBBDDBBBDDDDDDKK.",
      "KKDDDDDDDDDDBDDBBBBBBDDDBBBDDDBBBBDDDDDDDKK.",
      "KKDDDDDDDDDDBBBDDDDBBBDBDDDBBBBBBDDDDDDDKKK.",
      "KKKDDDDDDDDDDBBBBBBDDDDDBBBBBBBDDDDDDDKKKK..",
      ".KKKKDDDDDDDDBBBBBBBBBBBBBBBBBDDDDDDKKKKK...",
      "..KKKDDDDDDDDDDDDDDDDDDDDDDDDDDDDDKKKKK.....",
      "..KKKDDBDDDDDDDDDDDDDDDDDDDDDDDDBDKKK.......",
      "..KKDDDBBBDDDDDDDDDDDDDDDDDDDDDBBDKK........",
      "..KKDDDDDDDDDDDDDDDDDDDDDDDDDDDDBDKKK.......",
      "..KKDDDDDDDDDDBDDKKKKKDDDDDDDDDDBDDKKK......",
      "..KKDSSAAAAAAASDDDKKKKDSSAAAAAAASDDDKK......",
      "..KKDSSAAAAAAASSSDKKKKDSSAAAAAAASSSDKKK.....",
      "..KKDSSSSSSSSBBBBBDKKKDSSSSSSSSBBBBBDKK.....",
      "..KKDSSSSSSSSBBBBBDKKKDSSSSSSSSBBBBBDKK.....",
      "..KKKSSSSSSSSBBBBBDKKKKSSSSSSSSBBBBBDKK.....",
      "...KKDDDDDDDDBBBBBDKKKKDDDDDDDDBBBBBDKK.....",
      "...KKKDDDDDDDDDDDDDKKKKKDDDDDDDDDDDDDKK.....",
      "....KKKKKKKKKKKKKKKKK.KKKKKKKKKKKKKKKKK.....",
      ".....KKKKKKKKKKKKKKK...KKKKKKKKKKKKKKK......"
    ] };

    const shoulders = { x: 9, y: 25, rows: [
      ".......KKKKKKKKKK.......................................",
      "......KKKKKKKKKKKK..........................KKKKK.......",
      ".....KKKBBBBBBBBKKK........................KKKKKKKKK....",
      "....KKKBBBSSSSBBBKKK.....................KKKKBBBKKKKK...",
      "...KKKBSSSSSSSSSSBKKK...................KKKKBBBSSBBKKK..",
      "..KKKSSSSSSSAAAASBBKKK.................KKKBBBSSSSSBBKK..",
      ".KKKBSSAAAAAAAAAASBBKK.................KKBBSAAAAASSBKKK.",
      ".KKBSSAAAAAAAAAAAABBKK.................KKBBSAAAAASSBBKK.",
      ".KKBSSAAAAAAAAAAASSBKK.................KKBBSSSSSSSSSBKKK",
      ".KKSSAAAAAAAAAAASSSBKKK................KKBBSSSSSSSSSSBKK",
      "KKKSSAAAAAABAASSSSBBBKK................KKBBSSSSSSSSSBBKK",
      "KKSSAAAAASBSSSSSSBBBBKK................KKKBSSSSSSSSSBBKK",
      "KKSSSSSSSSBSSSSSSBBBBKK.................KKBSSSSSSSSBBBKK",
      "KKBSSSSSSBSSSSSSBBBBBKK.................KKBBBBSSSSBBBBKK",
      "KKBBBSSSSSSSSSSBBBBBKKK.................KKBBBBBBBBBBBKKK",
      "KKBBBBBSSSSBBBBBBBBKKK..................KKBBBBBBBBBBBKK.",
      "KKKBBBBBBBBBBBBBBKKKK...................KKKBBBBBBBBBBKK.",
      ".KKKKBBBBBBBBBBBKKKK.....................KKKBBBBBBBKKKK.",
      "..KKKKKKKKKKKKKKKK........................KKKKBBKKKKKK..",
      "....KKKKKKKKKKKKK..........................KKKKKKKKK....",
      ".............................................KKKK......."
    ] };

    const head = { x: 23, y: 12, rows: [
      "..............KKKKKKKKKK........",
      "......KKKKKKKKKKKKKKKKKKKK......",
      ".....KKKKKKKKKKAAAAAAAAKKKKK....",
      "...KKKKAAAAAAAAABAAAAAAAAKKKK...",
      "..KKKKAACCCCCCCBBBAAAAAAAAAKKK..",
      ".KKKDAAACCCCCCBBBBAAAAAAAAAAKKK.",
      "KKKDACCCCCCAAAABBBBAAAAAAASSDKK.",
      "KKBAAAAAAAAAAAAABBAAAAAAAAAADKK.",
      "KKBSSSAAAAAAAAAABBAAAAAAAAAASKK.",
      "KKBSSSSSAAAAAAABBAAAAAAAAAAASKK.",
      "KKBSSSSSAAAAAAABAAAAAAAAAAAASKK.",
      "KKBDSSSSKKKKAAAAAKKKKKKKKKKKBKKK",
      "KKBDDSSSKKKKKKKKKKKKKKKKKKKKBDKK",
      "KKDSDDSSKKOOOOOKKKKKKOOOOOKKBDKK",
      "KKDSDDDSKKYYGGGKKKKKKYYGGGKKBDKK",
      "KKDSDDDSKKWYYGGKKKKKKWYYGGKKDDKK",
      "KKDSSDDSKKGGGGOOKKKKKGGGOOKKDDKK",
      "KKDBSDSSSKKKKKKKKKKKKKKKKKKSDDKK",
      "KKDBBDSSSBSSBBBBBBBBBBBBBSSSDDKK",
      "KKDDBBBBSBBSSSSBBBBBBSSSSSSSDKKK",
      "KKKDDDBBBBBSSSSSSSSSSSSSSSSDKKK.",
      ".KKKDDDBBBBBSSSSSSSSSSSSSSSDKK..",
      "..KKKDDDDBBBBBBBBBBBBBBBBDDKKK..",
      "...KKKKDDDDDDDDDDDDDDDDDDDKKK...",
      "....KKKKDDDDDDDDDKKKKKKKKKKK....",
      "......KKKKKKKKKKKKKKKKKKKKK.....",
      ".......KKKKKKKKKKK.............."
    ] };

    const fist = { x: 7, y: 38, rows: [
      ".....KKKKKKKKKKKK......",
      "....KKKKKKKKKKKKKK.....",
      "...KKKDDDDDBBBBBKKKK...",
      "..KKKDBAAAAAAAAABKKKK..",
      ".KKKDBACCCCCAAAABBDKKK.",
      "KKKBBSACCCCCAAASSBBDKKK",
      "KKBBSAAAAAAAAAASSBDBDKK",
      "KKBSAAAAAAAAAASSDDDDDKK",
      "KKBBSSAAAAASSSDDAASDDKK",
      "KKBBSSSSSSSSDSDDSSSDDKK",
      "KKBBBSSSSSSDSSSDSSSDDKK",
      "KKBBBSSSSSSDSSSDDDDDDKK",
      "KKBBBBSDDSDSDDSBDDDDDKK",
      "KKBBBBSDDSSSDDBBDDDDDKK",
      "KKDBBBBDDBBBDDBBBBDDDKK",
      "KKDDBBBDDBBBDDBBBDDDKKK",
      "KKKDDDBBBBBBBBBBDDDKKK.",
      ".KKKDDDDDDDDDDDDDDDKK..",
      "..KKKKDDDDDDDDDDDDKKK..",
      "...KKKKKKKKDDDDDDKKK...",
      ".....KKKKKKKKKKKKKK....",
      "..........KKKKKKKK....."
    ] };

    const forearm = { x: 47, y: 36, rows: [
      ".......KKKKK.........",
      ".....KKKKKKKKKKK.....",
      "...KKKKKDDDKKKKKK....",
      "..KKKKDDDAAAAAAKKK...",
      ".KKKDDDBAAAAAAAAKKK..",
      ".KKDDBSACCCCCAAABKKK.",
      ".KKBBSAACCCCCAAAADKKK",
      "KKKBBDDAAAAAAAAAASDKK",
      "KKDDDDDDAAAAAASSSSDKK",
      "KKDSSSSDSSSSSSSSSBDKK",
      "KKDSSSSDDSSSSSSSSBDKK",
      "KKDSSSSDDSSSSSDSBDDKK",
      "KKDDDDDDSDDSSSDSBDKKK",
      "KKDDDDDDBDDSSBDBBDKK.",
      "KKKDDDDBBDDBBBDBDDKK.",
      ".KKKDBBBBDDBBBBDDDKK.",
      "..KKDDDDDBBBBDDDDKKK.",
      "..KKKDDDDDDDDDDDKKK..",
      "...KKKKKKDDDDDKKKK...",
      "....KKKKKKKKKKKKK....",
      "........KKKKKKK......"
    ] };

    const moss = { x: 10, y: 25, rows: [
      ".......KKK............................................",
      ".....KKNNNKKK................................KKKKK....",
      "...KKNLLLLNNNK..............................KVUUUVK...",
      "..KNUULLLLNNNNK............................KVNUUUNVK..",
      "..KNUUUUUNNNNNVK..........................KVVNNNNNVVK.",
      ".KVNNNNNNNNNNNNVK..........................KVNNNNNVVK.",
      ".KNNNVNNNVVVVVVVK..........................KVVVVVVVVVK",
      "KVNVVVVNVVVVVVVK............................KVVKKVVVK.",
      ".KVVVVVKVVVKKVVK.............................KK..KVK..",
      ".KVVVKKKVVVK.KK...................................K...",
      "..KVVK..KVK...........................................",
      "..KVK....K............................................",
      "...K.................................................."
    ] };

    const sprout = { x: 11, y: 18, rows: [
      ".......KKK.",
      ".KK...KNNNK",
      "KUUK.KNUUNK",
      "KNUUKNUUNK.",
      "KNNUNNNKK..",
      ".KKNNNNK...",
      "...KVVK....",
      "...KVVK....",
      "...KVVK....",
      "....KK....."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x, y, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 40;
      const raise = [0,0,1,2,4,6,8,9,9,9,9,8,7,5,3,2,1,0][t] || 0;
      paint(core);
      paint(shoulders);
      paint(head);
      paint(fist);

      const sway = Math.sin(t * Math.PI / 10);
      sprout.rows.forEach((row, j) => {
        const dx = Math.round(2 * sway * (1 - j / sprout.rows.length));
        for (let i = 0; i < row.length; i++) dot(sprout.x + i + dx, sprout.y + j, row[i]);
      });
      paint(moss, Math.round(sway));
      paint(forearm, Math.round(raise / 5), -raise);
      return canvas;
    };
  })();
  SPRITES['golem'] = golem_16bit;

  // ---------- dragon：ドラゴン（魔物 / batch:831） ----------
  const dragon_16bit = (() => {
    // ドラゴン　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 75;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", H: "#733828", J: "#aa5128",
      T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e",
      F: "#fff2ce", V: "#154336", N: "#248340", U: "#43bb49",
      L: "#96ed59"
    };

    const tail = { x: -3, y: 32, rows: [
      ".....KKKKKKK....................",
      "...KKKKKKKKKK...................",
      "..KKKKVVLLVKK.......KKK.........",
      ".KKKVVLLLLKKK......KKKKKK.......",
      ".KKVULLLLKKK......KKKVKKKK......",
      ".KKVULLVVKK.....KKKKVVVVKKKK....",
      "KKKVUUUNVKKK...KKKKVVNVVVKKKK...",
      "KKVVUUUNVVKKKKKKKVVVNNNVVVVKKK..",
      "KKVNUUUUNVVKKKKKVVVNNNNNNVVVKK..",
      "KKVNNUUUNVVVVKKVVNNNNNNNNNVVKKK.",
      "KKKNNUUUNNNVVVVVNNNNNNNNNNNVVKK.",
      ".KKVNNUUUUNNNVVNNNNNNNNNNNNVVKK.",
      ".KKKVNUUUUUUNNNNNUUUUNNNNNVVVKK.",
      "..KKVNNUUUUUUUUUUUUUNNNNNNVVVKKK",
      "..KKKVNNNUUUUUUUUUUUNNNNNVVVVVKK",
      "...KKVVVNNNUUUUUUUUNNNNNNVVVVVKK",
      "...KKKKVVVNNNNNNNNNNNNNNVVVVVVKK",
      "....KKKKKVVVNNNNNNNNNNNNVVVVKKKK",
      "......KKKKKVVVVVVVVVVVVVVKKKKKK.",
      "........KKKKKKKKKKKKKKKKKKKKK...",
      "..........KKKKKKKKKKKKKKKK......"
    ] };

    const rearWing = { x: 20, y: 2, rows: [
      ".............K............",
      "...........KKVK...........",
      ".........KKVVVK...........",
      ".......KKVVVNVK...........",
      "......KVVVNNNVK...........",
      ".....KVVVNNNNVK...........",
      "....KVVNNNNTNVK...........",
      "....KVNNNNTTNVVK..........",
      "...KVVNNNTTTNNVK..........",
      "..KVVNNNTTTTNNVK..........",
      "..KVVNNTTTTTNNVK..........",
      ".KVVNNNTTTTTTNVK..........",
      ".KVVNNNTTTTTTNVK..........",
      ".KVNNNNTTTTTTNVK..........",
      ".KVNNNTTTTTTTNNVK.........",
      ".KVNNNTTTTTTTNNNVK........",
      ".KVNNNTTTTTTTTNNNVK.......",
      "KVVNNNVTTTTTTTTNNNVK......",
      "KVVNNVVVTTTTTTTTNNNVK.....",
      "KVVNVVKVVNTTTTTTTNNNK.....",
      "KVVVKK.KVVNTTTNNVVNNNK....",
      "KVKK....KVVNNVVVVKVVNNK...",
      ".K.......KVVVVVKK.KVVVNK..",
      "..........KVVKK....KVVVVK.",
      "...........KK.......KVVVVK",
      ".....................KKKK."
    ] };

    const wing = { x: -4, y: 7, rows: [
      ".................KKKKKKK.......",
      "...............KKVVVVVVVK......",
      ".............KKVVVVUUUVK.......",
      "...........KKVVUUUUUUKK........",
      "..........KVVUUUUUUUVK.........",
      ".........KVVULLUUJUVVK.........",
      "........KVUULLLJYJUVVK.........",
      ".......KVUULLLJYYJUVVK.........",
      "......KVULLLLJYYYJUVK..........",
      ".....KVVLLLLYYYYJUVVK..........",
      "....KVVLLLJYYYYNNUVVK..........",
      "....KVULLJYYYYYNNNUVK..........",
      "...KVUUUUYYYYYYYNNUVVK.........",
      "...KVUUUYYYYYYYYNNNUVK.........",
      "..KVUUUJYYYYYIIYYNNNUVK........",
      "..KVUUJYYYYYYIIIYYNNUUVK.......",
      ".KVUUUYYYYJJJYIIIYNNNUVVK......",
      ".KVUUJJJJUUUJYYIIIYNNNUVK......",
      ".KVUUUVVVVVVJJYYIIIYNNJUVK.....",
      ".KUUUVVVVVVVUJYYYIIYNNNUUVK....",
      ".KUVVVKKKKKVUJYYYJUUJNNJUUUK...",
      "KVVVVK....KVUJYJUUVUUUUJJUUUK..",
      "KVVKK.....KVUJUUVVVVVUUUUUUUUK.",
      "KVK.......KVUUUVVVKKVVVUUUUUVVK",
      ".K........KVUVVVKK..KKVVVUUVVK.",
      "..........KVVVKK......KKVVVVVK.",
      "..........KVKK..........KKVVK..",
      "...........K..............KK..."
    ] };

    const body = { x: 9, y: 14, rows: [
      ".......................KKKKKKK................",
      "..................KKKKKKKKKKKKK...............",
      ".................KKKKKKKVVVVVKK...............",
      ".................KKVVVVVVVVVVKK...............",
      ".................KKVNNNNVVVVVKK...............",
      "................KKKVNNNNNNNNVKK...............",
      "................KKVVNNNNNUNNVKK...............",
      "................KKVVNNNNUUNNVKK...............",
      "................KKVNNNUUUUNNVKK...............",
      "................KKVNNUUUUUHHHKKK..............",
      "...............KKKVNUUHHHHGGHHKK..............",
      "...............KKVNUUUHGGGGGGHKKK.............",
      "..............KKKNNUUUHGGGGGGHHKKK............",
      "............KKKKKNUUUHHGGGGGGGHHKK............",
      "..........KKKKKVNNUUUHGYYYYYYYGHKKK...........",
      "........KKKKKVVNVVUUUHGYYYYYYYGHHKKK..........",
      ".......KKKKVVNNNNNVVVHGYYYYYYYYGHHKK..........",
      ".....KKKKVVVNNNVUUNNVHTTTTTTTTTGGHKKK.........",
      "....KKKKVVNNNNUVUUUUVGYYYYYYYYYYGHHKK.........",
      "...KKKVVUUUUUNUVUUUVVGYYYYYYYYYYGGHKK.........",
      "..KKKVUUUUUUUUUNNUVVNVYYYYYYYYYYYGHKK.........",
      "..KKUUUUUULLLLUUUNNNNVYYYYYYYYYYYGHKK.........",
      ".KKKUUULLLLLLLLUUNNUNNGTTTTTTTTTTTHKK.........",
      ".KKUUUULLLLUULLLUUNUNNVYYYYYYYYYYGHKK.........",
      ".KKUUUUUUUUUUULLLUNUUNVYYYYYYYYYYGHKKKK.......",
      "KKKUUUUUUUUUUUULLVNUUNVYYYYYYYYYGGHVKKKKK.....",
      "KKVUUUUUUUUUUUUUUVNUUNNVYYYYYYYYGNNNNNKKKK....",
      "KKVUUUUUUUUUUUUUUVNUUNNVTTTTTTTUUUUUUUNNKKK...",
      "KKVNUUUUUUVVVUUUUVNUUUNVGYYYYYUUUUUUUUUNNKK...",
      "KKKVUUUUUUUUUUVVUVVUUUNVGGYYYUUUUUUUUUUUNKKK..",
      ".KKVVNUUUUUUUUUVVVVNNNNVGGYYYUUUUUUUUUUUNVKK..",
      ".KKVVNNUUUUUUUUNNVVVNNNVHGGYGUUUUUUUUUUUNVKK..",
      ".KKKVNNUUUUUUUUIINVVNNNVHGGGGVUUUUUUIIUNNVKK..",
      "..KKKVNUUUUUUUIIIIIVVVVVHHGGGGVUUUIIIIIIIKKK..",
      "...KKVNUUUUUNIIIIIIIVVNNNHGGHHVVVIIIHIIIHIKKK.",
      "...KKVNNNNNNNIIIHIIHINNNNHHHVVKVVIIIHIIIHIIKKK",
      "...KKVVVVVVVVIIIHIIHIIVVVVVKKKKKIIIIHIIIHIIIKK",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
      "....KKKKKKKKKKKKKKKKKKKKKKKK...KKKKKKKKKKKKKK."
    ] };

    const head = { x: 17, y: -2, rows: [
      ".KKKKKK...............................",
      "KKKKKKKKK.KKKKK.......................",
      "KKHHHHKKKKKKKKKKKK....................",
      "KKHIFIHHKKKHHHKKKKK...................",
      "KKKIFFIIHKKHIIHHHKKK..................",
      ".KKHIFFFIIHHIIIIIHKKKK................",
      ".KKHIFFFFIIHHIIIIIHKKKK...............",
      ".KKKHFFFFFIIHIIIIIIHHKKK..............",
      "..KKHIFFFFFIHIIIIIIIHHKKK.............",
      "..KKKHIFFFFIIHVVVVVVIHHKK.............",
      "...KKKHFFFFFIHNNNNNNVVHKKKK...........",
      "....KKKIFFFFIIHUUUUNNNVVKKKK..........",
      "...KKKVHIFFFFIHLLLLLLLUNVVKKK.........",
      "...KKVVNHIIIHHHLLLLLLLLUNNVKK.........",
      "..KKKVNNUHHHHHLLLLLLLLLLUNNKKK........",
      ".KKKVVNNUULLLLLLLLLUUKKKKUNVKK........",
      ".KKVVNNUUUULLLLLUUUWKKKWWKUNKKKK......",
      "KKKVNNUUUUUUULLUUUWWKKKWWKWUVKKKKK....",
      "KKVVVNNUUUUUUUUUUWWWKKKKKKWWNVVKKKK...",
      "KKKKVVNNNUUUUUUUUWWWKKKKKKWWUNVVVKKK..",
      ".KKKKVVVNNUUUUUUUWWWKKKKKKWWLLLNVVKKK.",
      "..KKVVVVNUUUUUUUUUWWKHHHHKWLLLLLLNVKK.",
      "..KKVVVNNUUUUUUUUUUWWKKKKWLLLVVLLLVKKK",
      ".KKKVVNNUUUUUUUUUUUUUWWWLLLLLVVUUUNVKK",
      ".KKVVNNNVVNNUUUUUUUUUUUUUUUUUUUUUUNVKK",
      ".KKVVVKVVNNNUUUUUUUUUVVVUUUUUIVVVVVKKK",
      ".KKKKKKVVNNNNUUUNNNIIIIIVVVVVVIINVVKK.",
      "..KKKKVVNNNNNNNVVVNNIIIIIIIIIIIIVVKKK.",
      "....KKKVNNNVVVVVKKKVNNIIIIIIIIIVVKKK..",
      ".....KKKKVVVKKKKKKKKKVVVVVVVKKKKKKK...",
      "......KKKKKKKKKKK.KKKKKKKKKKKKKKKK....",
      "........KKKKK.......KKKKKKKKK........."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 13, y + 13, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const i = Math.round(c * x + s * y + cx - part.x);
          const j = Math.round(c * y - s * x + cy - part.y);
          if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
        }
      }
    }

    function bend(part, shift, dy = 0) {
      part.rows.forEach((row, j) => {
        const dx = Math.round(shift(j, part.y + j));
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const breath = Math.sin(t * Math.PI / 24);
      const y = Math.round(breath);
      const flap = Math.sin(t * Math.PI / 12);
      bend(tail, (j, row) => Math.max(0, 43 - row) * Math.sin(t * Math.PI / 24 - .7) * .10);
      tilt(rearWing, 34, 28, -.06 * flap, -21, -4);
      tilt(wing, 22, 29, .115 * flap, -1, -1);
      paint(body);
      paint(head, 0, y);
      return canvas;
    };
  })();
  SPRITES['dragon'] = dragon_16bit;

  // ---------- owl：夜ふかしのフクロウ（動物 / batch:141） ----------
  const owl_16bit = (() => {
    // 夜ふかしのフクロウ　12fps・64コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 74;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", H: "#733828", J: "#aa5128",
      O: "#ca7026", T: "#ea9647", G: "#ffbf2f", Y: "#fff28a",
      I: "#ffdf9e", F: "#fff2ce"
    };

    const owl = { x: -2, y: -2, rows: [
      "..............................................KKK.........",
      ".....KKK....................................KKKKKK........",
      "....KKKKKK............KKKKKKKKKKK..........KKKKHKK........",
      "....KKHKKKKK......KKKKKKKKKKKKKKKKKKK....KKKKHHHKK........",
      "....KKHHHKKKKK.KKKKKKKKJJJJJJJJJKKKKKKKKKKKKHHHHKK........",
      "....KKKHHTHKKKKKKKKOOOOOOOOOOOOOJJJJKKKKKKHHHTHHKK........",
      ".....KKHHTTTHKKKOOOOOOOOOOOOOOOOOOOJJJJKKHHHTTHHKK........",
      ".....KKHHHTTTHOOOOOOOOOOOOOOOOOOOOOOOJJHHHHTTHHKKK........",
      ".....KKKHHTTTTTHOOOOOOOOOOOOOOOOOOOOOOHHHTTTTHHKK.........",
      "......KKHHHHTTTTHHOOOOOOOOOOOOOOOOOOHHHHTTTTHHHKK.........",
      "......KKHHHHHHTTTTHHOOOOOOOOOOOOOOOHHFFFFFTTHHHKK.........",
      "......KKHHHHHHHHHTIFFFFFOOOOOOOOOOOFFFFFFFFFHHHKK.........",
      "......KKOHHHHHHIFFFFFFFFFFFOOOOOOOOFFFFFFFFFFFHKK.........",
      ".....KKKOHHHHIIFFFFFFFFFFFFFOOOOOOOOFFFFFFFFFFFKKK........",
      ".....KKHOHHHIIFFFFFFFFFFFFFOOOOOOOOOOFFFFFFFFFFIKK........",
      ".....KKOOOHIIFFFFFFFFFFFFFOOOOOOOOOOOFFFFFFFFFFFKKK.......",
      "....KKKOOOIIFFFFFFFFFFFFFFFOOOOOOOOOFFFFFFFFFFFFIKK.......",
      "....KKHOOIIIFFFFFFFFFFFFFFFOOOOOOOOOFFFFFFFFFFFFFKKK......",
      "....KKHJOIIIFFFFFFFFFFFFFFFFOOOOOOOFFFFFFFFFFFFFFIKK......",
      "....KKHJIIIFFFFFFFFFFFFFFFFFFOOOOOOFFFFFFFFFFFFFFIKK......",
      "....KKHJIIIFFFFFFFFFFFFFFFFFFOOOOOOFFFFFFFFFFFFFFIKK......",
      "....KKHJIIIFFFFFFFFFFFFFFFFFFIOOOOFFFFFFFFFFFFFFFIKK......",
      "....KKKHIIIIFFFFFFFFFFFFFFFFFIIOOOFFFFFFFFFFFFFFIIKK......",
      ".....KKHIIIIFFFFFFFFFFFFFFFFFFIOOFFFFFFFFFFFFFFFIKKK......",
      ".....KKHHIIIFFFFFFFFFFFFFFFFFFIIHHHHHFFFFFFFFFFIIKK.......",
      ".....KKKHIIIIFFFFFFFFFFFFFFHGGGGGGGGFFFFFFFFFFFIKKK.......",
      ".....KKKHHIIIIFFFFFFFFFFFFFFHGGGGGGHFFFFFFFFFFIIKK........",
      ".....KKHHHHIIIIFFFFFFFFFFFFFIHGGGGGFFFFFFFFFIIIKKK........",
      ".....KKHHJHHIIIIFFFFFFFFFFFIIJHGGGHIIFFFFFIIIIKKK.........",
      ".....KKHHJJHHIIIIIIFFFFFIIIIJJHHGHJIIIIIIIIIJKKK..........",
      "....KKKHHJTTTHHIIIIIIIIIIIJJJJJHHHJJJIIIIIIJJKK...........",
      "....KKHHTTTTTJHHHHIIIIIJJJJJJJJJHJJJHHHHHIIJJKKK..........",
      "....KKHHTTTJJJJJHHHHHHHJJJJJJJJJHHHHHHHFFIIJJHKK..........",
      "....KKHHHJJJJJJJJOOHHHHHHHHHHHHHHHHHFFFFFIITJHKK..........",
      "...KKKHHJJJJJJJOOOOHHHFFHHHHHHHFFFFFFFFFFIITJHKK..........",
      "...KKHHHJJJJJOOOOOJHHHHFFFFFFFFFFFFFFFFFFIITJHKK..........",
      "...KKHHHJJJOOOOOJJJHHHHFOOFFFFOOFFFFFFFFIIITJHKK..........",
      "...KKHHHJJOOOOJJJJHHHHFFOOOOOOOOFFFFFFFFIIITJKKK..........",
      "...KKKHHJJOOJJJJJHHHHFFFFOOOOOOFFFFFFFFIIIIJHKK...........",
      "....KKHHJJJJJJJJHHHHFFFFFFFOOFFFFFFFFFFIIITJHKK...........",
      "....KKKHJJJJJJHHHHHIIFFFFFFFFFFTTFFFFTTIIITHKKK...........",
      ".....KKHHJJJJHHHHHHTIIFFFFFFFFFTTTTTTTTIITHHKK............",
      ".....KKHHHHJHHHHHHOTTIIIFFFFFFFFTTTTTTIITTHKKK............",
      ".....KKKHHHHHHHHHJJOTTIIIIIFFFFFIITTIIITTHHKK.............",
      "......KKHHHHHHHHJJJJJTTIIIIIIIIIIIIIIITTHHKKK.............",
      "......KKKKHHHHHJJJJJJJTTTIIIIIIIIOOOOOTHHKKKKKKKKKKKKKKKK.",
      ".......KKKKKHHHHHJOOOOOTTTTIIIIIOYYYYYOKKKKKKKKKKKKKKKKKKK",
      ".........KKKKKKHHOYYYYYOJTTTTTTHGGGGGGOHKKKKKOOOOOOOOHHHKK",
      "........KKKKKKKKHGGGGGGOHJJJTTTHGGGHHGOHOOOOOOOOOOOOOHHHKK",
      ".KKKKKKKKKKKKKKKHGGGHHGOHHHHHHHHOGGHHOOHOOOOOOOOOOOOOHHHKK",
      "KKKKKKKKKTTTTTTTHOGGHHOOHHHHHHOOHOOHHOHOOOOOOOOHHHHHHHHHKK",
      "KKHOOOOOOOOOOOOOOHOOHHOHOOOOOOOOOHHHHHHHHHHHHHHHHHHHHHHHKK",
      "KKHOOOOOOOOOOOOOOOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKK",
      "KKHOOOOOOOOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKKKKKKK",
      "KKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKKKKKKKKKKKKKKKKKK.",
      "KKHHHHHHHHHHHHHHHHHHHHHHHHKKKKKKKKKKKKKKKKKKKKKKKKK.......",
      "KKHHHHHHHHHHHHKKKKKKKKKKKKKKKKKKKKKKKKK...................",
      "KKKKKKKKKKKKKKKKKKKKKKKKKKK...............................",
      ".KKKKKKKKKKKKKK..........................................."
    ] };

    const eyes = { x: 11, y: 10, rows: [
      ".....GGGGGO.............OOOOO.....",
      "...GGYYYGGGGO.........OGGGGGOOO...",
      "..GYYYYYYKKKGO.......GYYYYYKKKOO..",
      ".GGYYYYWWWWKKKO.....GYYYYKWWWKKKH.",
      ".GYYYYKWWWWKKKKO....GYYYKKWWWKKKK.",
      ".GGYYYKWWWWKKKKO...GGYYYKKWWWKKKK.",
      "GGGYYYKWWWWKKKKO...GGGYKKKKKKKKKKK",
      "HGGGGKKKKKKKKKKKH..GGGGKKKKKKKKKKK",
      "HGGGGKKKKKKKKKKKH..HGGGKKKKKKKKKKK",
      "HGGGGKKKKKKKKKKKH...GGGGKKKKKHHHK.",
      ".OGGGGKKKKKKKKKO....HGGGKKKKKHHHK.",
      ".HOGGGKKKKKHHHKH....HHOGGKKKKKKKH.",
      ".HHOOGKKKKKHHHKH.....HHHOOOKKKHH..",
      "..HHOOOKKKKKKKH.......HHHHHHHHH...",
      "...HHHOOOKKKHH...........HHH......",
      "....HHHHHHHHH.....................",
      ".......HHH........................"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 10, y + 10, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 64;
      paint(owl);
      const slit = [7,5,2,0,0,0,0,0,1,3,6][t - 22] ?? 10;
      eyes.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) {
          if (row[i] === ".") continue;
          const x = eyes.x + i, y = eyes.y + j;
          const dy = Math.abs(y - (x < 28 ? 18 : 17));
          const color = dy < slit ? row[i] : dy === slit ? "K" : "T";
          dot(x, y, color);
        }
      });
      return canvas;
    };
  })();
  SPRITES['owl'] = owl_16bit;

  // ---------- pig：豚（動物 / batch:801） ----------
  const pig_16bit = (() => {
    // 豚　12fps・56コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 75;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#59587b", W: "#fffefd",
      M: "#7e1933", P: "#ff82a0", H: "#733828", m: "#933154",
      r: "#e8597f", p: "#ffa4b6", u: "#ffe1dc"
    };

    const curl = { x: -2, y: 6, rows: [
      ".....KKK..........",
      "...KKmmmKK........",
      "..KmmpppmmK.......",
      ".KmmpppppmmK......",
      ".KmpppKpppmK......",
      "KmmppK.KppmmK.....",
      "KmppK.KppppmK.....",
      "KmppK.KppppmK.....",
      "KmppK..KpppK......",
      "KmmppK.KpppK......",
      ".KmpppKppKK.......",
      ".KmmpppppmmK......",
      "..KmmpppmmK.......",
      "...KKmmmPMKK......",
      "....KMPPPPPMKK....",
      ".....KMMPPPPPMKK..",
      "......KKMMPPPPPMK.",
      "........KKMMPPPPMK",
      "..........KKMMPPMK",
      "............KKMMMK",
      "..............KKK."
    ] };

    const pig = { x: 4, y: -1, rows: [
      "............................................K...",
      "...............KKKK........................KMK..",
      "..............KMMMMKKKK...................KMMMK.",
      "..............KMrrrMMMMK.................KMMPMK.",
      "..............KMrprrrrrMK...............KMMPPMMK",
      "..............KMrrpprrrrMK...KKKKKKK..KKMMPPPMMK",
      "...............KrrpppprrrMKKKrrrrrrrKKMMMPPPPMMK",
      "...............KMrrppppprrMpppppupppprrMPPPPPMMK",
      "...............KMrrrpppppprMppuuuuupppppPPPPPPMK",
      "...............KMrrrppppppppMuuuuuuuupppprPPPPMK",
      "...........KKKKKMrrrrppppppppMuuuuuuuuuppppPPPMK",
      ".........KKppppppMrrrrrrrrrrrrMuuuuuuuuuupppPPMK",
      ".......KKpppppppppMrrrrrrrrrrMuuuuuuuuuuuKKppPMK",
      "......KppppuuuuuuuuMrrrrrrrMKKKppppuuuuuKWWKpPMK",
      ".....KpppuuuuuuuuuuMrrrrrrMKKWWKpppppppuKWWKppMK",
      "....KppuuuuuuuuuuuurMrrrrMpKKWWKppppppppKKKKppMK",
      "...KpppuuuuuuuuuuuuppMrMMppKKKKKppppppppKHHKpppK",
      "..KpppuuuuuuuuuuuuupppMppppKKKKKpppppppppKKppppK",
      "..KpppuuuuuuuuuuuumppppppppKHHHKpppppppppppppppK",
      ".KppppuuuuuuuuuuuumrppppppppKKKppppppppppppppppK",
      ".KpppppuuuuuuuuuuumrppppppppppppppppppppppPPPppK",
      ".KpppppuuuuuuuuuuumrppppPPPppppppppppppppPPPPPmK",
      "KmpppppppuuuuuuuuumrrppPPPPPppppppppppppppPPPpmK",
      "KmpppppppppuuuuuuuurrpPPPPPPPpppppppppppppppprK.",
      "KmrppppppppppppppppmrrpPPPPPpppppppppppppppppmK.",
      "KmrppppppppppppppppmrrrpPPPppppppppppppppppprmK.",
      "KmrrppppppppppppppppmrrrppppppppppppppppppprmK..",
      "KMmrppprppppppppppppmmrrrrppppppppppppppprrmmK..",
      ".KmppppprppppppppppppmrrrrrppMpppppppppprrrmK...",
      ".KppppppprpppppppppppmmrrrrrrrMMppppMMMrrrmmK...",
      ".KppppppprrpppppppppppmmmrrrrrrrMMMMrrrrmmmK....",
      ".KppppppprrppppppppppppmmmrrrrrrrrrrrrrmmmK.....",
      ".KppppppprrrrrrrrrrrrrrppmmmmrrrrrrrmmmmKK......",
      ".KppppppprrrrrrrrrrrrrrppppmmmmmmmmmmmMK........",
      ".KppppppprrrrrrrrrrrrrrpppppppmmmmmMMrMK........",
      ".KppppppprrmrrrrrrrrrrrppppppprmmMMpprMK........",
      ".KppppppprrmmmmmrrrrrrrppppppprMMpppprMK........",
      ".KppppppprrMMmmmmmmmmmrppppppprMMpppprMK........",
      ".KppppppprrMMMMMMmmmmmrpppppppKKKpppprMK........",
      ".KrppppprKKKMrpprrMKKKrpppppppK.KpppprMK........",
      ".KKDDDDDKK.KDDDDDDDK.KrKDDDDDKK.KDDDDDDK........",
      "KKDBBBBDDK.KDDDDDDDK.KKDBBBBDDK.KDDDDDDK........",
      "KKDBBBBDDK.KDDDDDDDK.KKDBBBBDDK.KDDDDDDK........",
      "KKKDDDDDKK..KKKKKKK..KKKDDDDDKK..KKKKKK.........",
      ".KKKKKKKKK............KKKKKKKKK.................",
      "..KKKKKKK..............KKKKKKK.................."
    ] };

    const nose = { x: 32, y: 16, rows: [
      "........KKKKKKK........",
      ".....KKKrrPPPPPKKK.....",
      "...KKuuPPuuuuuPPPPKK...",
      "..KruWWWWmuuuuuumPPrK..",
      "..KuuPuummmuuuummmPPK..",
      ".KppPuummmmmuummmmmPPK.",
      "KmppPPummmmmuummmmmPPmK",
      "KmppPPPmmmmmuummmmmPPmK",
      "KmmppPPPmmmuuuPmmmPPmmK",
      ".KmrppPPPmPPPPPPmPPrmK.",
      "..KmmppPPPPPPPPPPPmmK..",
      "...KmmmmrrPPPPPmmmmK...",
      "....KmmmmmmmmmmmmmK....",
      ".....KKKKmmmmmKKKK.....",
      ".........KKKKK........."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 13, y + 16, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const i = Math.round(c * x + s * y + cx - part.x);
          const j = Math.round(c * y - s * x + cy - part.y);
          if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
        }
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 56;
      const sniff = pulse(t, 4, 7, 10, 14) + pulse(t, 16, 20, 21, 28);
      const curlUp = pulse(t, 18, 27, 37, 52);
      tilt(curl, 12, 23, -.26 * curlUp + .08 * Math.sin(t * Math.PI / 7));
      paint(pig);
      tilt(nose, 36, 24, -.12 * sniff, 0, 1 - Math.round(sniff));
      return canvas;
    };
  })();
  SPRITES['pig'] = pig_16bit;

  // ---------- frog：雨宿りのカエル（動物 / batch:281） ----------
  const frog_16bit = (() => {
    // 雨宿りのカエル　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 70;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", P: "#ff8980", H: "#733828",
      I: "#ffdf9e", F: "#fff2ce", V: "#154336", N: "#237942",
      U: "#4db349", L: "#adec55", Q: "#0b5263", n: "#bcf4ff"
    };

    const frog = { x: 1, y: 12, rows: [
      "...............................KKKKKKKK...........",
      "...........KKKKKKKK..........KKKKKKKKKKKK.........",
      ".........KKKKKKKKKKKKK......KKKKUUUUUNKKKK........",
      ".......KKKKKUUUUUNKKKKKKKKKKKKUUUUUUUUUNKKK.......",
      "......KKKKUUUUUUUUUNNKKKKKKKKUUUUUUUUUUUNKKK......",
      "......KKUUUUUUUUUUUUUNNNNNNNUUUUUUUUUUUUUNKKK.....",
      ".....KKKUUUUUUUUUUUUUNNUUUUUUUUUUUUUUUUUUNNKK.....",
      ".....KKUUUUUUUUUUUUUUUNVUUUUUUUUUUUUUUUUUNNKK.....",
      ".....KKUUUUUUUUUUUUUUUNNLLUUUUUUUUUUUUUUUUNKKK....",
      "....KKKUUUUUUUUUUUUUUUNNLLLVUUUUUUUUUUUUUNNVKK....",
      "....KKVUUUUUUUUUUUUUUUNNVLLVUUUUUUUUUUUUUNNVKK....",
      "....KKVUUUUUUUUUUUUUUUNNVLLVUUUUUUUUUUUUUNNVKK....",
      "....KKVNUUUUUUUUUUUUUNNNVLLLNUUUUUUUUUUUNNNKKK....",
      "....KKUVUUUUUUUUUUUUUNNVLLLLVNUUUUUUUUUNNNVKK.....",
      "...KKKUVNNUUUUUUUUUNNNNIFFFFFFFNUUUUUNNNNVVKKK....",
      "...KKVUVVNNNUUUUUNIIFFFFFFFFFFFFFFFNNNNNVVNVKK....",
      "...KKVNUVVNNNNNNIFFFFFFFFFFFFFFFFFFFFFPPPNNVKK....",
      "...KKVNUUVVVPPPIFFFFFFFFFFFFFFFFFFFFPPPPPPPVKK....",
      "...KKKVNUUPPPPPPPFFHHFFFFFFFFFFFFFFFFFPPPNVKKK....",
      "....KKVNNUUUPPPFFFFFFHHFFFFFFHHHHFFFFFFFINVKK.....",
      "....KKKVNNNUIIIFFFFFFFFHHHHHHFFFFFFFFFFFIVKKK.....",
      "...KKKKVVNNNIIIIFFFFFFFFFFFFFFFFFFFFFFFIIVKK......",
      "..KKKKUUVVVNNIIIIFFFFFFFFFFFFFFFFFFFFFIIVNKKK.....",
      "..KKUULLLVVVVNIIIIIIFFFFFFFFFFFFFFFIIIIVUNNKKK....",
      ".KKKULLLLLLVVVVNIIIIIIIIFFFFFFFIIIIIIVUUUUNVKK....",
      ".KKUULLLLLLLLVVVVVIIIIIIIIIIIIIIIIIVUUUUUUNNKK....",
      ".KKUULLLLLLLLLUUVVVVVVVIIIIIIIVVVUUUUUUUUUUNKKK...",
      "KKKUUULLLLLLLUUUUUNNFVVVVVVVFFUUUUUUUUUUUUUNVKK...",
      "KKVUUUUULLLUUUUUUUNNVFFFFFFFFFUUUUUUUUUUUUUNVKK...",
      "KKVUUUUUUUUUUUUUUUNNVFFFFFFFFFVUUUUUUUUUUUNNVKK...",
      "KKVNUUUUUUUUUUUUUNNNVFFFFFFFFFFUUUUUUUUUUUNVKKK...",
      "KKKVUUUUUUUUUUUUUNNVFFFFFFFFFFFVUUUUUUUUUNNVKK....",
      ".KKVNNUUUUUUUUUNNNNVFFFFFFFFFFFVVNUUUUUNNNVVKK....",
      "KKKVVNNNUUUUUUNNNNVVFFFFFFFFFFFFVVVUUUUUUVVKKK....",
      "KKUUUUUUUUUUUUUUNVVFFFFFFFFFFFFFUUUUUUUUUUUKKKKK..",
      "KKUUUUUUUUUUUUUUUVNFFFFFFFFFFFUUUUUUUUUUUUUUUKKKK.",
      "KKUUUUUUUUUUUUUUUUUVFFFFFFFFUUUUUUUUUUUUUUUUUUUKKK",
      "KKKUUUUUUUUUUUUUUUUUVVVFFFFFVUUUUUUUUUUUUUUUUUUUKK",
      ".KKUUUUUUUUUUUUUUUUKKVVVVVKKKKUUUUUUKKUUUUUUUUKKKK",
      ".KKUUUUKKKUUUUUUUKKKKKKKKKKKKKKKUUUKKKKKUUUKKKKKK.",
      ".KKUUKKKKKKKKUUKKKKKKKKKKKK..KKKKUKKKKKKKKKKKKK...",
      ".KKKKKKK.KKKKKKKKK.............KKKKK...KKKKK......",
      "..KKKK......KKKK................KKK..............."
    ] };

    const eyes = { x: 9, y: 16, rows: [
      "......WWW.................WWW.....",
      "...WWWWWWWWW............WWWWWWW...",
      "..WWWWWWWWWWW..........WWWWWKKKW..",
      ".WWWWWWWKKKKWW........WWWWWKKWWKW.",
      ".WWWWWWKKKWWKW........WWWWWKKWWKW.",
      ".WWWWWWKKKWWKW.......WWWWWWKKKKKWW",
      "WWWWWWWKKKKKKWW......WWWWWWKKKKKWW",
      "WWWWWWWKKKKKKWW......WWWWWWKKKKKWW",
      "WWWWWWWKKKKKKWW.......WWWWWKVVVKW.",
      ".WWWWWWKVVVVKW........WWWWWWKKKWW.",
      ".WWWWWWWKKKKWW.........WWWWWWWWW..",
      ".WWWWWWWWWWWWW..........WWWWWWW...",
      "..WWWWWWWWWWW.............WWW.....",
      "...WWWWWWWWW......................",
      "......WWW........................."
    ] };

    const closed = { x: 11, y: 22, rows: [
      ".....................VVVVVVVVVV",
      "VVVVVVVVVVV..........VVVVVVVVVV",
      "VVVVVVVVVVV...................."
    ] };

    const leaf = { x: 1, y: -1, rows: [
      "..........................KKKKKKK....................",
      "..................KKKKKKKKVVVVVVVKK..................",
      "................KKVVVVVVVVUUUUUUVVVKK................",
      "..............KKVVVVUUUUUUUUUUUUUUVVVKKK.............",
      "...........KKKVVVVUUUUUUUUUUUUUUUUUUVVVVKK...........",
      ".........KKVVVNNUUUUUUUUUULLLLUUUUUUUUVVVVKK.........",
      ".......KKVVVNNUUUUUUUUULLLLLLULLLLUUUUUVVVVVKK.......",
      "......KVVVNNUUUUUUULLLLLVLLNNNNNNNLLLLLNNVVVVVK......",
      ".....KVVNNUUUUUULLLLLLLLNVVNNNNNNNNNNNNLLLNVVVVK.....",
      "....KVVNUUUUULLLLLLLUNNNNNNVNNNNNNNNNNNNNNNNNVVVK....",
      "...KVNUUULLLLLLLLUUNNNVVVNNNVVNNNNNNNNNNNNNNNNNVVK...",
      "..KNNNLLLLLLLLUUUUNVVVVVVVVVNNVVNNNNNNNNNNNVVVVVVVK..",
      ".KNNLLLLLLNNNNNNNVVVVVVKKKKVVVVVVNNNNVVVKKKKVVVVVVVK.",
      "KVVVLLLNNNNNNNVVVVVKKKK....KKKVVVVVVVVKK....KKKKKVVVK",
      ".KKNNNNVVVVVVVVKKKK...........KKKVVVKK...........KKK.",
      "..KNNNNNNKKKKKK..................KKK.................",
      "..KNLNNKK............................................",
      "..KVLVK..............................................",
      "..KVLVK..............................................",
      "..KVLVVK.............................................",
      "..KVLVVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVK.............................................",
      "...KVLVVK............................................",
      "...KVVLVK............................................",
      "....KVLVK............................................",
      "....KVLVK............................................",
      "....KVLVK............................................",
      "....KVLVK............................................",
      "....KVLVK............................................",
      "....KVLVKKK..........................................",
      "....KVUUUNNK.........................................",
      "...KULLLLLUNK........................................",
      "..KUULLLLLUUNK.......................................",
      "..KUULLLLLUUNVK......................................",
      "..KUUUUUUUUUNVK......................................",
      "..KVUUUUUUUNVVK......................................",
      "...KVVUUUNNVVK.......................................",
      "....KVVVVVVVK........................................",
      ".....KVVVVKK.........................................",
      ".....KVVVK...........................................",
      "......KKK............................................"
    ] };

    const drip = { x: 46, y: 10, rows: [
      "....K....",
      "...KQK...",
      "...KQQK..",
      "..KQQQK..",
      "..KnnnQK.",
      ".KnWWnnK.",
      "KQnWWnnQK",
      "KQnnnnnQK",
      "KQQnnnQQK",
      ".KQQQQQK.",
      "..KQQQK..",
      "...KKK..."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 7, y + 8, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const k = t % 24;
      paint(frog);
      paint(k >= 14 && k <= 16 ? closed : eyes);
      paint(leaf);
      if (k < 19) {
        const y = Math.floor(Math.max(0, k - 7) ** 2 / 4);
        paint(drip, 0, y);
      }
      return canvas;
    };
  })();
  SPRITES['frog'] = frog_16bit;

  // ---------- fox：森のキツネ（動物 / batch:1） ----------
  const fox_16bit = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 74;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#59587b", W: "#fffefd",
      R: "#ff8d69", G: "#ff9c32", H: "#733828", T: "#bd4825",
      F: "#f47a24", J: "#ffcf6a", L: "#dfac87", I: "#fff0cc",
      Q: "#f58962"
    };

    const tail = { x: 10, y: 24, rows: [
      "......KKK..................",
      ".....KKKKKK................",
      ".....KKIKKKKK..............",
      ".....KKIIIKKKKK............",
      ".....KKIWIIIKKKK...........",
      "....KKKIWWWIIIKKK..........",
      "....KKLIWWWWWIIKKK.........",
      "....KKLIWWWWIIIIKK.........",
      "...KKKIIWWWIIIIIKKK........",
      "...KKLIWWWIIIIIIIKK........",
      "..KKKIIWWWIIIIIIIKK........",
      "..KKIIIIWIIIIIIIIKK........",
      ".KKKIIIIIIIIIIIIIKK........",
      ".KKLLIIIIIIIIIIIIKK........",
      "KKKLLIIIIIIIIIIILKK........",
      "KKLLLLIIILIIIILLLKK........",
      "KKLLLLIIILLIIILLLKKK.......",
      "KKLLLLIILLLLLILLLLKK.......",
      "KKLLLLIILLLLLLLGGLKK.......",
      "KKLLLLILLGGGLLLGGFKK.......",
      "KKLLFFLLLGGGGGLGGFKKK......",
      "KKTTTFLLGGGGGGGGGFKKKK.....",
      "KKTTTFFLGGGGGGGGGFFTKKKK...",
      "KKTTTFFFGGGGGGGGGFFTTKKKK..",
      "KKTTTFFFFGGGGGGGGFFFTTTKKK.",
      "KKKTTTFFFGGGGGGGGGGFFTTTKKK",
      ".KKTTTFFFFGGGGGGGGGFFFTTTKK",
      ".KKTTTTFFFGGGGGGGGFFFFTTTKK",
      ".KKKTTTFFFFGGGGGGFFFFFTTTKK",
      "..KKTTTTFFFFFGGFFFFFFFTTTKK",
      "..KKKTTTTFFFFFFFFFFFFFTTTKK",
      "...KKKTTTTTFFFFFFFFFFFTTTKK",
      "....KKKTTTTTTFFFFFFFFFTTTKK",
      ".....KKKTTTTTTTTTFFFFFTTTKK",
      "......KKKTTTTTTTTTTTTTTTTKK",
      ".......KKKTTTTTTTTTTTTTTTKK",
      "........KKKKTTTTTTTTTTTTTKK",
      ".........KKKKKTTTTTTTTTTTKK",
      "...........KKKKKKKKKKKKKKKK",
      ".............KKKKKKKKKKKKK."
    ] };

    const body = { x: 26, y: 30, rows: [
      "...........KKK....................",
      "..........KKKKKK..................",
      "..........KKFKKKKK................",
      "..........KKFFFKKKKK..............",
      "..........KKFFFFFKKKKK............",
      "..........KKFFFFFFFKKKKK..........",
      "..........KKFFFFFFFFFKKKKK........",
      "..........KKFFFFFFFFFFFKKKK.......",
      ".........KKKFFFLLLLLLLLLLKKKK.....",
      "........KKKFFFFLLLLLLLLLLLKKKK....",
      "........KKFFFFFLLIIIIILLLLLLKKK...",
      ".......KKKFFFFFLLIIIIIIIIIILLKKK..",
      "......KKKFFFFFLLLIIIIIIIIIILLLKK..",
      ".....KKKFFFFFFLLIIIIIIIIIIIILKKK..",
      ".....KKFFFFFFFLLIIIIIIIIIIIILKK...",
      "....KKKFFGFFFFLLIIIIIIIIIIIILKKK..",
      "...KKKGGJJJJGFFLLIIIIWWIIILLLLKK..",
      "..KKKGGJJJGGGGFFLLIIIWWWWILHKKKK..",
      ".KKKGGJJJGGGGGGFLLLIIIWWWILHKKK...",
      ".KKFGJJJGGGGGGGFFLIIIIIIIILHKK....",
      "KKKGGJJFFFFFGGGTFLLIIIIIILLHKK....",
      "KKTFGGFFFFFFFGGTTLLLLIIIILLHKK....",
      "KKTFFFFFFFFFFFGTTTLLLIIILLHHKK....",
      "KKTFFFFFFFFFFFFTTTTLLLIILHHHKK....",
      "KKTFFFFFFFFFFFFTTTTLLLILHHHHKK....",
      "KKTFFFFFFFFFFFFDDTTFLLLHDDDDKK....",
      "KKKTFFFFFFFFFFKDDDDDLLHHDDDDKKK...",
      ".KKTTFFFFFFHHFKKDDDDDFFKKDDDKKKKK.",
      ".KKKTTTTTHHHHHKKDDDDDDTKKDDDDHKKKK",
      "..KKKTTTTDBBBDKKDDDBBBBKKDDDBBBDKK",
      "...KKTTTTDDDDDKKDDDDDDDKKDDDDDDDKK",
      "...KKKKHDDDDDDKKDDDDDDDKKDDDDDDDKK",
      "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKK",
      "......KKKKKKKKKKKKKKKKKKKKKKKKKKK."
    ] };

    const head = { x: 29, y: 11, rows: [
      ".....KKK.............................",
      "...KKKKKKK................KKK........",
      "..KKKKDKKKK.............KKKKKK.......",
      "..KKDDDDDKKK...........KKKKDKK.......",
      "..KKDDDDDDKKKK........KKKDDDKK.......",
      "..KKDDDDDDDKKKK......KKKDDDDKK.......",
      "..KKDDDDFDDDDKKK....KKKDDDDDKK.......",
      "..KKDDFFFGFDDDKKK..KKKDDDDDDKK.......",
      "..KKDFFGGGGFFDDKK.KKKDDDDTDDKK.......",
      "..KKDFFHGGGGGFDKKKKKDDDTTTDDKK.......",
      "..KKDFFHHGGGGGFDKKKDDDTTTHDDKK.......",
      "..KKDFFHQHHGGGGFDKDDTTTHHHDDKK.......",
      "..KKDDFHQQHHGGGGDGGGFHHHHHTDKK.......",
      "..KKDDFFQQQHHGGGGDJJJJJFHHTDKK.......",
      "..KKDDFFHQQQHGGGGFJJJJJJJFTDKK.......",
      "..KKKDFFHQQQHHGGGGJJGGGJJJGDKK.......",
      "...KKDFFHQFQQHFGGGJJJGGGGGGGKKK......",
      "...KKKDFHFFQFFFGGGGGGGGGGGGGFKK......",
      "...KKKDFFFFFFFFGGGGGGGGGGGGGFKKK.....",
      "..KKKFGFFFFFFFFGGGGGGGGGGGGGGFKK.....",
      "..KKFTFFGGFFFFGGGGGGGGGGGGGGGFKKKKKK.",
      ".KKKTTTTFFFGGGGGGGGGGGGGGGGGGFFKKKKKK",
      ".KKFTTTTTFFFFGGGGGGGGGGGGGGGIIKBBBKKK",
      "KKKTTTTTTFLFFFLGGGGGGGGGGGIIWWKKKKKKK",
      "KKTTTTTTLLIILFLRRRRGGGGGIIWWWWKKKKKKK",
      "KKKKFTLLIIIIIILRRRRGGGIIWWWWWWWKKKKKK",
      ".KKFLLIIIIIIIIIIIIIIIIIIIIIIIHHHKKKKK",
      ".KKKFLLLIIIIIIIIIIIIIIIIIIHHHIIILKKK.",
      "..KKKKFLLLLIIIIIIIIIIIIIIIIIIILLKKK..",
      "...KKKKKFLLLLLLIIIIIIIIIIIIILLKKKK...",
      ".....KKKKKKLLLLLLLLLLLLLLLLLLKKKK....",
      ".......KKKKKKKKKKLLLLLLLLKKKKKK......",
      "..........KKKKKKKKKKKKKKKKKKKK.......",
      "................KKKKKKKKKK..........."
    ] };

    const eye = { x: 48, y: 28, rows: [
      "..KKK.",
      ".KKKKK",
      "KKWWKK",
      "KKWWKK",
      "KKKKKK",
      ".KDDDK",
      ".KHHHK",
      "..KKK."
    ] };

    const closed = { x: 49, y: 32, rows: [
      "K...K",
      "KKKKK",
      ".KKK."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x, y, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const sway = Math.round(4 * Math.sin((frame % 32) * Math.PI / 16 - 0.8));
      const bends = sway < 0 ? [14, 10, 8, 5] : [16, 8, 5, 3];
      tail.rows.forEach((row, j) => {
        let dx = Math.round(-3 * Math.min(1, (39 - j) / 14));
        for (let k = 0; k < Math.abs(sway); k++) {
          if (j < bends[k]) dx += Math.sign(sway);
        }
        for (let i = 0; i < row.length; i++) {
          dot(tail.x + i + dx, tail.y + j, row[i]);
        }
      });
      paint(body);
      paint(head);
      const blink = frame % 48;
      paint(blink === 31 || blink === 32 ? closed : eye);
      return canvas;
    };
  })();
  SPRITES['fox'] = fox_16bit;

  // ---------- octopus：タコ（動物 / batch:911） ----------
  const octopus_16bit = (() => {
    // タコ　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 76;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", W: "#fffefd", M: "#731634",
      E: "#bd1530", R: "#ef3543", P: "#ff8187", I: "#ffdf9e",
      F: "#fff2ce", p: "#ffb198"
    };

    const rear = { x: 5, y: 25, rows: [
      "........KK.......................K.........",
      ".......KMMKKKK.................KKMK........",
      ".......KMMMMMMKK.............KKMMMK........",
      ".......KMMMMMMMMK.KKKK.....KKMMMEMMK.......",
      ".......KMMMMMMMMKKMMMMKKKKKMMMEEEMMK.......",
      ".......KMEEEEEMMMMMMMMMMMMMMMEEEEEMK.......",
      ".......KMEEEEEMMMMMMMMMMMMMMMMEEEEMMK......",
      "......KMMEEEEMMMEEEEMMMEMMMMMMEEEEMMK......",
      "......KMMEEEEMMMEEEEMMMEEMMMMMMEEEEMMK.....",
      "......KMMEEEEMKMMEEEMMMEEEMMKMMEEEEMMK.....",
      "......KMEEEEMMKMMEEEEMMEEEMMKMMMEEEMMK.....",
      "......KMEEEEMMKKMEEEEMMEEEEMKMMMEEEMMMK....",
      ".....KKMEEEEMMKKMMEEEMMEEEEK.KMMMEEEMMK....",
      "...KKMMMEEEMMK.KMMEEEMMEEEEK.KMMMEEEMMMKK..",
      ".KKMMMEEEEEMMK.KMMEEEMMEEEMK..KMMMEEEEMMMK.",
      "KMMMEEEEEMMMK...KMEEEMMMEEMK...KMMEEEEEEMMK",
      "KMEEEMMMMMKK....KMMEEEMMEEMMK...KMMEEEEEEMK",
      "KMMMMMMMKK......KMMEEEMMEEMMK....KMMMMMMMK.",
      ".KKMMMKK........KMMEEEMMEEEMK.....KKKMMMMK.",
      "...KKK..........KMMEEMMMEEEMK........KKKK..",
      "...............KMMEEEMMMEEEMMK.............",
      "...............KMMEEMKKMEEEMMK.............",
      "...............KMMEMMKKMEEMMMK.............",
      "...............KMMMMK..KMMMMK..............",
      "................KKKK...KMMKK...............",
      "........................KK................."
    ] };

    const left0 = { x: -2, y: 24, rows: [
      "...................K..",
      ".................KKMK.",
      "...............KKRMMK.",
      "..............KRRRMMK.",
      "...KKKKKK....KRRRRMMK.",
      "..KMMMMMMK..KMRRRRMMK.",
      "..KMMEEMMK..KMRRRRMMMK",
      ".KMMEEEEEMK.KMRRRREMMK",
      ".KMEEEEEEMK.KRRRRREMMK",
      "KMEEEEMEEMKKMRRRRREMMK",
      ".KMEEEMMMKKKMRRRREEMMK",
      ".KMEEEMMMKKRRRRPPPMMMK",
      "..KMERRRRRRRRRPPPPPMK.",
      "..KMMERRIRRRIEEPPPMK..",
      "...KMMEIIIRIIIEEMMK...",
      "....KMMMIEEEIEMMMK....",
      ".....KKMMEEMMMMKK.....",
      ".......KKMMKKKK.......",
      ".........KK..........."
    ] };

    const left1 = { x: -2, y: 24, rows: [
      "...................K.",
      ".................KKMK",
      "...............KKRMMK",
      "...KKKKKK.....KRRREMK",
      "..KMMMMMMK...KRRRREMK",
      ".KMMMEEMMK..KMRRRREMK",
      ".KMEEEEEEMK.KMRRRREMK",
      "KMEEEEEEEMK.KRRRRREMK",
      "KMEEEEEEMMKKMRRRRREMK",
      ".KMEEEMMMKKKMRRRRREMK",
      ".KMEEEMKMKMRRRRRREEMK",
      ".KMEERRRRRRRRRPPPEMMK",
      "..KMEERIRRRIRPPPPPMK.",
      "..KMMEIIIRIIIEPPPMK..",
      "...KMMMIEEEIEEEMMK...",
      "....KKMMEEEEMMMMK....",
      "......KKMMMMKKKK.....",
      "........KKKK........."
    ] };

    const left2 = { x: -2, y: 24, rows: [
      "...................KK.",
      "....KK...........KKMMK",
      "...KMMKKK.....KKKRRMMK",
      "..KMMEMMMK...KRRRRRMMK",
      "..KMEEEEMK..KMRRRREMMK",
      ".KMEEEEEEMK.KRRRRREMMK",
      "KMEEEEEEEMKKMRRRRREMMK",
      "KMEEEEMEMK.KMRRRRRMMK.",
      ".KEEEMMMMK.KRRRRREMMK.",
      ".KEERRMMKKKRRRRRREMMK.",
      ".KEEERRRRRRRRRPPPEMMK.",
      "..KEEERIRRRRRPPPPPMMK.",
      "..KMEEIIIRRIRRPPPMMK..",
      "...KMMEIEEIIIEEMMKK...",
      "....KMMEEEEIEEMKK.....",
      ".....KKMMMMKKKK.......",
      ".......KKKK..........."
    ] };

    const left3 = { x: -2, y: 24, rows: [
      "....KK.............KK.",
      "...KMMKKK........KKMMK",
      "..KMMEMMMK....KKKRRMMK",
      ".KMEEEEEMK...KRRRRRMMK",
      "KMEEEEEEEMK.KMRRRREMK.",
      "KMEEEEEEEMK.KRRRRREMK.",
      "KMEEEEMEMK.KMRRRRREMK.",
      ".KEEEMMMMK.KRRRRRRMMK.",
      ".KEERRMMKKKRRRRRREMMK.",
      ".KMEERRRRRRRRRRRREMK..",
      ".KMMEEIRRRRRRPPPEEMK..",
      "..KMEIIIRRIRPPPPPMMK..",
      "...KMEIEEIIIEPPPMMK...",
      "....KMEEEEIEEMMMKK....",
      ".....KMMMMMMMMKK......",
      "......KKKKKKKK........"
    ] };

    const left4 = { x: -2, y: 23, rows: [
      "....KK................",
      "..KKMMKKK..........KK.",
      ".KMMEEMMMK.......KKMMK",
      "KMEEEEEEMK....KKKRRMMK",
      "KMEEEEEEEMK..KRRRRRMK.",
      "KMEEEEEEEMK.KMRRRREMK.",
      ".KEEEEMEMK..KRRRRREMK.",
      ".KEEEMMMMK.KMRRRRREMK.",
      ".KMERRMMKKKRRRRRRRMK..",
      ".KMEERRRRRRRRRRRREMK..",
      "..KMEIRRRRRRRRRRREMK..",
      "..KMIIIRRIRRPPPEEEK...",
      "...KMIEEIIIPPPPPMMK...",
      "...KMEEEEIEEPPPMKK....",
      "....KMMMMMMMMMKK......",
      ".....KKKKKKKKK........"
    ] };

    const left5 = { x: -2, y: 21, rows: [
      ".....K.................",
      "....KMKK...............",
      "...KMMMMKK.............",
      "..KMMEEMMMK.........KK.",
      ".KEEEEEEMMK...KKKKKKMMK",
      ".KEEEEEEEMK..KRRRRRRMMK",
      ".KEEEEEEEMK.KMRRRRRMMK.",
      ".KEEEMMEMK.KMRRRRRRMMK.",
      "KMEERMKMMK.KMRRRRRMMK..",
      "KMMEERRMKKKMRRRRRRMMK..",
      "KMMEERRRRRRRRRRRREMMK..",
      ".KMMEIRRRRRRRRRRREMK...",
      ".KMMIIIRRIRRPPPREMMK...",
      "..KMMIEEIIIPPPPPEMK....",
      "..KMMEEEEIEEPPPMMMK....",
      "...KMMMMEEEEEMMMKK.....",
      "....KKKKMMMMMKKK.......",
      "........KKKKK.........."
    ] };

    const left6 = { x: -2, y: 20, rows: [
      "......K................",
      "....KKMKK..............",
      "..KKMEEMMK.............",
      ".KMEEEEEMMK............",
      ".KMEEEEEEMK............",
      ".KMEEEEEEEK....KKKKKKK.",
      ".KEEEEMEEMK..KKRRRRRMMK",
      "KMEEEEMEMK..KMRRRRREMK.",
      "KMEERMKMMK.KMRRRRRREMK.",
      "KMMEERRMKKKKRRRRRREMK..",
      ".KMEEIRRRRRRRRRRREEMK..",
      ".KMEIIIRRRRRRRRRREMK...",
      "..KMEIRRIRRRRRRREEMK...",
      "..KMEEEIIIRPPPEEEMK....",
      "...KMMEEIEPPPPPEEMK....",
      "....KKMMMEEPPPMMMK.....",
      "......KKKKMMMMKKK......",
      "..........KKKK........."
    ] };

    const right0 = { x: 33, y: 20, rows: [
      "..............KKKKK.....",
      ".............KMMMMMK....",
      ".............KRRRMMMK...",
      "............KMRRRRRRK...",
      "............KMRRRRRRMK..",
      "...........KMMRRRRRRMMK.",
      ".KKKKKKK....KMMMRRRRRMK.",
      "KMMRRRMMKK...KKMMMRIRMMK",
      ".KMMRRRRRMK...KMMMIIIMMK",
      "..KMMRRRRRMKK.KMMRRIRMK.",
      "...KMRRRRRRMMKMMRRRRMMK.",
      "....KMRRRRRRMMRRRRIRMMK.",
      ".....KMRRRRRRRRRRIIIMMK.",
      "......KMRRRRRRPPPRIMMK..",
      ".......KRRRRRPPPPPMMMK..",
      "........KRRRRRPPPMMMK...",
      ".........KKMRRRRMMKK....",
      "...........KKKMMKK......",
      "..............KK........"
    ] };

    const right1 = { x: 34, y: 20, rows: [
      "..............K........",
      ".............KMKK......",
      ".............KRMMKK....",
      "............KMRRMMMK...",
      "............KRRRRRMMK..",
      "..KK.......KMRRRRRRMK..",
      ".KRRKKKK...KMMRRRRRMMK.",
      "KMMRRRMMK...KMMMRRRRMK.",
      ".KMRRRRRMK...KKMMRRRMMK",
      ".KMMRRRRRMK..KMMMRIRMMK",
      "..KMRRRRRRMK.KMMRIIIMK.",
      "...KMRRRRRMMKMMRRRIMMK.",
      "...KMRRRRRRMMRRRRIRMK..",
      "....KMRRRRRRRRRRIIIMK..",
      ".....KRRRRRRPPPRRIMK...",
      ".....KMRRRRPPPPPRMMK...",
      "......KMMRRRPPPRMMK....",
      ".......KKMMMRRMMMK.....",
      ".........KKKKMMKK......",
      ".............KK........"
    ] };

    const right2 = { x: 34, y: 21, rows: [
      "..............KK.......",
      ".............KMMKK.....",
      ".............KMRMMKK...",
      "............KMMRRMMMK..",
      ".KKK........KMRRRRRMK..",
      "KMMRKKKK...KMMRRRRRRMK.",
      ".KMRRRMMK...KMMRRRRRMK.",
      ".KMMRRRRMK...KMMMRRRMK.",
      "..KMRRRRRMK...KMMRRRMMK",
      "..KMMRRRRMK.KKMMRRIRMMK",
      "...KMRRRRRMKMMMMRIIIMMK",
      "....KMRRRRMMMMRRRRIRMK.",
      "....KMRRRRRMRRRRIRRMMK.",
      ".....KMRRRRRPPPIIIRMK..",
      ".....KMRRRRPPPPPIRMMK..",
      "......KMMRRRPPPRRMMK...",
      ".......KKMMMRRRMMKK....",
      ".........KKKMMMKK......",
      "............KKK........"
    ] };

    const right3 = { x: 34, y: 22, rows: [
      "...............K.......",
      "..............KMKK.....",
      ".............KMRMMKK...",
      ".KKK.........KMRRMMMK..",
      "KMMRKKKK....KMRRRRRMK..",
      ".KMRRRMMK..KMMRRRRRRMK.",
      ".KMMRRRRMK..KMMRRRRRMK.",
      "..KMRRRRRK...KMMMRRRMK.",
      "..KMRRRRRMK...KMMRRRMMK",
      "...KMRRRRRMKKKMMRRIRMMK",
      "...KMRRRRRMKMMMMRIIIMK.",
      "....KRRRRRRMMRRRRRIMMK.",
      "....KMRRRRRRRRRRIRRMK..",
      ".....KRRRRRPPPRIIIMK...",
      ".....KMRRRPPPPPRIMMK...",
      "......KMMRRPPPRRMMK....",
      ".......KKMMRRRMMKK.....",
      ".........KKMMMKK.......",
      "...........KKK........."
    ] };

    const right4 = { x: 34, y: 23, rows: [
      "...............K.......",
      "..............KMKK.....",
      ".KKK.........KMRMMKK...",
      "KMMRKKKK.....KMRRMMMK..",
      "KMMRRRMMK...KMRRRRRMK..",
      ".KMRRRRRMK.KMMRRRRRRMK.",
      ".KMMRRRRRK..KMMRRRRRMK.",
      "..KMRRRRRMK..KMMMRRRMK.",
      "..KMRRRRRRK...KMMRRRMMK",
      "..KMRRRRRRMKKKMMRRIRMMK",
      "...KMRRRRRRKMMMMRIIIMK.",
      "...KMRRRRRRRRRRRRRIMK..",
      "....KRRRRRRRRRRIRRMMK..",
      "....KMRRRRPPPRIIIMMK...",
      ".....KMMRPPPPPRIMMK....",
      "......KKMRPPPRRMMK.....",
      "........KMMRRMMKK......",
      ".........KKMMKK........",
      "...........KK.........."
    ] };

    const right5 = { x: 35, y: 24, rows: [
      ".KK............K.....",
      "KMMKK.........KMK....",
      "KMMRMKK.....KKMRMK...",
      ".KMRRRMK...KMMRRRMK..",
      ".KMRRRRK..KMMMRRRRMK.",
      ".KMRRRRMK..KMRRRRRMK.",
      ".KMRRRRRK...KMRRRRRK.",
      "..KMRRRRMK..KMMMRRRMK",
      "..KMRRRRMK.KKMMRRRRMK",
      "..KMRRRRMMKMMMMRIRMMK",
      "..KMRRRRRMMMMMRIIIMMK",
      "...KRRRRRRRRRRRRIMMK.",
      "...KMRRRRPPPRRIRRMK..",
      "....KMRRPPPPPIIIMK...",
      ".....KMMRPPPRRIMK....",
      "......KKMRRRMMMK.....",
      "........KMMMKKK......",
      ".........KKK........."
    ] };

    const right6 = { x: 35, y: 24, rows: [
      ".K...................",
      "KMKK...........K.....",
      "KMMRKK........KMK....",
      "KMMRRMK.....KKMRMKK..",
      ".KMRRRMK...KMMRRRMMK.",
      ".KMRRRRMK.KMMRRRRRMMK",
      ".KMRRRRMK..KMMRRRRMMK",
      ".KMRRRRMMK.KMMMRRRRMK",
      ".KMRRRRRMK..KMMMRRRMK",
      ".KMRRRRRMMKKMMMRRRRMK",
      "..KRRRRRMMMMMMMRIRMMK",
      "..KRRRRRRRMMMMRIIIMMK",
      "..KMRRRRRRRRRRRRIRMK.",
      "...KMRRRPPPRRIRRRMK..",
      "....KMRPPPPPIIIRMK...",
      ".....KMRPPPRRIMKK....",
      "......KMRRRMMMK......",
      ".......KMMMKKK.......",
      "........KKK.........."
    ] };

    const front = { x: 10, y: 27, rows: [
      ".......KKK..............KKK............",
      "......KMMMKKKKK.....KKKKMMMK...........",
      "......KMMMMMMMMKKKKKMMMMMMMK...........",
      "......KMRRRRMMMMMMMRRRRRRRMK...........",
      ".......KRRRRRRRRMMMRRRRRRRMK...........",
      ".......KMRRRRRRRMMMRRRRRRRMK...........",
      ".......KMRRRRRRRMMMMRRRRRRMK...........",
      ".......KMRRRRRRRMMMMRRRRRRMMK..........",
      ".......KMRRRRRRRMKMMRRRRRRMMK..........",
      "........KMRRRRRRMKMMRRRRRRMMK..........",
      "........KMRRRRRRMKKMRRRRRRMMK..........",
      "........KMRRRRRRMKKMMRRRRRMMK..........",
      ".....K..KMRRRRRRMKKMMRpRRRMMK..........",
      "...KKMKKKMMRRpRMMKKMMpppRRRMMKK....K...",
      "..KMMRRMKKMRpppMK..KMMpRRRRRMMMK.KKMK..",
      ".KMRRRRMMKMRpppMK..KMMMRRRRRRMMMKMMMMK.",
      ".KMRRRMMKKMRpppMK..KMMMRpppRRRMMMMMRMK.",
      ".KMRRRMKKMRRRpMMK...KMMpppppRRRMMRRRMMK",
      "KMRRRMKKMMRpRRMK.....KKMpppRRRpRRRRRMK.",
      "KMRRRRRMRRpppMMK.......KMMMRRpppRRRRMK.",
      ".KMRRRRRpRRpMMK.........KKMMMRpRRMMMK..",
      "..KMRRRpppRMMK............KKMMMMMMMK...",
      "...KMRRRpRMMK...............KKKKKKK....",
      "....KMMMMMMK...........................",
      ".....KKKKKK............................"
    ] };

    const head = { x: 6, y: -1, rows: [
      ".................KKKKKKKK..................",
      ".............KKKKRRRRRRREKKKK..............",
      "...........KKRRRRRRPPPPPRRRREKK............",
      ".........KKRRRPPPPPPPPPPPPRRRREKK..........",
      "........KRRRPPPPPPPPPPPPPPPPRRRREKK........",
      ".......KRRRPPPPPPPPPPPPPPPPPPPRRREEK.......",
      "......KRRRPPPPFFPPPPRRRRRRRRRRRRRREEK......",
      ".....KRRPPPPFFFFPPRRRRRRRRRRRRRRRRREEK.....",
      "....KRRPPPFFFFFPRRRRRRRRRRRRRRRRRRRREEK....",
      "...KRRRPPFFFFPRRRRRRRRRRRRRRRRRRRRRRREEK...",
      "...KRRPPPFFPPPRRRRRRRRRRRRRRRRRRRRRRREEK...",
      "..KRRRPPPPPPPRRRRRRRRRRRRRRRRRRRRRRRRREEK..",
      "..KRRPPPPPPPRRRRRRRRRRRRRRRRRRRRRRRRRREEK..",
      ".KERRPPPPPPRRRRRRRRRRRRRRRRRRRRRRRRRRREEEK.",
      ".KRRPPPPPPPRRRRRRRRRRRRRRRRRRRRRRRRRRRREEK.",
      ".KRRPPPPPPRRRRRRRRRRRRRRRRRRRRRRKKKRRRREEK.",
      "KERRRRPPPRRRRRRRKKKKRRRRRRRRRRRKKWWKRRREEEK",
      "KERRRRPPPRRRRRRKKKWWKRRRRRRRRRRKKWWKRRREEEK",
      "KERRRRRRRRRRRRRKKKWWKRRRRRRRRRRKKKKKRRREEEK",
      "KEERRRRRRRRRRRRKKKKKKRRRRRRRRRRKKKKKRREEEEK",
      "KEERRRRRRRRRRRRKKKKKKRRRRRRRRRRKKKKKRREEEEK",
      "KMERRRRRRRRRRRRKKKKKKRRRRRRRRRRPPPDKRREEEMK",
      ".KEERRRRRRRRRRRKDDDDKRRRRRRMpRWWWPPRpppEEK.",
      ".KEERRRRRRRpppRRKKKKRRRRMpppRPPPPMPPRpppEK.",
      ".KMEERRRRpppppppRRRRRRRMppppPPPPMMMPPppEMK.",
      ".KMEEERRRRRpppRRRRRRRRRppppRPPPMMMMMPREEMK.",
      "..KMEEERRRRRRRRRRRRRRRMppppRPPPMMMMMPREMK..",
      "..KMEEEERRRRRRRRRRRRRRMppppRRPPMMMMMRREMK..",
      "...KMEEEERRRRRRRRRRRRRMMppppRRPPMMMRREMK...",
      "....KMEEEEERRRRRRRRRRRRMMpppRRRPPMRRRMK....",
      "....KMMEEEEEERRRRRRRRRRMMMMMpRRRRRRRMMK....",
      ".....KMMEEEEEEEEERRRRRRRMMMMMMMRRREMMK.....",
      "......KMMMEEEEEEEEEEEEEEEEEMMMEEEMMMK......",
      ".......KKMMMEEEEEEEEEEEEEEEEEEEMMMKK.......",
      ".........KMMMMEEEEEEEEEEEEEEEMMMMK.........",
      "..........KKMMMMMMEEEEEEEMMMMMMKK..........",
      "............KKMMMMMMMMMMMMMMMKK............",
      "..............KKKKMMMMMMMKKKK..............",
      "..................KKKKKKK.................."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 12, y + 12, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const a = t * Math.PI / 24;
      const y = Math.round(1.6 * Math.sin(a));
      paint(rear, 0, 4 - Math.round(y * .35));
      paint([left0, left1, left2, left3, left4, left5, left6][3 + Math.round(3 * Math.sin(a))], Math.min(0, y), y);
      paint([right0, right1, right2, right3, right4, right5, right6][3 + Math.round(3 * Math.sin(a - .6))], 0, y);
      paint(front, Math.round(Math.sin(a * 2)), Math.round(.5 * y));
      paint(head, 0, y);
      return canvas;
    };
  })();
  SPRITES['octopus'] = octopus_16bit;

  // ---------- ogre：オーガ（魔物 / batch:2411） ----------
  const ogre_16bit = (() => {
    // オーガ　12fps・48コマ
    const S = 74;
    const N = 48;
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = S;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(S, S);
    const data = img.data;
    const PAL = [
      [0, 0, 0], // 0: transparent
      [36, 20, 29], // 1: #24141d
      [89, 30, 30], // 2: #591e1e
      [148, 52, 45], // 3: #94342d
      [204, 86, 61], // 4: #cc563d
      [240, 138, 98], // 5: #f08a62
      [56, 40, 34], // 6: #382822
      [97, 72, 57], // 7: #614839
      [143, 110, 86], // 8: #8f6e56
      [140, 136, 158], // 9: #8c889e
      [201, 198, 214], // 10: #c9c6d6
      [255, 253, 245], // 11: #fffdf5
      [31, 28, 46], // 12: #1f1c2e
      [71, 61, 94], // 13: #473d5e
      [255, 218, 51], // 14: #ffda33
      [255, 254, 240], // 15: #fffef0
    ];

    const grid = new Uint8Array(S * S);
    const lay = new Uint8Array(S * S);
    const px = (x, y, c) => {
      const ix = x | 0, iy = y | 0;
      if (ix >= 0 && ix < S && iy >= 0 && iy < S && c) lay[iy * S + ix] = c;
    };
    const erase = (x, y) => {
      const ix = x | 0, iy = y | 0;
      if (ix >= 0 && ix < S && iy >= 0 && iy < S) lay[iy * S + ix] = 0;
    };
    const clr = () => lay.fill(0);
    const merge = () => {
      for (let i = 0; i < S * S; i++) if (lay[i]) grid[i] = lay[i];
      lay.fill(0);
    };
    const seal = (oc = 1) => {
      for (let y = 1; y < S - 1; y++) {
        const r = y * S;
        for (let x = 1; x < S - 1; x++) {
          const i = r + x;
          if (lay[i]) continue;
          if (lay[i - 1] || lay[i + 1] || lay[i - S] || lay[i + S]) grid[i] = oc;
        }
      }
      for (let i = 0; i < S * S; i++) if (lay[i]) grid[i] = lay[i];
      lay.fill(0);
    };
    const sealIn = (oc = 1) => {
      for (let y = 1; y < S - 1; y++) {
        const r = y * S;
        for (let x = 1; x < S - 1; x++) {
          const i = r + x;
          if (lay[i]) continue;
          if (grid[i] && (lay[i - 1] || lay[i + 1] || lay[i - S] || lay[i + S])) grid[i] = oc;
        }
      }
      for (let i = 0; i < S * S; i++) if (lay[i]) grid[i] = lay[i];
      lay.fill(0);
    };
    const part = (fn, oc = 1) => { lay.fill(0); fn(); seal(oc); };
    const tone = (ramp, d) => {
      const n = ramp.length;
      if (n === 1) return ramp[0];
      if (n === 2) return d > 0.05 ? ramp[1] : ramp[0];
      if (n === 3) return d > 0.2 ? ramp[2] : (d > -0.28 ? ramp[1] : ramp[0]);
      return d > 0.56 ? ramp[3] : (d > 0.12 ? ramp[2] : (d > -0.34 ? ramp[1] : ramp[0]));
    };
    const oval = (cx, cy, rx, ry, ramp, tex) => {
      const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(S - 1, Math.ceil(cx + rx + 1));
      const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(S - 1, Math.ceil(cy + ry + 1));
      for (let y = y0; y <= y1; y++) {
        const ny = (y - cy) / Math.max(0.5, ry);
        for (let x = x0; x <= x1; x++) {
          const nx = (x - cx) / Math.max(0.5, rx);
          if (nx * nx + ny * ny <= 1.0) {
            let d = nx * -0.52 + ny * -0.78;
            if (tex) d += tex(x, y, nx, ny);
            px(x, y, tone(ramp, d));
          }
        }
      }
    };
    const carveOval = (cx, cy, rx, ry) => {
      const x0 = Math.max(0, Math.floor(cx - rx - 1)), x1 = Math.min(S - 1, Math.ceil(cx + rx + 1));
      const y0 = Math.max(0, Math.floor(cy - ry - 1)), y1 = Math.min(S - 1, Math.ceil(cy + ry + 1));
      for (let y = y0; y <= y1; y++) {
        const ny = (y - cy) / Math.max(0.5, ry);
        for (let x = x0; x <= x1; x++) {
          const nx = (x - cx) / Math.max(0.5, rx);
          if (nx * nx + ny * ny <= 1.0) erase(x, y);
        }
      }
    };
    const box = (x, y, w, h, ramp, hor) => {
      const x0 = Math.round(x), y0 = Math.round(y), rw = Math.round(w), rh = Math.round(h);
      for (let j = 0; j < rh; j++) {
        for (let i = 0; i < rw; i++) {
          const u = hor ? (i / Math.max(1, rw - 1)) : (j / Math.max(1, rh - 1));
          const d = 0.55 - u * 1.1;
          px(x0 + i, y0 + j, tone(ramp, d));
        }
      }
    };
    const disc = (cx, cy, r, ramp, tex) => oval(cx, cy, r, r, ramp, tex);
    const seg = (ax, ay, bx, by, ra, rb, ramp, tex) => {
      const len = Math.hypot(bx - ax, by - ay);
      const steps = Math.max(1, Math.ceil(len * 2));
      const ux = len > 0.01 ? -(by - ay) / len : 0;
      const uy = len > 0.01 ? (bx - ax) / len : -1;
      for (let s = 0; s <= steps; s++) {
        const u = s / steps;
        const cx = ax + (bx - ax) * u;
        const cy = ay + (by - ay) * u;
        const r = ra + (rb - ra) * u;
        const x0 = Math.max(0, Math.floor(cx - r - 1)), x1 = Math.min(S - 1, Math.ceil(cx + r + 1));
        const y0 = Math.max(0, Math.floor(cy - r - 1)), y1 = Math.min(S - 1, Math.ceil(cy + r + 1));
        for (let y = y0; y <= y1; y++) {
          for (let x = x0; x <= x1; x++) {
            const dx = x - cx, dy = y - cy;
            if (dx * dx + dy * dy <= r * r + 0.2) {
              const rr = Math.max(0.5, r);
              const pr = (dx * ux + dy * uy) / rr;
              const normL = (ux * -0.52 + uy * -0.78) * pr + 0.22 * (1 - Math.abs(pr));
              const topL = (dx * -0.52 + dy * -0.78) / rr;
              let d = topL * 0.65 + normL * 0.45;
              if (tex) d += tex(x, y, u, pr);
              px(x, y, tone(ramp, d));
            }
          }
        }
      }
    };
    const tube = (pts, rads, ramp, tex) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const ra = rads[i], rb = rads[i + 1] !== undefined ? rads[i + 1] : ra;
        seg(a[0], a[1], b[0], b[1], ra, rb, ramp, tex);
      }
    };
    const carveTube = (pts, rads) => {
      for (let i = 0; i < pts.length - 1; i++) {
        const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
        const ra = rads[i], rb = rads[i + 1] !== undefined ? rads[i + 1] : ra;
        const steps = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) * 2));
        for (let s = 0; s <= steps; s++) {
          const u = s / steps;
          carveOval(ax + (bx - ax) * u, ay + (by - ay) * u, ra + (rb - ra) * u, ra + (rb - ra) * u);
        }
      }
    };
    const curve = (p0, p1, p2, n) => {
      const out = [];
      for (let i = 0; i <= n; i++) {
        const u = i / n, m = 1 - u;
        out.push([m * m * p0[0] + 2 * m * u * p1[0] + u * u * p2[0], m * m * p0[1] + 2 * m * u * p1[1] + u * u * p2[1]]);
      }
      return out;
    };
    const radLerp = (a, b, n) => {
      const out = [];
      for (let i = 0; i <= n; i++) out.push(a + (b - a) * (i / n));
      return out;
    };
    const poly = (pts, ramp, tex) => {
      let minX = S, maxX = 0, minY = S, maxY = 0;
      for (const p of pts) {
        if (p[0] < minX) minX = p[0];
        if (p[0] > maxX) maxX = p[0];
        if (p[1] < minY) minY = p[1];
        if (p[1] > maxY) maxY = p[1];
      }
      const cx = (minX + maxX) * 0.5, cy = (minY + maxY) * 0.5;
      const rx = Math.max(1, (maxX - minX) * 0.5), ry = Math.max(1, (maxY - minY) * 0.5);
      const y0 = Math.max(0, Math.floor(minY)), y1 = Math.min(S - 1, Math.ceil(maxY));
      for (let y = y0; y <= y1; y++) {
        const xs = [];
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
          const yi = pts[i][1], yj = pts[j][1];
          if ((yi > y + 0.5) !== (yj > y + 0.5)) {
            xs.push(pts[i][0] + (y + 0.5 - yi) * (pts[j][0] - pts[i][0]) / (yj - yi));
          }
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const xa = Math.max(0, Math.ceil(xs[k] - 0.5)), xb = Math.min(S - 1, Math.floor(xs[k + 1] + 0.5));
          for (let x = xa; x <= xb; x++) {
            const nx = (x - cx) / rx, ny = (y - cy) / ry;
            let d = nx * -0.46 + ny * -0.76;
            if (tex) d += tex(x, y, nx, ny);
            px(x, y, tone(ramp, d));
          }
        }
      }
    };
    const line = (x0, y0, x1, y1, c) => {
      let a = Math.round(x0), b = Math.round(y0);
      const e = Math.round(x1), f = Math.round(y1);
      const dx = Math.abs(e - a), sx = a < e ? 1 : -1;
      const dy = -Math.abs(f - b), sy = b < f ? 1 : -1;
      let err = dx + dy;
      for (;;) {
        px(a, b, c);
        if (a === e && b === f) break;
        const e2 = 2 * err;
        if (e2 >= dy) { err += dy; a += sx; }
        if (e2 <= dx) { err += dx; b += sy; }
      }
    };
    const stamp = (ox, oy, rows, map) => {
      const bx = Math.round(ox), by = Math.round(oy);
      for (let j = 0; j < rows.length; j++) {
        const row = rows[j];
        for (let i = 0; i < row.length; i++) {
          const ch = row[i];
          if (ch === '.' || ch === ' ') continue;
          const c = map[ch];
          if (c) px(bx + i, by + j, c);
        }
      }
    };
    const eye = (cx, cy, w, h, iris, glint, scl, oc, blink, brow) => {
      const x0 = Math.round(cx - w / 2), y0 = Math.round(cy - h / 2);
      if (blink) {
        for (let i = -1; i <= w; i++) px(x0 + i, Math.round(cy), oc);
        return;
      }
      for (let j = -1; j <= h; j++) {
        for (let i = -1; i <= w; i++) {
          const corner = (i === -1 || i === w) && (j === -1 || j === h);
          if (corner) continue;
          const edge = i === -1 || i === w || j === -1 || j === h;
          px(x0 + i, y0 + j, edge ? oc : (scl || iris));
        }
      }
      if (scl) {
        const px0 = x0 + (w >= 3 ? 1 : 0);
        for (let j = 0; j < h; j++) {
          for (let i = px0; i < x0 + w; i++) px(i, y0 + j, iris);
        }
        if (w >= 3 && h >= 2) px(x0 + w - 1, y0 + h - 1, oc);
      }
      if (glint) px(x0, y0, glint);
      if (brow === 1) {
        for (let i = -1; i <= w; i++) px(x0 + i, y0 - 1 + (i >= w - 1 ? 1 : 0), oc);
      } else if (brow === -1) {
        for (let i = -1; i <= w; i++) px(x0 + i, y0 - 1 + (i <= 0 ? 1 : 0), oc);
      }
    };
    const flame = (cx, cy, w, h, ramp, phase) => {
      const hh = Math.max(2, h);
      for (let dy = 0; dy <= hh; dy++) {
        const u = dy / hh;
        const sway = Math.sin(phase + u * 5.2) * u * (w * 0.55);
        const rw = Math.max(0.6, w * Math.pow(1 - u, 0.72) * (1 + 0.14 * Math.sin(phase * 1.7 + u * 4)));
        const x0 = Math.round(cx + sway - rw), x1 = Math.round(cx + sway + rw);
        const y = Math.round(cy - dy);
        for (let x = x0; x <= x1; x++) {
          const d = Math.abs(x - (cx + sway)) / Math.max(0.5, rw);
          const heat = (1 - u) * 0.7 + (1 - d) * 0.65 - 0.35;
          px(x, y, tone(ramp, heat));
        }
      }
    };
    const scaleTex = (amp = 0.22) => (x, y) => (((x + ((y >> 1) & 1) * 2) & 3) === 0 && (y & 1) === 0 ? -amp : ((x & 3) === 2 && (y & 1) === 1 ? amp * 0.6 : 0));
    const furTex = (amp = 0.18) => (x, y) => ((((x * 3 + y * 5) & 7) === 0) ? -amp : ((((x * 5 + y * 3) & 7) === 1) ? amp * 0.5 : 0));
    const ditherTex = (amp = 0.14) => (x, y) => (((x + y) & 1) ? amp : -amp);
    const flush = () => {
      for (let i = 0; i < S * S; i++) {
        const c = grid[i];
        const o = i * 4;
        if (!c) { data[o] = 0; data[o + 1] = 0; data[o + 2] = 0; data[o + 3] = 0; }
        else {
          const rgb = PAL[c];
          data[o] = rgb[0]; data[o + 1] = rgb[1]; data[o + 2] = rgb[2]; data[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    return function(frame = 0) {
      const t = ((frame % N) + N) % N;
      const a = t * Math.PI * 2 / N;
      grid.fill(0);

      const br = Math.sin(a);
      const sy = Math.round(br * 1.8);
      const swell = Math.max(0, br) * 2.2;
      const armSw = Math.round(Math.sin(a - 0.5) * 2.2);
      const blink = t >= 34 && t <= 36;
      const fur = furTex(0.18);

      part(() => {
        tube([[46, 32 + sy], [54 - armSw * 0.4, 40 + sy], [55 - armSw, 49 + sy]], [5.4, 4.8, 4.4], [2, 3, 4]);
        disc(55 - armSw, 51 + sy, 4.9, [2, 3, 4]);
      });
      part(() => {
        tube([[40, 49], [42, 57], [43, 61]], [5.8, 4.8, 4.4], [2, 3, 4]);
        oval(46, 62, 5.6, 3.0, [2, 3, 4]);
        tube([[28, 49], [26, 57], [25, 61]], [6.2, 5.2, 4.6], [2, 3, 4, 5]);
        oval(28, 62, 5.8, 3.2, [2, 3, 4, 5]);
      });
      part(() => {
        oval(35, 37 + sy, 14.5 + swell * 0.6, 11.8, [2, 3, 4, 5]);
        oval(37, 43 + sy * 0.5, 11.5 + swell, 8.0, [3, 4, 5]);
        oval(32, 34 + sy, 6, 4.2, [3, 4, 5]);
        oval(43, 34 + sy, 5, 3.8, [2, 3, 4]);
        line(38, 37 + sy, 38, 44 + sy, 2);
      });
      // Shaggy fur loincloth
      part(() => {
        poly([[21, 47], [48, 47], [49, 55], [43, 53], [38, 57], [32, 54], [27, 57], [20, 54]], [6, 7, 8], fur);
        box(22, 47, 25, 3, [12, 13]);
      });
      // Back horn
      part(() => {
        poly([[42, 17 + sy], [49, 9 + sy], [46, 18 + sy]], [9, 10, 11]);
      });
      // Head + wild dark hair + two white horns + lower tusks
      part(() => {
        oval(36, 23 + sy, 10.6, 9.0, [2, 3, 4, 5]);
        poly([[25, 21 + sy], [24, 13 + sy], [33, 11 + sy], [43, 12 + sy], [45, 16 + sy], [34, 15 + sy], [29, 19 + sy]], [12, 13]);
        // Near horn!
        poly([[31, 16 + sy], [28, 8 + sy], [36, 14 + sy]], [9, 10, 11]);
        // Grumpy wide jaw + tusks
        line(35, 28 + sy, 46, 28 + sy, 1);
        poly([[41, 28 + sy], [42, 24 + sy], [44, 28 + sy]], [9, 10, 11]);
        poly([[45, 28 + sy], [46, 25 + sy], [47, 28 + sy]], [9, 10, 11]);
      });
      clr();
      eye(42, 21 + sy, 3, 2, 14, 15, 0, 1, blink, 1);
      eye(35, 21 + sy, 2, 2, 14, 15, 0, 1, blink, -1);
      merge();
      part(() => {
        oval(22, 33 + sy, 6.8, 5.8, [2, 3, 4, 5]);
        tube([[21, 37 + sy], [18 + armSw * 0.4, 45 + sy], [22 + armSw, 51 + sy]], [5.5, 4.8, 4.5], [2, 3, 4, 5]);
        disc(23 + armSw, 53 + sy, 5.1, [2, 3, 4, 5]);
      });

      flush();
      return canvas;
    };
  })();
  SPRITES['ogre'] = ogre_16bit;

  // ---------- fairy：妖精（魔物 / batch:1801） ----------
  const fairy_16bit = (() => {
    // 妖精　12fps・60コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 76;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#271821", W: "#fffcf5", P: "#ff837f", H: "#783725",
      J: "#a84e29", O: "#cf722e", T: "#ef9945", G: "#ffbd32",
      Y: "#fff38b", V: "#144832", N: "#1a7c42", U: "#45b547",
      L: "#aced55", b: "#2453aa", c: "#198fe5", d: "#66daffdf",
      n: "#c3faffbd", s: "#e9905e", t: "#ffdbaf"
    };

    const farWings = { x: -16, y: -27, rows: [
      ".....KK.............",
      "....KbbKKK..........",
      "...KbbdbbbK.........",
      "..KbdddddbbK........",
      ".KbddnnnnddbK.......",
      ".KbddnnnndddbK......",
      "..KdddddddddbK......",
      "..KbddnddddddbK.....",
      "..KbdddndddddbK.....",
      "..KbddddndddddK.....",
      "...KddddndddddbK....",
      "...KbddddndddddK....",
      "...KbdddddnddddK....",
      "....KbdddddddddbK...",
      ".....KbddddddddbK...",
      ".....KbbdddddddbbK..",
      "......KbddddddddbK..",
      ".......KbdddddddbK..",
      "........KbddddddbbK.",
      ".........KddddddbbK.",
      "..........KdddddbbK.",
      "..........KbddddbbbK",
      "...........KdddddbbK",
      "............KddddbbK",
      ".............KdddbbK",
      "..............KddbK.",
      "..............KdbbK.",
      "..............KddK..",
      ".............KddbbK.",
      "..........KKKdbbKK..",
      ".......KKKbdddbbK...",
      ".....KKbbbdddbbK....",
      "....KbbbddddbbK.....",
      "....KbbddddbbbK.....",
      "...KbbdddddbbK......",
      "...KbdddddbbbK......",
      "..KbbddddbbbK.......",
      "..KbdddddbbK........",
      ".KbdddddbbbK........",
      ".KbbbbbbbbK.........",
      "KbbbbbbbbbK.........",
      ".KKKKbbbbK..........",
      ".....KKKK..........."
    ] };

    const wings = { x: -28, y: -21, rows: [
      ".....KKK.......................",
      "....KbbbKKKK...................",
      "..KKbbcccbbbKK.................",
      ".KbbcddnnccccbKK...............",
      "KbccdnnnnnnddccbKK.............",
      "KbcdnnWWWWWnndccbbK............",
      "KbddnnWWWWWnnnddcbbK...........",
      "KbcdnnnnnnnnnnnddccbK..........",
      "KbbdnnnnnnnnnnnnndccbK.........",
      "KbbcdnnnnnnnnnnnnndccK.........",
      ".KbbdddnnnnnnnnnnnnccbK........",
      "..KbcddddnnnnnnnnnnnccbK.......",
      "...KbddddddnnnnnnnnndcbbK......",
      "...KbcdddddddnnnnnnnnccbK......",
      "....KbccdnnddddnnnnnndccbK.....",
      ".....KbbccdnnddddnnnnnccbK.....",
      "......KbbbccdnnddddnnndccbK....",
      ".......KKbbbccdddddddnndccK....",
      ".........KKbbbcccdddddddccbK...",
      "...........KKbbbccccccdddccK...",
      ".............KKbbbbccccccccK...",
      "............KKKbbbbbbbbbbcccKK.",
      ".........KKKbbbbcccccdddddcbbbK",
      ".......KKbbbbcddddnnnnnddcbbbK.",
      "......KbbbcddnnnnnnnnnddcbbbK..",
      "......KbcddnnnnnnnnnddccbbbK...",
      ".....KbbdnnnnnnnnnnddcccbbK....",
      ".....KbcnWWWnnnnndddcccbbK.....",
      "....KbbdnWWWnnnndddcccbbK......",
      "....KbddnnnnnndddccccbbK.......",
      ".....KbdddddddddccccbbK........",
      ".....KbbcddddcccccbbbK.........",
      "......KbccccccccbbbKK..........",
      "......KbbccccbbbbKK............",
      ".......KKKbbbbKKK..............",
      "..........KKKK................."
    ] };

    const feet = { x: -11, y: 8, rows: [
      "..................KKKKKKKKK.",
      "..........KKKKKKKKKKKKKKKKKK",
      ".........KKKKKKKKKKJJJJJJJKK",
      "........KKKsssJJJJJtttJJJJKK",
      ".......KKKssssssssJttttttJKK",
      ".......KKJsssssssJJttttttJKK",
      ".KKKKKKKKsssssssJJJtttttJKKK",
      "KKKKKKKKJssssssKKJJtttttJKK.",
      "KKJLLNNssssssJKKKKKttttJJKK.",
      "KKKLLNNsssssKKKKKKttttJJKKK.",
      ".KKNNNNsssJKKKKKKKttttJJKK..",
      ".KKNNNNsJKKKK.KKKJtttJJKKK..",
      ".KKKKJJKKKKK.KKKNNtttJJKK...",
      "..KKKKKKKK...KKUUNNNNJKKK...",
      "....KKKK.....KKUUUUNNNJKK...",
      ".............KKKUUUUNNNKK...",
      "..............KKUUUUUNKKK...",
      "..............KKKKKNKKKK....",
      "...............KKKKKKKK.....",
      "..................KKK......."
    ] };

    const tunic = { x: -10, y: -6, rows: [
      ".............KKKKK.................",
      "...........KKKKKKKKKKKKK...........",
      "..........KKKKJJJKKKKKKKKKK........",
      ".........KKKNNNNNVVVVVVKKKKK.......",
      ".........KKNNNNNNNNNNNNJJJKK.......",
      "........KKKUUULLLLLLUUNtJJKKKKKKK..",
      "........KKNUULLLLLLLUUNJtJJKKKKKKK.",
      ".......KKKUULLLLLLLLUUNJJttJJJttKKK",
      "......KKKNUULLLLLLLUUNVJJttttttttKK",
      "......KKNUULLLUULGYYVVVJJJtttttttKK",
      ".....KKKNULLLVVVVGYYUNVJJJJtttJJJKK",
      "....KKKNULLLLUUUUGGGUUVVJJJJJJJKKKK",
      "...KKKNNULLLUUUUUUUUUUUVKJJJKKKKKK.",
      "..KKKVNULLLLNUUUUUUUNUUUVKKKKKKK...",
      ".KKKVNNLLLLVUUUUNUUUNVNUUVKKK......",
      "KKKVVNUUNVVVUUUNNNUUNVVVNNVKK......",
      "KKVVNNVVVVVUUNNNVNUUNVVVVVVKKK.....",
      "KKKKKKVVVVVUNNVVVVNUNVVKKVVVKK.....",
      ".KKKKKKKKVVNVVVVVVVVNVKKKKKKKK.....",
      ".....KKKKKVVVVKKKVVVVVKKKKKKK......",
      "........KKVVKKKKKKKVVKKK...........",
      "........KKKKKKK.KKKKKKK............",
      ".........KKKK.....KKKK............."
    ] };

    const arm = { x: -8, y: -2, rows: [
      ".........KK...",
      "........KtOK..",
      ".......KtttOK.",
      ".......KtttOK.",
      "......KtttttOK",
      "..KKKKKttttOOK",
      ".KOOOtttttOOK.",
      ".KtttttttOOK..",
      "KOOttttOOOK...",
      ".KOttOOOKK....",
      "..KOOKKK......",
      "...KK........."
    ] };

    const head = { x: -7, y: -29, rows: [
      ".......KKKKKKK...................",
      "....KKKKKKKKKKKKK................",
      "...KKKKKOOOOOKKKKK...............",
      "..KKKTGGGGGTTTOOKKKK.............",
      ".KKKTGGGGGGGTTTOOKKKKKKK.........",
      ".KKTGGYYYYGGGTGGGGGKKKKKK........",
      "KKKTTGYYYYJGGGGGGGGGGGJKKKK......",
      "KKTTTTGGGGGGGGGGGGGGGGHHKKKKK....",
      "KKJTTTTJGYYGGYYYYYYYYYGGOHKKKK...",
      "KKJTTTJYYGGYYYWWWWYYGGGGGGHHKKK..",
      "KKKJTJYYGYYYYYWWWWGGGGGGGGGGHKK..",
      ".KKJJYYGYYYYYYYYGGGGGGGOGGGGGKKK.",
      ".KKKYYYYGGGYYYGGGOGGGOOHOOGGGOKK.",
      ".KKKYYYOOGGGGGGGOOGOOOHtHHOOGGKK.",
      ".KKJYYYHHHHGGGOOHHOOOHttHHHOOOKKK",
      "KKKJGYYYYHHHGOOHHHHHtttttHHHHOHKK",
      "KKJJGGYYYJsHOOOHHtttttttttttHHHKK",
      "KKKssJJJYsstOOHHtttttttttttttJKKK",
      ".KKJssssJsstOHHHtttttttttttttsKK.",
      ".KKKJssssssHHHHttttttttttttttsKK.",
      "..KKJJsssssHHttttttttttttttttsKK.",
      "..KKKJJsssssstPPPttttttttttPPJKK.",
      "...KKJJJJsssstPPPttttHHHttttJKKK.",
      "...KKKJJJJJssstttttttttttttJKKK..",
      "....KKKJJJJJJssstttttttttsKKKK...",
      ".....KKKKJJJJJJssssssJJJJKKKK....",
      "......KKKKJJJJJJJJJJJJJKKKK......",
      "........KKKKKKJJJJJKKKKKKK.......",
      ".........KKKKKKKKKKKKKKK.........",
      ".............KKKKKKK............."
    ] };

    const eyes = { x: 9, y: -13, rows: [
      ".KK......KK.",
      "KWWK....KWWK",
      "KWWK....KWWK",
      "KKKK....KKKK",
      "KVVK....KVVK",
      ".KK......KK."
    ] };

    const closed = { x: 9, y: -9, rows: [
      "KKKKK...KKKKK",
      "KKKKK...KKKKK"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 39, y + 39, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      function sample(x, y) {
        const i = Math.round(c * x + s * y + cx - part.x);
        const j = Math.round(c * y - s * x + cy - part.y);
        return i >= 0 && i < w && j >= 0 && j < h ? part.rows[j][i] : ".";
      }
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const color = sample(x, y);
          if (color === ".") continue;
          if (color === "K") {
            const across = (sample(x - 1, y) !== ".") + (sample(x + 1, y) !== ".");
            const along = (sample(x, y - 1) !== ".") + (sample(x, y + 1) !== ".");
            if (across + along < 2) continue;
          }
          dot(cx + x + dx, cy + y + dy, color);
        }
      }
    }

    function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
      if (sx <= 0 || sy <= 0) return;
      const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
      const x = cx + dx + Math.round((part.x - cx) * sx);
      const y = cy + dy + Math.round((part.y - cy) * sy);
      for (let j = 0; j < h; j++) {
        const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
        for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
      }
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 60;
      const flap = Math.cos(t * Math.PI / 3);
      const a = t * Math.PI / 15;
      const y = Math.round(Math.sin(a) * 2 + .55 * flap);
      stretch(farWings, 1, 1, .98 - .13 * flap, 1.05, -2, y);
      stretch(wings, 0, 1, .82 + .18 * flap, .9 + .1 * flap, 0, y);
      tilt(feet, 6, 12, Math.sin(a - 1) * .16, 0, y);
      paint(tunic, 0, y);
      tilt(arm, 2, 1, .19 * Math.cos(a), 0, y);
      paint(head, 0, y);
      paint(t >= 28 && t < 31 ? closed : eyes, 0, y);
      return canvas;
    };
  })();
  SPRITES['fairy'] = fairy_16bit;

  // ---------- plus：プラス（Web UI / batch:891） ----------
  const plus_16bit = (() => {
    // プラス　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 71;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#231931", A: "#9dbae5", C: "#deefff", W: "#fffefd",
      a: "#143478", b: "#1959be", c: "#1f91f4", d: "#5dcaff",
      n: "#abefff"
    };

    const plus = { x: -2, y: -2, rows: [
      ".....................KKKKKKKKKKKK.....................",
      "....................KKKKKKKKKKKKKK....................",
      "...................KKKaaaaaaaaaaKKK...................",
      "..................KKKabdddddddcbaKKK..................",
      ".................KKKacdnnnnnnndcbaKKK.................",
      ".................KKacdWWWWWnnnndcbaKK.................",
      ".................KKadnWWWWWnnnnncbaKK.................",
      ".................KKadWWWnnnnddddcbaKK.................",
      ".................KKadWWWdddccdddcbaKK.................",
      ".................KKadWWWdddccccccbaKK.................",
      ".................KKadWWWdddccccccbaKK.................",
      ".................KKadWWWdddccccccbaKK.................",
      ".................KKadnnndddccccccbaKK.................",
      ".................KKadnnndddccccccbaKK.................",
      ".................KKadnnndddccccccbaKK.................",
      ".................KKadnnnddcccccccbaKK.................",
      ".................KKadnnnddcccccccbaKK.................",
      "....KKKKKKKKKKKKKKKadnnnddcccccccbaKKKKKKKKKKKKKKK....",
      "...KKKKKKKKKKKKKKKKadnndddcccccccbaKKKKKKKKKKKKKKKK...",
      "..KKKaaaaaaaaaaaaaaaddddddcccccccbaaaaaaaaaaaaaaaKKK..",
      ".KKKacddddddddddddddddddddccccccddddddddddddddddcaKKK.",
      "KKKacdWWWWWWWWnnnnndddddddccccccdddCCCCCCddddddddcaKKK",
      "KKacddWWWWWWWWnnnnndddddddccccccdddCCCCCCdddddddddcaKK",
      "KKacddWWWWWWWWdddddddddddcccccccddddddddddddddddddcaKK",
      "KKacdddddddddddddddddddcccccccccdddddddddddddddddccaKK",
      "KKacdddddddddddddddddccccccccccccccccccccccccccccccaKK",
      "KKacddddcccccccccccccccccccccccccccccccccccccccccccaKK",
      "KKacddddcccccccccccccccccccccccccccccccccccccccccccaKK",
      "KKabcddccccccccccccccccccccccccccccccccccccccccccccaKK",
      "KKabccccccccccccccccccccccccccccccccccccccccccccccbaKK",
      "KKabbccccccccccccccccccccccccccccccccccccccccccccbbaKK",
      "KKaabbbbbbbbbbbbbbbbddddccccccccbbbbbbbbbbbbbbbbbbaaKK",
      "KKKabbbbbbbbbbbbbbbbddddccccccccbbbbbbbbbbbbbbbbbaaKKK",
      ".KKKabbbbbbbbbbbbbbbddddccccccccbbbbbbbbbbbbbbbbaaKKK.",
      "..KKKaaaaaaaaaaaaaaaddddccccccccbbaaaaaaaaaaaaaaaKKK..",
      "...KKKKKKKKKKKKKKKKaddddccccccccbbaKKKKKKKKKKKKKKKK...",
      "....KKKKKKKKKKKKKKKaddddccccccccbbaKKKKKKKKKKKKKKK....",
      ".................KKaddddccccccccbbaKK.................",
      ".................KKaddddccccccccbbaKK.................",
      ".................KKacdddccccccccbbaKK.................",
      ".................KKacdddccccccccbbaKK.................",
      ".................KKacdddccccccccbbaKK.................",
      ".................KKacdddccccccccbbaKK.................",
      ".................KKacdddccccccccbbaKK.................",
      ".................KKacdddccccccAAbbaKK.................",
      ".................KKacdddcccccAAAbbaKK.................",
      ".................KKacddcccccAAAcbbaKK.................",
      ".................KKabccccccAAAcbbbaKK.................",
      ".................KKabbcccccAAcbbbaaKK.................",
      ".................KKKabbbbbbbbbbbbaKKK.................",
      "..................KKKabbbbbbbbbbaKKK..................",
      "...................KKKaaaaaaaaaaKKK...................",
      "....................KKKKKKKKKKKKKK....................",
      ".....................KKKKKKKKKKKK....................."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 11, y + 11, 1, 1);
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const reach = pulse(t, 5, 12, 14, 23) - .52 * pulse(t, 19, 23, 24, 30);
      const h = Math.round(2 * reach);
      plus.rows.forEach((row, j) => {
        const y = plus.y + j;
        const dy = y < 10 ? -h : y > 39 ? h : 0;
        const repeat = y === 10 || y === 39 ? Math.max(0, h) : 0;
        for (let i = 0; i < row.length; i++) {
          for (let n = 0; n <= repeat; n++) {
            dot(plus.x + i, y + dy + (y === 10 ? -n : n), row[i]);
          }
        }
      });
      return canvas;
    };
  })();
  SPRITES['plus'] = plus_16bit;

  // ---------- minus：マイナス（Web UI / batch:891） ----------
  const minus_16bit = (() => {
    // マイナス　12fps・40コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 71;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", H: "#9b3715", O: "#de5b0f",
      T: "#f98b11", G: "#ffac1a", Y: "#ffdb51", F: "#fff596"
    };

    const bar = { x: -2, y: -2, rows: [
      "......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......",
      ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
      "....KKKOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOKKK....",
      "...KKKTYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYOKKK...",
      "..KKKTYFWWWWWWWWWWFFFFYYFFFFFYYYYYYYYYYYYYYYYYYYYOKKK..",
      ".KKKTGYFWWWWWWWWWWFFFFYYFFFFFYYYYYYYYYYYYYYYYYYYYTOKKK.",
      "KKKTGYYFFFFFFFFFFFFFFFYYYYYYYYYYYYYYYYYYYYYYYYYYYYTOKKK",
      "KKHTYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYTOHKK",
      "KKHTYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYYGTOHKK",
      "KKHTGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYTOHKK",
      "KKHTTYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYYTOHKK",
      "KKHTTYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYYTTOHKK",
      "KKHOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTGGGGGGGGYYTTTOOHKK",
      "KKKHOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTOOHKKK",
      ".KKKHOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTOOHKKK.",
      "..KKKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHKKK..",
      "...KKKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHKKK...",
      "....KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK....",
      ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
      "......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 10, y + 28, 1, 1);
    }

    function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
      if (sx <= 0 || sy <= 0) return;
      const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
      const x = cx + dx + Math.round((part.x - cx) * sx);
      const y = cy + dy + Math.round((part.y - cy) * sy);
      for (let j = 0; j < h; j++) {
        const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
        for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 40;
      const contract = pulse(t, 4, 10, 11, 18) - .33 * pulse(t, 14, 19, 20, 25);
      stretch(bar, 25, 8, 1 - contract * .13, 1 + .06 * contract);
      return canvas;
    };
  })();
  SPRITES['minus'] = minus_16bit;

  // ---------- pencil：鉛筆（道具 / batch:881） ----------
  const pencil_16bit = (() => {
    // 鉛筆　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 74;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
      A: "#acbfe0", C: "#daeaff", W: "#fffefd", M: "#8a3a48",
      R: "#ef6480", P: "#ffabb8", H: "#733828", J: "#aa5128",
      O: "#cd7814", T: "#ef961a", G: "#ffca14", Y: "#ffed73",
      I: "#ffdfa4", F: "#fff2ce"
    };

    const pencil = { x: -2, y: -2, rows: [
      ".........KKKKK..........................................",
      ".......KKKKKKKKKK.......................................",
      "......KKKKMMMKKKKK......................................",
      "....KKKKMMMRRMMMKKK.....................................",
      "...KKKKMMRRPRRRRMKKK....................................",
      "..KKKMMRRRFFPPRRRMKKK...................................",
      "..KKMMRRRFFFPPPRRDMKK...................................",
      ".KKKMRRPFFFPPPPPDBDKKK..................................",
      ".KKMMRPFFFPPPPPDBSBDKKK.................................",
      "KKKMRPFFFPPPPPDBSSSBDKKK................................",
      "KKMMPPFFPPPPPDBASSSSBDKKK...............................",
      "KKMRRPPPPPPPDBAAAASSBBDKKK..............................",
      "KKMRRPPPPPPDBAAAAAABSSBDKKK.............................",
      "KKKRRRPPPPDBAAAAAABASSSBDKKK............................",
      ".KKRRRRPPDBWAAAAABAAASSSBDKKK...........................",
      ".KKMRRRPDBWWWAAABAAASAABDOHKKK..........................",
      ".KKKMMRDBWWWWWABAAASAABDTGOHKKK.........................",
      "..KKKMDBCCWWWWBAAASAABDOTTGOHKKK........................",
      "...KKKKDBCCWWBWWASAABDTTOTTGOHKKK.......................",
      "....KKKKDBCCBWWWSAABDGTTTOTTGOHKKK......................",
      "......KKKDBBCWWSWWBDGGGTTTOTTGOHKKK.....................",
      ".......KKKDBCCSWWBDYYGGGTTTOTTGOHKKK....................",
      "........KKKDBSCWBDYYYYGGGTTTOTTGOHKKK...................",
      ".........KKKDBCBDWYYYYYGGGTTTOTTGOHKKK..................",
      "..........KKKDBDOYWYYYYYGGGTTTOTTGOHKKK.................",
      "...........KKKDHOOYWYYYYYGGGTTTOTTGOHKKK................",
      "............KKKHHOOYWYYYYYGGGTTTOTTGOHKKK...............",
      ".............KKKHHOOYWYYYYYGGGGTTOTTGOHKKK..............",
      "..............KKKHHOOYWYYYYYGGGGTTOTTGOHKKK.............",
      "...............KKKHHOOYWYYYYYGGGGTTOTTGOHKKK............",
      "................KKKHHOOYWYYYYYGGGGTTOTTGOHKKK...........",
      ".................KKKHHOOYWYYYYYGGGGTTOTTGOHKKK..........",
      "..................KKKHHOOYWYYYYYGGGGTTOTTGOHKKK.........",
      "...................KKKHOOOYWYYYYYGGGGTTOTTGOHKKK........",
      "....................KKKHOOOYWYYYYYGGGGTTOTTGJHKKK.......",
      ".....................KKKHOOOYWYYYYYGGGGTTOTTJTJKK.......",
      "......................KKKHOOOYWYYYYYGGGGTTOJJTJKKK......",
      ".......................KKKHOOOYWYYYYYGGJJJJJTTTJKK......",
      "........................KKKHOOOYWYYYYYGJTTTTIITJKK......",
      ".........................KKKHOOOYWYYYYYJTIIIIITTKKK.....",
      "..........................KKKHOOOYYYYYYJTIIIIIITJKK.....",
      "...........................KKKHOOOJJJJJJTIIIIIITJKK.....",
      "............................KKKHOOJTTTTTIIIIIIITTKKK....",
      ".............................KKKHOJTTIIFFFIIIIITTJKKK...",
      "..............................KKKHOTFFFFFFFIIIIITJKKK...",
      "...............................KKKHTTFFFFFFFFIIITKKKKK..",
      "................................KKKJJTTFFFFFFFITBKKKKK..",
      ".................................KKKKJJTTFFFFFBBABKKKK..",
      "..................................KKKKKKJJTFFBAABBKKKKK.",
      "....................................KKKKKKKJKKBBBBBKKKK.",
      ".......................................KKKKKKJKKBBBKKKK.",
      "..........................................KKKKKKKKBBKKKK",
      "............................................KKKKKKKKKKKK",
      "...............................................KKKKKKKKK",
      ".................................................KKKKKKK",
      "...................................................KKKK."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 12, y + 12, 1, 1);
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const i = Math.round(c * x + s * y + cx - part.x);
          const j = Math.round(c * y - s * x + cy - part.y);
          if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
        }
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const pen = t * Math.PI / 24;
      const mark = pulse(t, 3, 22, 24, 39);
      const x = Math.round(4 * mark - 2);
      const y = t < 27 ? Math.round(1.2 * Math.sin(pen * 6)) : -Math.round(2 * pulse(t, 27, 33, 38, 47));
      tilt(pencil, 50, 50, .03 * Math.sin(2 * pen), x, y);
      return canvas;
    };
  })();
  SPRITES['pencil'] = pencil_16bit;

  // ---------- clock：振り子時計（家具 / batch:21） ----------
  const clock_16bit = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 72;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#392338", B: "#55405a", A: "#dec6ae",
      W: "#fffefd", G: "#ffc044", Y: "#fff28a", O: "#e28a3a",
      H: "#562829", V: "#251628", J: "#833e29", T: "#ac5932",
      I: "#fff2d0"
    };

    const casework = { x: 16, y: 29, rows: [
      "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
      "...KKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKK...",
      "...KKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKK...",
      "...KKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKK...",
      "...KKJJJJJHHHHHHHHHHHHHHHHHHHHHJJJJJKK...",
      "...KKJJJJJDDDDDDDDDDDDDDDDDDDDDJJJJJKK...",
      "...KKJJJJJDDVVVVVVVVVVVVVVVVVDDJJJJJKK...",
      "...KKTTTJJDDVBBBBVVVVVVVVVVVVDDTTTJJKK...",
      "...KKOTTJJDDVBBBBVVVVVVDDDDVVDDOTTJJKK...",
      "...KKOTTJJDDVBBBBVVVVVDDDDVVVDDOTTJJKK...",
      "...KKOTTJJDDVBBBBVVVDDDDDVVVVDDOTTJJKK...",
      "...KKOTTJJDDVBBBBVVDDDDDVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVBBBBVDDDDDVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVBBBBDDDDDVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVBBDDDDDDVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVBDDDDDDVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVDDDDDDVVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVDDDDDVVVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVDDDDVVVVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVDDDBVVVVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVDDBBVVVVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVDBBBVVVVVVVVVVVVDDOTTJJKK...",
      "...KKOTTJJDDVBBBBVVVVVVVVVVVVDDOTTJJKK...",
      "..KKKOTTJJDDVBBBBVVVVVVVVVVVVDDOTTJJKKK..",
      "..KKHGGGGGHDVVVVVVVVVVVVVVVVVDHGGGGGHKK..",
      "..KKHJJJJJHDVVVVVVVVVVVVVVVVVDHJJJJJHKK..",
      "..KKHJJJJJHDVVVVVVVVVVVVVVVVVDHJJJJJHKK..",
      ".KKKHTOOOOOOOOOOOOOOOTTTTTTTTTTTTTTHHKKK.",
      "KKKJJTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTJJJKKK",
      "KKHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHKK",
      "KKHJJJHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJJJHKK",
      "KKHHJJJJJJHHHHHHHHHHHHHHHHHHHHHJJJJJJHHKK",
      "KKKKJJJJJJHHHHHHHHHHHHHHHHHHHHHJJJJJJKKKK",
      ".KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..."
    ] };

    const pendulum = { x: 31, y: 44, rows: [
      "...KGYGK...",
      "..KGYGGOK..",
      ".KWWWYYGOK.",
      "KGWWWGGGGOK",
      "KYWWGGGGGOK",
      "KGYGGGGGGOK",
      "KGYGGGGOOOK",
      "KOGGGGGGOOK",
      ".KOGGGGOOK.",
      "..KOOOOOK..",
      "...KKKKK..."
    ] };

    const crown = { x: 15, y: 8, rows: [
      "...................KKKKK...................",
      "...............KKKKKKKKKKKKK...............",
      "............KKKKKKKKJJJKKKKKKKK............",
      "..........KKKKKKHHHJJJJJHHHKKKKKK..........",
      ".........KKKKJHHHVVOOOOOVVHHHJKKKK.........",
      ".......KKKKJJHVVOGGGGGGGGGOVVHJJKKKK.......",
      "......KKKKJHHVOGGGAAAAAAAGGGOVHHJKKKK......",
      ".....KKKJJHHVYYYAAAAHHHAAAAGGGVHHJJKKK.....",
      "....KKKJTTHVWWYYAWWWHHHWWIAAAGGVHJJJKK.....",
      "....KKHTTHVGWWAWJJWWHHHWJJWIAAGGVHJJKKK....",
      "...KKKJTHVOGAAWWJJWWWWWWJJWWIAAGOVHJJKKK...",
      "...KKJTTHVGGAWWWWWWWWWWWWWWWWIAGGVHJJJKK...",
      "..KKKJTHHOGAWJJWWWWWWWWWWKKWJJIAGOHHJJKKK..",
      "..KKJTTHVGGAWJJWKKWWWWWWKKKWJJIAGGVHJJJKK..",
      ".KKKJTTHVGAAWWWWKKKWWWWKKKWWWWIIAGVHJJJKKK.",
      ".KKHTTTHOGAWWWWWWKKKKHKKKWWWWWWIAGOHJJJHKK.",
      ".KKHJJJHOGAHHHWWWWKKHGHKWWWWWHHHAGOHJJJHKK.",
      ".KKHJJJHOGAHHHWWWWWHGGGHWWWWWHHHAGOHJJJHKK.",
      ".KKHJJJHOGAHHHWWWWWWHGHWWWWWWHHHAGOHJJJHKK.",
      ".KKHJJJHOGAWWWWWWWWWWHWWWWWWWWIIAGOHJJJHKK.",
      ".KKHJJJHVGAIWWWWWWWWWWWWWWWWJJIIAGVHJJJHKK.",
      ".KKHJJJHVGGAWJJWWWWWWWWWWWWWJJIIGGVHJJJHKK.",
      "KKKHHJJHHOGAIJJWWWWWWWWWWWWWWIIAGOHHJJHHKKK",
      "KKHHHHHHHVGGAWWWWWWWWWWWWWWWIIIGGVHHHHHHHKK",
      "KKTTTTTTHVOGAIWWWJJWWWWWJJWWIIAGOVHTTTTJJKK",
      "KKTGGGGTTHVGGAIIWJJWHHHWJJIIIAGGVHTTGGGGJKK",
      "KKJGGGGJJJHVGGAIIIWWHHHWIIIIAGGVHJJJGGGGJKK",
      "KKJJJJJJJJHHVGGGAIIIHHHIIIIGGGVHHJJJJJJJJKK",
      "KKHHHHHHHHHHHVOGGGAAIIIIAGGGOVHHHHHHHHHHHKK",
      "KKHHHHHHHHHHHHVVOGGGGGGGGGOVVHHHHHHHHHHHHKK",
      "KKKKKKKKKKKKKJHHHVVOOOOOVVHHHJKKKKKKKKKKKKK",
      ".KKKKKKKKKKKKKKKHHHHHHHHHHHKKKKKKKKKKKKKKK.",
      "............KKKKKKKKKKKKKKKKKKK............",
      "...............KKKKKKKKKKKKK..............."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x, y, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      paint(casework);
      const phase = (frame % 24) * Math.PI / 12;
      const swing = Math.cos(phase);
      const rise = Math.round(swing * swing);
      for (let i = 0; i <= 14; i++) {
        const x = 36 + Math.round(swing * 3.3 * i / 14);
        dot(x - 1, 35 + i, "O");
        dot(x, 35 + i, "Y");
        dot(x + 1, 35 + i, "G");
      }
      paint(pendulum, Math.round(3.3 * swing), 1 - rise);
      paint(crown, 0, -1);
      return canvas;
    };
  })();
  SPRITES['clock'] = clock_16bit;

  // ---------- hourglass：時の砂時計（ゲームUI / batch:81） ----------
  const hourglass_16bit = (() => {
    // 時の砂時計　12fps・72コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 81;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", H: "#733828", O: "#ca7026",
      G: "#ffbf2f", Y: "#fff28a", a: "#202e63", c: "#258ee8",
      d: "#64ceff", n: "#bcf4ff"
    };

    const frameGold = { x: -2, y: -2, rows: [
      "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
      "..KKKGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGKKK..",
      ".KKKGGYYYYYWWWWWWWWYYYYYYYYYYYYYYGGGGGGGGGGGKKK.",
      "KKKOGGYYYYYYYYYYYYYYYYYYYYYYYYYYYGGGGGGGGGGGOKKK",
      "KKHOOGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGOOHKK",
      "KKKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHKKK",
      ".KKHHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHHKK.",
      "KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK",
      "KKHYYYGGGaccccccccccccccccccccccccccccaYYYGGGHKK",
      "KKHYYYGGGaccddnnnnnnnnnnnnnnnnnnddddccaYYYGGGHKK",
      "KKHGGGGGGaccddnnnnnnnnnnnnnnnnnnddddccaGGGGGGHKK",
      "KKHHHHHHHaccWWnnnnnnnnnnnnnnnnnnddddccaHHHHHHHKK",
      "KKKHHHHHHKacWWdnnnnnnnnnnnnnnnnnddddcaKHHHHHHKKK",
      ".KKHYYOOHKacWWWnnnnnnnnnnnnnnnnndddccaKHYYOOHKK.",
      ".KKHYYOOHKaccWWnnnnnnnnnnnnnnnnndddccaKHYYOOHKK.",
      ".KKHYYOOHKaccWWdnnnnnnnnnnnnnnnddddccaKHYYOOHKK.",
      ".KKHYYOOHKKacWWddnnnnnnnnnnnnnddddccaKKHYYOOHKK.",
      ".KKHYYOOHKKKaccddnnnnnnnnnnnnndddccaKKKHYYOOHKK.",
      ".KKHYYOOHKKKaccdddnnnnnnnnnnnddddccaKKKHYYOOHKK.",
      ".KKHYYOOHKKKKaccdddnnnnnnnnnddddccaKKKKHYYOOHKK.",
      ".KKHYYOOHKKKKKaccdddnnnnnnnddddccaKKKKKHYYOOHKK.",
      ".KKHYYOOHKK.KKKaccdddnnnnnddddccaKKK.KKHYYOOHKK.",
      ".KKHYYOOHKK..KKKaccddnnnnndddccaKKK..KKHYYOOHKK.",
      ".KKHYYOOHKK...KKKaccddnnndddccaKKK...KKHYYOOHKK.",
      ".KKHYYOOHKK....KKaccdddnddddccaKK....KKHYYOOHKK.",
      ".KKHYYOOHKK....KKKaccddddddccaKKK....KKHYYOOHKK.",
      ".KKHYYOOHKK.....KKKaccddddccaKKK.....KKHYYOOHKK.",
      ".KKHYYOOHKK......KKaccddddccaKK......KKHYYOOHKK.",
      ".KKHYYOOHKK.....KKKaccddddccaKKK.....KKHYYOOHKK.",
      ".KKHYYOOHKK....KKKaccddddddccaKKK....KKHYYOOHKK.",
      ".KKHYYOOHKK....KKaccdddnddddccaKK....KKHYYOOHKK.",
      ".KKHYYOOHKK...KKKaccddnnndddccaKKK...KKHYYOOHKK.",
      ".KKHYYOOHKK..KKKaccddnnnnndddccaKKK..KKHYYOOHKK.",
      ".KKHYYOOHKK.KKKaccdddnnnnnddddccaKKK.KKHYYOOHKK.",
      ".KKHYYOOHKKKKKaccWWdnnnnnnnddddccaKKKKKHYYOOHKK.",
      ".KKHYYOOHKKKKaccWWWnnnnnnnnnddddccaKKKKHYYOOHKK.",
      ".KKHYYOOHKKKaccdWWnnnnnnnnnnnddddccaKKKHYYOOHKK.",
      ".KKHYYOOHKKKaccWWWnnnnnnnnnnnndddccaKKKHYYOOHKK.",
      ".KKHYYOOHKKaccWWWnnnnnnnnnnnnnddddccaKKHYYOOHKK.",
      ".KKHYYOOHKaccdWWnnnnnnnnnnnnnnnddddccaKHYYOOHKK.",
      ".KKHYYOOHKaccddnnnnnnnnnnnnnnnnndddccaKHYYOOHKK.",
      ".KKHYYOOHKacWWdnnnnnnnnnnnnnnnnndddccaKHYYOOHKK.",
      "KKKHHHHHHKacWWdnnnnnnnnnnnnnnnnnddddcaKHHHHHHKKK",
      "KKHYYYGGGaccWWnnnnnnnnnnnnnnnnnnddddccaYYYGGGHKK",
      "KKHYYYGGGaccddnnnnnnnnnnnnnnnnnnddddccaYYYGGGHKK",
      "KKHGGGGGGaccddnnnnnnnnnnnnnnnnnnddddccaGGGGGGHKK",
      "KKHHHHHHHaccccccccccccccccccccccccccccaHHHHHHHKK",
      "KKKHHGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGHHKKK",
      ".KKHGGYYYYYWWWWWWWWYYYYYYYYYYYYYYGGGGGGGGGGGHKK.",
      "KKKOGGYYYYYYYYYYYYYYYYYYYYYYYYYYYGGGGGGGGGGGOKKK",
      "KKHOOGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGOOHKK",
      "KKKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHKKK",
      ".KKKHOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOHKKK.",
      "..KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK..",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
      "....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 19, y + 14, 1, 1);
    }



    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 72;
      // 砂が落ちきってから、容器ごと半回転する。
      const flip = Math.max(0, (t - 56) / 16);
      const angle = Math.PI * (1 - Math.cos(flip * Math.PI)) / 2;
      const c = Math.cos(angle), s = Math.sin(angle);
      const level = Math.min(t / 55, 1);
      for (let y = -34; y <= 34; y++) {
        for (let x = -34; x <= 34; x++) {
          const u = Math.round(21.5 + (x + 0.5) * c + y * s);
          const v = Math.round(26 + y * c - (x + 0.5) * s);
          const row = frameGold.rows[v - frameGold.y];
          if (!row || !row[u - frameGold.x]) continue;
          let color = row[u - frameGold.x];
          const distance = Math.abs(u - 21.5);
          const width = Math.min(11, Math.abs(v - 26) * 0.8);
          if (distance <= width && v >= 11 && v <= 41) {
            const top = 11 + 15 * (1 - Math.sqrt(1 - level));
            const heap = 42 - Math.round(15 * level + (1 - distance / 11) * 4 * Math.sin(level * Math.PI));
            if (v < 26 && v >= top || v >= heap) {
              const edge = distance > width - 2;
              color = edge ? "O" : v === Math.ceil(top) || v === heap ? "Y" : "G";
            }
          }
          if (t < 55 && u === 21 + t % 2 && v >= 25 && v <= 41 && (t - v) % 3 !== 0) color = "G";
          dot(x + 22, y + 26, color);
        }
      }
      return canvas;
    };
  })();
  SPRITES['hourglass'] = hourglass_16bit;

  // ---------- wallclock：掛け時計（生活用品 / batch:1191） ----------
  const wallclock_16bit = (() => {
    // 掛け時計　12fps・720コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 71;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#221a33", D: "#35314b", B: "#4a537e", S: "#6888b9",
      C: "#dbf1ff", W: "#fffef9", E: "#ee2034", R: "#f43c49",
      P: "#ff8980", a: "#18254c", b: "#1e3775", c: "#2659a0",
      d: "#6095d5"
    };

    const clock = { x: -2, y: -2, rows: [
      ".......................KKKKKKKKKK........................",
      "...................KKKKKKKKKKKKKKKKKKK...................",
      "................KKKKKKKKcccccccbKKKKKKKK.................",
      "..............KKKKKKcccddddddddddddbbKKKKK...............",
      "............KKKKKcccdddddddddddddddddcbKKKKK.............",
      "...........KKKKccddddddddddddddddddddddcbKKKK............",
      "..........KKKccddddddddddaaaaaaaddddccccccbKKKK..........",
      ".........KKKccdCWddddaaaaSSSSSSSaaaacccccccbKKKK.........",
      "........KKKccdCWCddaaSSSSSSSSSSSSSSSaaccccccbbKKK........",
      ".......KKKccdWWCdaaSSSSSSCCCCCCCSSSSSSaacccccbbKKK.......",
      "......KKKcdCWCCaaSSSSCCCCCCCCCCCCCCCSSSSaaccccbbKKK......",
      ".....KKKcdCCCCaaSSSCCCCCCCCCCCCCCCCCCCSSSaaccccbbKKK.....",
      "....KKKcdCCCdaaSSCCCCCCCWWWWWWWCCCCCCCCCSSaaccccbbKK.....",
      "....KKcddCCdaSSSCCCCWWWWWWWWWWWWWWWCCCCCCSSSaccccbKKK....",
      "...KKKcddddaaSCCCCWWWWWWWWWWWWWWWWWWWCCCCCCSaacccbbKKK...",
      "...KKcddddaaSCCCWWWWWWWWWWWWWWWWWWWWWWWCCCCCSaacccbbKK...",
      "..KKKcddddaSCCCWWWWWWWWWWWWWWWWWWWWWWWWWCCCCCSacccbbKKK..",
      "..KKcddddaSCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCSacccbbKK..",
      ".KKKcddddaSCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCSacccbbKK..",
      ".KKccdddaSCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCSacccbKKK.",
      ".KKcddddaCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCCacccbbKK.",
      ".KKcdddaSCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCSaccbbKK.",
      "KKKddddaSWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCSaccbbKK.",
      "KKcddddaCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCacccbKKK",
      "KKccdddaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCacccbbKK",
      "KKcccdaSWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCSaccbbKK",
      "KKccccaCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCaacbbKK",
      "KKccccaCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCaacbbKK",
      "KKccccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaabbKK",
      "KKccccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaabbKK",
      "KKbcccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaabbKK",
      "KKacccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaabaKK",
      "KKKccccWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaKKK",
      ".KKccccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaKK.",
      ".KKbcccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaKK.",
      ".KKacccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaKK.",
      ".KKKbcccWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCaaaaaKKK.",
      "..KKbcccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaabKK..",
      "..KKabcccWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaKK..",
      "..KKKbcccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaabKKK..",
      "...KKabcccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaaKK...",
      "...KKKabccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaKKK...",
      "....KKabbccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaaKK....",
      "....KKKabbccaWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaaKKK....",
      ".....KKKabbccaCWWWWWWWWWWWWWWWWWWWWWWWWWCCCaaaaaaKKK.....",
      "......KKKabbccaaWWWWWWWWWWWWWWWWWWWWWWWCCaaaaaaaKKK......",
      ".......KKaabbccaaCWWWWWWWWWWWWWWWWWWWCCCaaaaabaaKK.......",
      ".......KKKaaabbccaaCWWWWWWWWWWWWWWWCCCaaaaaaaaaKKK.......",
      "........KKKKaabbbccaaCCCWWWWWWWCCCCCaaaaaaaaaKKKK........",
      ".........KKKKaaabbbbcaaaaCCCCCCCaaaaaaaaaaaaKKKK.........",
      "...........KKKaaaabbbbbbcaaaaaaaaaaaaaaaaaaKKK...........",
      "............KKKKaaaabbbbbbbbaaaaaaaaaaaaaKKKK............",
      ".............KKKKKaaaaaaabbbbaaaaaaaaaaKKKKK.............",
      "...............KKKKKKaaaaaaaaaaaaaaaKKKKKK...............",
      ".................KKKKKKKKaaaaaaaKKKKKKKK.................",
      "....................KKKKKKKKKKKKKKKKK....................",
      "........................KKKKKKKKK........................"
    ] };

    const hours = { x: 7, y: 7, rows: [
      "..................DD..................",
      "..................DD..................",
      ".........BB.......DD.......BB.........",
      ".........BBB......DD.......BB.........",
      "..........BB......DD......BBB.........",
      "..........BB..............BB..........",
      "......................................",
      "......................................",
      "......................................",
      "..BB..............................BB..",
      "..BBBB..........................BBBB..",
      "...BBB..........................BBB...",
      "......................................",
      "......................................",
      "......................................",
      "......................................",
      "......................................",
      "......................................",
      "DDDDD............................DDDDD",
      "DDDDD............................DDDDD",
      "......................................",
      "......................................",
      "......................................",
      "......................................",
      "......................................",
      "......................................",
      "....BB..........................BB....",
      "..BBBB..........................BBBB..",
      "..BBB............................BBB..",
      "......................................",
      "......................................",
      "......................................",
      "..........BB..............BB..........",
      "..........BB......DD......BBB.........",
      ".........BBB......DD.......BB.........",
      ".........BB.......DD.......BB.........",
      "..................DD..................",
      "..................DD.................."
    ] };

    const hands = { x: 16, y: 14, rows: [
      ".....................BKK",
      "....................BKKK",
      "...................BKKKK",
      "..................BKKKK.",
      ".................BKKKK..",
      "KKK.............BKKKK...",
      "KKKKK.........KBKKKK....",
      "KKKKKK.......KBKKKK.....",
      ".KKKKKKK....KBKKKK......",
      "...KKKKKK..KBKKK........",
      "....KKKKKKKBKKK.........",
      "......KKKKKKKK..........",
      ".......KKKKKK...........",
      ".........KKK............"
    ] };

    const pin = { x: 23, y: 23, rows: [
      "..EEE..",
      ".RPPEE.",
      "KRWWEEK",
      "KRWWEEK",
      "KKEEEKK",
      ".KKKKK.",
      "..KKK.."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 9, y + 9, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function stroke(x, y, endX, endY, width, color) {
      const length = Math.max(Math.abs(endX - x), Math.abs(endY - y), 1);
      const offset = Math.floor(width / 2);
      for (let j = 0; j <= length; j++) {
        const u = Math.round(x + (endX - x) * j / length) - offset;
        const v = Math.round(y + (endY - y) * j / length) - offset;
        for (let a = 0; a < width; a++) {
          for (let b = 0; b < width; b++) dot(u + a, v + b, color);
        }
      }
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 720;
      paint(clock);
      paint(hours);
      paint(hands);
      const a = (Math.floor(t / 12) + 19) * Math.PI / 30;
      const x = Math.sin(a), y = -Math.cos(a);
      stroke(26 - Math.round(5 * x), 26 - Math.round(5 * y), 26 + Math.round(18 * x), 26 + Math.round(18 * y), 1, "E");
      paint(pin);
      return canvas;
    };
  })();
  SPRITES['wallclock'] = wallclock_16bit;

  // ---------- book：本（道具 / batch:881） ----------
  const book_16bit = (() => {
    // 本　12fps・64コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 76;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", M: "#76162c", E: "#a62329", R: "#cf3632",
      P: "#ff8980", j: "#401824", H: "#651c1c", J: "#9c3425",
      O: "#b54e27", T: "#cd8d3a", G: "#ffbf2f", Y: "#fff28a",
      I: "#ffd586", F: "#ffeec4"
    };

    const block = { x: -2, y: -2, rows: [
      "................................KKKK.....................",
      "..............................KKKKKKK....................",
      "...........................KKKKKKMMKKK...................",
      "........................KKKKKKKMEEMMKK...................",
      "......................KKKKKKMEEEEEEMKKK..................",
      "...................KKKKKKMMEEEEEEEEMMKKK.................",
      "................KKKKKKKMEEEEEEEEEEEEMMKK.................",
      "..............KKKKKKMEEEEEEEEEEEJJEEEMKKK................",
      "...........KKKKKKMMEEEEEEEEEEJJIIJJEEMMKK................",
      "........KKKKKKKMEEEEEEEEEEJJIIIIIIJEEEMKKK...............",
      "......KKKKKKMEEEEEEEEEEJJIIIIIIFFIIJEEMMKKK..............",
      "...KKKKKKMEEEEEEEEEEJJIIIIIIIFFFFFIJJEEMMKK..............",
      ".KKKKKKMEMMEEEEEEJJJIIIIIIIFFFFFFFFIJEEEMKKK.............",
      "KKKKMMMJHHMMEEJJJIIIIIIIFFFFFFFFFFFIIJEEMMKKK............",
      "KKMMMJJJHHMMJJIIIIIIIIFFFFFFFFFFFFFFIIJEEMMKK............",
      "KKMHJJJJJHHMMIIIIIIFFFFFFFFFFFFFFFFFFIJEEEMKKK...........",
      "KKMHJJJJJHHMMIIIIFFFFFFFFFFFFFFFFFFFFFIJEEMMKK...........",
      "KKMHHJJJJJHHMMIFFFFFFFFFFFFFFFFFFFFFFFIIJEEMKKK..........",
      "KKMHHJJJJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFIIEEMMKKK.........",
      "KKMMHHJJJJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFIJEEMMKK.........",
      "KKMMHHJJJJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFIJEEMKKK........",
      "KKMMHHHJJJJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFIIEEMMKKK.......",
      "KKMMHHHJJJJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFIIEEMMKK.......",
      "KKMMHHHHGJJJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFIJEEMKKK......",
      "KKMMMHHHGGGJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFFIEEMMKK......",
      "KKMMMHHGGGGGJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFIIEEMKKK.....",
      "KKKMMMHGGGGGGJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFFIIEMMKKK....",
      ".KKMMMGGGGGGGJJHHMMFFFFFFFFFFFFFFFFFFFFFFFFFFFIEEMMKK....",
      ".KKKMMGGGGGGGGJHHMMMFFFFFFFFFFFFFFFFFFFFFFFFFFFIEEMKKK...",
      "..KKMMMGGGGJJJJJHMMMFFFFFFFFFFFFFFFFFFFFFFFFFFFIIEMMKKK..",
      "..KKMMMGGGHJJJJJHHMMMFFFFFFFFFFFFFFFFFFFFFFFFFFFIIEMMKK..",
      "..KKKMMMGGHJJJJJJHMMMFFFFFFFFFFFFFFFFFFFFFFFFFFFTTTEMKKK.",
      "...KKMMMGHHJJJJJJHHMMMFFFFFFFFFFFFFFFFFFFFTTTTTTTTTEMMKK.",
      "...KKKMMMHHHJJJJJJHMMMFFFFFFFFFFFFFFFTTTTTTTTTTTTTTTEMKKK",
      "....KKMMMHHHJJJJJJHHMMMFFFFFFFFFTTTTTTTTTTTTTTTTTTTTEMMKK",
      "....KKMMMMHHHJJGGGGHMMMFFFTTTTTTTTTTTTTTTTTTTTTTTTTTEEMKK",
      "....KKKMMMHHHJGGGGGHHMMMTTTTTTTTTTTTTTTTTTTTTTTTTTFIEEMKK",
      ".....KKMMMHHHHGGGGGGHMMMTTTTTTTTTTTTTTTTTTTTTTTFFFFIEEMKK",
      ".....KKKMMMHHGGGGGGGHHMMMTTTTTTTTTTTTTTTTTTFFFFIIFFIEEMKK",
      "......KKMMMHGGGGGGGJJHMMMTTTTTTTTTTTTTTTFFFFIIIFFFFIEEMKK",
      "......KKMMMMGGGGGJJJJHHMMMTTTTTTTTTTTFFFIIIIFFTTFIIIEEMKK",
      "......KKKMMGGGGGJJJJJJHMMMTTTTTTTFFFFIIIFFTTTTIIIIIIEEMKK",
      ".......KKMMMGGGHJJJJJJHHMMMTTTFFFFIIIFRRMTIIIIIIIIJJEEMKK",
      ".......KKMMMGGGHJJJJJJJHMMTFFFFIIIFRRRRRMIIIIIJJJJEEMMMKK",
      ".......KKKMMMGHHHJJJJJJMMMFIIIIFMRRRRRRRMIIJJJEEEMMMMKKKK",
      "........KKMMMGHHHJJJJJMMMIIFFFFFMRPRRRRRMJJEEEMMMMKKKKKK.",
      "........KKKMMMHHHHJJJMMMMFFFIIIIMRPRRRRRMEEMMMMKKKKKKK...",
      ".........KKMEMMHHHJHMMMMFIIIIIIIMRPRRRRRRMMMKKKKKKK......",
      ".........KKMMMMHHHHHMMMMIIIIJJJJMRPRRRRRRMKKKKKK.........",
      ".........KKKMEMMHHHHHMMIIJJJEEEEMRPRRRRRRMKKK............",
      "..........KKMMEMHHHHHMMJJEEEEEEMMRRRRMRRRMKK.............",
      "..........KKKMEMMMHHHMMEEEEEMMMKMRRRMMMMRMKK.............",
      "...........KKMMMMMMMMMMEEMMMKKKKMRRMMKMMMMKK.............",
      "...........KKKKMMMMMMMMMMKKKKKKKMRMMKKKKMMKK.............",
      "............KKKKKKKMMMKKKKKKK.KKMMMKKKKKKKKK.............",
      "..............KKKKKKKKKKKK....KKMMKKK..KKKK..............",
      "..................KKKKK.......KKMKKK.....................",
      "..............................KKKKK......................",
      "...............................KKK......................."
    ] };

    const cover = { x: -1, y: -1, rows: [
      "..................................KK..................",
      "...............................KKKjjK.................",
      "............................KKKjjJJjjK................",
      "..........................KKjjJJJEEJjK................",
      ".......................KKKjJJIIEEEEEjjK...............",
      "....................KKKjjJIIIEEEMMEEJjK...............",
      ".................KKKjjJJIIEEEEMRRMMEEjjK..............",
      "..............KKKjjJJIIIEEEMMRRRRRMEEJjK..............",
      "...........KKKjjJJIIIEEEEMRRRRRRRRMMEEHjK.............",
      ".........KKjjJJJIIEEEEMMRRRRRRRRRRRMEEJjjK............",
      "......KKKjjJJIIIEEEEMMRRRRRRRRRRRRRMMEEHjK............",
      "...KKKjjJJJIIEEEEMMRRRRRRRRRRRRRRRRRMEEJjjK...........",
      ".KKjJJJJJJHHEEEMMRRRRRRRRRRRRRRRRRREMMEEJjK...........",
      "KjJJJOOJJJHHHMMRRRRRRRRRRRRRRRRRRREEMMEEJjjK..........",
      "KjHJJOOOJJGGHEMRRRRRRRRRRRRRRRRRREEEEMMEEJjK..........",
      "KjHJJJOOGYGGGHMMRRRRRRRRRRRRRRREEEEEEMMEEJHjK.........",
      "KjHHJJGYYYYGGHEMRRRRRRRRRRRRRREEEEEEEEMMEEJjjK........",
      "KjjHGYYYYYYGGGHMMRRRRRRRRRRRREEEEEEEEEMMEEEHjK........",
      ".KjHHGYYYYGGGGHEMRRRRRRRRRRREEEEEEEEEEEMMEEJjjK.......",
      ".KjjHGYYGGGGJHHHMMRRRRRRRRREEEEEEEEEEEEEMEEEHjK.......",
      "..KjHHGGGGOJJJHHEMRRRRRRRREEEEEEEEEEEEEEMMEEJHjK......",
      "..KjjHGGJOOJJJHHHMMRRRRRREEEEEEEEEEEEEEEEMEEEHjK......",
      "...KjHHJJOOOJJJHHEMRRRREEEEEEEEEEEEEEEEEEMMEEJHjK.....",
      "...KjjHJJJOOJJJHHHMMRREEEEEEEEEEEEEEEEEEEEMEEEJjK.....",
      "....KjHHJJOOOJJJHHEMREEEEEEEEEEEEEEEEEEEEEMMEEJHjK....",
      "....KjjHJJJOOJJJHHHMMEEEEEEEEEEEEEEEEEEEEEEMEEEJjjK...",
      ".....KjHHJJOOOJJJHHEMEEEEEEEEEEEEEEEEEEEEEEMMEEJHjK...",
      ".....KjjHJJJOOJJJHHHMMEEEEEEEEEEEEEEEEEEEEEEMEEEJHjK..",
      "......KjHHJJOOOJJJHHEMEEEEEEEEEEEEEEEEEEEEEEMMEEJHjK..",
      "......KjjHJJJOOJJJHHHMMEEEEEEEEEEEEEEEEEEEEEEMEEEJHjK.",
      ".......KjHHJJOOOJJJHHEMEEEEEEEEEEEEEEEEEEEEMMMMEEJHjK.",
      ".......KjjHJJJOOJJJHHHMMEEEEEEEEEEEEEEEEMMMMTTEEEEJHjK",
      "........KjHHJJOOOJJGGHEMEEEEEEEEEEEEEMMMMTTTEEEEJHHHjK",
      "........KjjHJJJOOGGYYGHMMEEEEEEEEEMMMMTTTEEEEJHHHHHHjK",
      ".........KjHHJJGGYYYYGHEMEEEEEEMMMTTTTEEEEJHHHHHHHjjjK",
      ".........KjjHGGYYYYYGGGHMMEEMMMTTTEEEEEJHHHHHHHjjjjKK.",
      "..........KjHHGYYYGGGGGHEMMMTTTEEEEJJHHHHHHjjjjjKKK...",
      "..........KjjHGGGGGGGJHHHMTTEEEEJJHHHHHHjjjjjKKK......",
      "...........KjHHGGGGOJJJHHEEEEJJHHHHHHjjjjjKKK.........",
      "...........KjjHGGJOOJJJHHHJJHHHHHjjjjjjKKK............",
      "............KjHHJJOOOJJJHHHHHHjjjjjjKKK...............",
      "............KjjHJJJOOJHHHHHjjjjjKKKK..................",
      ".............KjHHJJHHHHjjjjjjKKK......................",
      ".............KjjjHHHjjjjjjKKK.........................",
      "..............KjjjjjjjjKKK............................",
      "...............KKjjjKKK...............................",
      ".................KKK.................................."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 12, y + 12, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const i = Math.round(c * x + s * y + cx - part.x);
          const j = Math.round(c * y - s * x + cy - part.y);
          if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
        }
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 64;
      const lift = pulse(t, 9, 23, 28, 47);
      paint(block);
      const angle = -.079 * lift;
      tilt(cover, 9, 23, angle, -Math.round(lift), -Math.round(lift));
      return canvas;
    };
  })();
  SPRITES['book'] = book_16bit;

  // ---------- notebook：ノート（道具 / batch:881） ----------
  const notebook_16bit = (() => {
    // ノート　12fps・62コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 69;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
      A: "#acbfe0", C: "#daeaff", W: "#fffefd", a: "#152963",
      b: "#18469d", c: "#1a81e4", d: "#56bcff", n: "#abe9ff"
    };

    const pages = { x: 2, y: 0, rows: [
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      ".KKKbbSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSbKKK.",
      "KKKbcSWWWWWWWWWWWWWCCCCCCCCCCCCCCCCCCCCSbKKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCACBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCCBaKK",
      "KKacBCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKacBCCCWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCCBaKK",
      "KKaccBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCBbaKK",
      "KKabcBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBbbaKK",
      "KKKabbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbaKKK",
      ".KKKaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaKKK.",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..."
    ] };

    const cover = { x: 3, y: -1, rows: [
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
      "..KbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbK..",
      ".KbddnnnnnnnnnnnnnnnnnnnnnddddddddddddbbK.",
      "KacdddddddddWWWWWdddddddddddddddddddddcbaK",
      "KacdddddaadnnnnnnnnnnnnnddddddddddddddcbaK",
      "KabbbbbbaadnnnnnnnnnnnnnddddddddddcccccbaK",
      "KabbbbbbaaddcdddddddddddddddddcccccccccbaK",
      "KabbbbbbaaddcdddddddddddccccccccccccAccbaK",
      "KabbbbbbaaddccddddccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccAccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddcccccccccccccccccccccccccccbaK",
      "KabbbbbbaaddccccccccccccccccccccccccccbbaK",
      "KabbbbbbaaddccccccccccccccccccccccccbbbbaK",
      "KabbbbbbaaddccccccccccccccccccccccbbbbbbaK",
      "KabbbbbbaaddccccccccccccccccccbbbbbbbbbbaK",
      "KabbbbbbaaddccccccccccccbbbbbbbbbbbbbbbbaK",
      "KabbbbbbaaddcbbbbbbbbbbbbbbbbbbbbbbbbbbbaK",
      ".KbbbbbbaaddbbbbbbbbbbbbbbbbbbbbbbbbbbbaK.",
      ".KbbbbbbaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaK..",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..."
    ] };

    const binding = { x: -3, y: 2, rows: [
      "..KKKKKKKKKK...",
      ".KDDDDDDDDDDK..",
      "KDDCWWWCCCSDDK.",
      "KDBCWWWCCCSSDKK",
      "KDBSSSSSSSSDDK.",
      ".KDDDDDDDDDDK..",
      "..KKKKKKKKKK...",
      "..KKKKKKKKKK...",
      ".KDDDDDDDDDDK..",
      "KDDCWWWCCCSDDK.",
      "KDBCWWWCCCSSDKK",
      "KDBSSSSSSSSDDK.",
      ".KDDDDDDDDDDK..",
      "..KKKKKKKKKK...",
      "..KKKKKKKKKK...",
      ".KDDDDDDDDDDK..",
      "KDDCWWWCCCSDDK.",
      "KDBCWWWCCCSSDKK",
      "KDBSSSSSSSSDDK.",
      ".KDDDDDDDDDDK..",
      "..KKKKKKKKKK...",
      "..KKKKKKKKKK...",
      ".KDDDDDDDDDDK..",
      "KDDCWWWCCCSDDK.",
      "KDBCWWWCCCSSDKK",
      "KDBSSSSSSSSDDK.",
      ".KDDDDDDDDDDK..",
      "..KKKKKKKKKK...",
      "..KKKKKKKKKK...",
      ".KDDDDDDDDDDK..",
      "KDDCWWWCCCSDDK.",
      "KDBCWWWCCCSSDKK",
      "KDBSSSSSSSSDDK.",
      ".KDDDDDDDDDDK..",
      "..KKKKKKKKKK...",
      "..KKKKKKKKKK...",
      ".KDDDDDDDDDDK..",
      "KDDCWWWCCCSDDK.",
      "KDBCWWWCCCSSDKK",
      "KDBSSSSSSSSDDK.",
      ".KDDDDDDDDDDK..",
      "..KKKKKKKKKK..."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 13, y + 8, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
      if (sx <= 0 || sy <= 0) return;
      const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
      const x = cx + dx + Math.round((part.x - cx) * sx);
      const y = cy + dy + Math.round((part.y - cy) * sy);
      for (let j = 0; j < h; j++) {
        const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
        for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 62;
      const turn = pulse(t, 6, 22, 25, 44);
      const scale = 1 - .19 * turn;
      paint(pages);
      stretch(cover, 5, 22, scale, 1);
      if (turn > .25) {
        const x = 5 + Math.round(38 * scale);
        for (let j = 2; j <= 41; j++) {
          dot(x - 1, j, "d");
          if (j < 12) dot(x - 2, j, "n");
        }
      }
      paint(binding);
      return canvas;
    };
  })();
  SPRITES['notebook'] = notebook_16bit;

  // ---------- open_textbook：開いた教科書（文房具 / batch:3141） ----------
  const open_textbook_16bit = (() => {
    // 開いた教科書
    const S = 68;
    const PAL = {
      K: "#251728", W: "#ffffff", a: "#4a2a14", b: "#6e3f1c", c: "#92582a", d: "#b87a3c", e: "#d9a05a",
      f: "#f0c585", g: "#4b5470", h: "#7a86a3", i: "#a9b4cb", j: "#d2dae8", k: "#f4f7fc", l: "#c9c1b0",
      m: "#e6e0d0", n: "#f7f3e8", o: "#fffdf6", p: "#7a1626", q: "#b3223a", r: "#de3a45", s: "#ff6a62",
      t: "#1d3f8a", u: "#2f6bd0", v: "#5a9cf0", x: "#9ccaff", y: "#1f6b45", z: "#2f9a5c", A: "#58c77a",
      B: "#a5ec9a", C: "#b8801a", D: "#f0b429", E: "#ffd95a", F: "#fff1a0", G: "#c25a14", H: "#ee8a2a",
      I: "#ffb35a", J: "#c4437a", L: "#ee6fa0", M: "#ffa6c6", N: "#5a3a9a", O: "#8a62d0", P: "#b898f0",
      Q: "#0c0a12", R: "#1d1a26", S: "#34303f", T: "#55506a", U: "#1d6e6a", V: "#2f9e96", X: "#6fd2c6"
    };
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = S;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(S, S);
    const g = new Array(S * S).fill("");
    const post = [];
    const ALL = Object.keys(PAL).join("");
    const rgb = {};
    for (const k in PAL) {
      const n = parseInt(PAL[k].slice(1), 16);
      rgb[k] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    let CA = 1, SA = 0, OX = 0, OY = 0, TX = 0, TY = 0, SH = null;

    // 回転・平行移動の変換を設定
    function xf(a, ox, oy, tx, ty) {
      CA = Math.cos(a); SA = Math.sin(a); OX = ox; OY = oy; TX = tx || 0; TY = ty || 0;
    }
    function shape(x0, y0, x1, y1, fn, over) {
      let a = 999, b = 999, e = -999, f = -999;
      for (let k = 0; k < 4; k++) {
        const cx = (k & 1 ? x1 : x0) - OX, cy = (k & 2 ? y1 : y0) - OY;
        const X = OX + TX + cx * CA - cy * SA, Y = OY + TY + cx * SA + cy * CA;
        if (X < a) a = X; if (X > e) e = X; if (Y < b) b = Y; if (Y > f) f = Y;
      }
      const xa = Math.max(0, Math.floor(a) - 1), xb = Math.min(S - 1, Math.ceil(e) + 1);
      const ya = Math.max(0, Math.floor(b) - 1), yb = Math.min(S - 1, Math.ceil(f) + 1);
      for (let y = ya; y <= yb; y++) {
        for (let x = xa; x <= xb; x++) {
          const dx = x - OX - TX, dy = y - OY - TY;
          const lx = OX + dx * CA + dy * SA, ly = OY - dx * SA + dy * CA;
          if (lx < x0 - 0.5 || lx > x1 + 0.5 || ly < y0 - 0.5 || ly > y1 + 0.5) continue;
          const i = y * S + x;
          if (over && (!g[i] || over.indexOf(g[i]) < 0)) continue;
          const c = fn(lx, ly, x, y);
          if (c) g[i] = c === "!" ? "" : c;
        }
      }
    }
    function dot(x, y, c) {
      const dx = x - OX, dy = y - OY;
      const X = Math.round(OX + TX + dx * CA - dy * SA), Y = Math.round(OY + TY + dx * SA + dy * CA);
      if (X >= 0 && Y >= 0 && X < S && Y < S) g[Y * S + X] = c;
    }
    // 変換後の座標を返す
    function tp(x, y) {
      const dx = x - OX, dy = y - OY;
      return [Math.round(OX + TX + dx * CA - dy * SA), Math.round(OY + TY + dx * SA + dy * CA)];
    }
    // 矩形（x, y, 幅, 高さ）
    function rect(x, y, w, h, c, over) {
      shape(x, y, x + w - 1, y + h - 1, typeof c === "function" ? c : () => c, over);
    }
    // 角丸矩形（両端の座標を含む）
    function rr(x0, y0, x1, y1, r, c, over) {
      shape(x0, y0, x1, y1, (lx, ly, x, y) => {
        const cx = lx < x0 + r ? x0 + r : lx > x1 - r ? x1 - r : lx;
        const cy = ly < y0 + r ? y0 + r : ly > y1 - r ? y1 - r : ly;
        const dx = lx - cx, dy = ly - cy;
        if (dx * dx + dy * dy > r * r + 0.3) return null;
        return typeof c === "function" ? c(lx, ly, x, y) : c;
      }, over);
    }
    // 縦・横・斜めのグラデーション関数
    function gy(y0, y1, ramp) {
      return (lx, ly) => { let k = Math.floor((ly - y0) / (y1 - y0 + 1) * ramp.length); return ramp[k < 0 ? 0 : k >= ramp.length ? ramp.length - 1 : k]; };
    }
    function gx(x0, x1, ramp) {
      return (lx, ly) => { let k = Math.floor((lx - x0) / (x1 - x0 + 1) * ramp.length); return ramp[k < 0 ? 0 : k >= ramp.length ? ramp.length - 1 : k]; };
    }
    // 球状の陰影つき楕円（ramp は暗→明）
    function ell(cx, cy, rx, ry, ramp, over) {
      const n = ramp.length;
      shape(cx - rx, cy - ry, cx + rx, cy + ry, (lx, ly, x, y) => {
        const nx = (lx - cx) / rx, ny = (ly - cy) / ry, d = nx * nx + ny * ny;
        if (d >= 1) return null;
        if (n === 1) return ramp;
        const v = -0.45 * nx - 0.55 * ny + 0.7 * Math.sqrt(1 - d);
        let k = Math.floor(v * n);
        return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
      }, over);
    }
    function seg(x0, y0, x1, y1, r0, r1, c, over) {
      const R = Math.max(r0, r1) + 1, ddx = x1 - x0, ddy = y1 - y0, L2 = ddx * ddx + ddy * ddy || 1;
      shape(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, (lx, ly, x, y) => {
        let t = ((lx - x0) * ddx + (ly - y0) * ddy) / L2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const px = x0 + t * ddx - lx, py = y0 + t * ddy - ly, r = r0 + (r1 - r0) * t;
        if (px * px + py * py > r * r) return null;
        return typeof c === "function" ? c(lx, ly, x, y, t) : c;
      }, over);
    }
    function poly(p, c, over) {
      let a = 999, b = 999, e = -999, f = -999;
      for (const q of p) {
        if (q[0] < a) a = q[0]; if (q[0] > e) e = q[0]; if (q[1] < b) b = q[1]; if (q[1] > f) f = q[1];
      }
      shape(a, b, e, f, (lx, ly, x, y) => {
        let inside = false;
        for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
          const xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
          if ((yi > ly) !== (yj > ly) && lx < (xj - xi) * (ly - yi) / (yj - yi) + xi) inside = !inside;
        }
        return inside ? (typeof c === "function" ? c(lx, ly, x, y) : c) : null;
      }, over);
    }
    // 1ピクセル幅の直線
    function ln(x0, y0, x1, y1, c) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) dot(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c);
    }
    // 斜めの光の帯：既存の色（over）の上にだけ描く。t は帯の位置、w は幅
    function band(x0, y0, x1, y1, t, w, c, over) {
      shape(x0, y0, x1, y1, (lx, ly) => {
        const u = (lx - x0) + (ly - y0);
        return u >= t && u < t + w ? c : null;
      }, over || ALL);
    }
    // 輪郭の外側に載せるきらめき用ピクセル
    function glint(x, y, c) { post.push([x, y, c]); }
    function sparkle(x, y, r, c, c2) {
      glint(x, y, c2 || c);
      for (let k = 1; k <= r; k++) {
        const cc = k === r ? c : c2 || c;
        glint(x - k, y, cc); glint(x + k, y, cc); glint(x, y - k, cc); glint(x, y + k, cc);
      }
    }
    const tri = (ph) => Math.sin(ph);
    const clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
    const ease = (v) => { v = clamp01(v); return v * v * (3 - 2 * v); };

    const N = 60;
    function rightTex(px, py) {
      // 右ページ（赤いグラフ風）: px 0..25, py 0..37
      if (px > 2.5 && px < 4 && py > 6 && py < 30) return "l";
      if (py > 29 && py < 31 && px > 2 && px < 24) return "l";
      const bars = [[5, 20, "r"], [10, 12, "q"], [15, 17, "r"], [20, 8, "s"]];
      for (const b of bars) if (px >= b[0] && px < b[0] + 4 && py < 29 && py >= b[1]) return px < b[0] + 1 ? "s" : b[2];
      if (py > 3 && py < 5 && px > 3 && px < 17) return "m";
      return null;
    }
    function scene(f) {
      const ph = f * Math.PI * 2 / N;
      const th = 2.7 * Math.max(0, Math.sin(ph)) ** 0.9;
      // 表紙と厚み
      rr(5, 12, 63, 58, 3, (lx, ly) => ly > 56 ? "t" : ly > 53 ? "u" : "t");
      rect(6, 55, 56, 1, "v");
      rect(10, 51, 48, 4, (lx, ly) => (ly - 51) % 2 === 0 ? "n" : "m");
      // 左ページ（青い図形）
      rect(9, 14, 25, 37, (lx, ly) => lx > 30.5 ? "m" : "n");
      ell(20, 25, 6.5, 6.5, "tuvx");
      poly([[12, 44], [20, 33], [28, 44]], gx(12, 28, "tuuvv"));
      rect(26, 20, 6, 6, "u");
      rect(27, 21, 2, 2, "x");
      rect(14, 45, 14, 1, "x");
      // 右ページ（めくれる前の下の紙）
      rect(34, 14, 25, 37, (lx, ly) => lx < 36.5 ? "m" : "n");
      rr(41, 24, 52, 35, 2, "A");
      rr(42, 25, 51, 34, 1, "B");
      rect(41, 39, 12, 1, "z");
      // 製本の谷
      rect(33, 14, 2, 37, "l");
      // めくれるページ
      const w = 25 * Math.cos(th), s = Math.sin(th);
      const lift = Math.round(3 * s), lift2 = Math.round(1.5 * s);
      if (Math.abs(w) > 0.5) {
        const xE = 34 + w;
        const front = th < Math.PI / 2;
        poly([[34, 14], [xE, 14 - lift], [xE, 51 - lift2], [34, 51]], (lx, ly, x, y) => {
          const edge = Math.abs(lx - xE) < 1.2;
          if (front) {
            const px = (lx - 34) / Math.max(w, 0.1) * 25, py = ly - 14;
            const c = rightTex(px, py);
            if (c) return c;
            return edge ? "m" : "o";
          }
          return edge ? "l" : (ly > 48 ? "m" : "n");
        });
      }
    }

    function flush() {
      const d = img.data;
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const i = y * S + x, o = i * 4;
          let c = g[i];
          if (!c && ((x > 0 && g[i - 1]) || (x < S - 1 && g[i + 1]) || (y > 0 && g[i - S]) || (y < S - 1 && g[i + S]))) c = "K";
          if (c) {
            const p = rgb[c];
            d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
          } else {
            d[o] = d[o + 1] = d[o + 2] = d[o + 3] = 0;
          }
        }
      }
      for (const q of post) {
        if (q[0] < 1 || q[1] < 1 || q[0] > S - 2 || q[1] > S - 2) continue;
        const o = (q[1] * S + q[0]) * 4, p = rgb[q[2]];
        d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    }

    return function(frame = 0) {
      g.fill("");
      post.length = 0;
      xf(0, 0, 0, 0, 0);
      scene(((frame % N) + N) % N);
      flush();
      return canvas;
    };
  })();
  SPRITES['open_textbook'] = open_textbook_16bit;

  // ---------- bookshelf：本棚（家具 / batch:861） ----------
  const bookshelf_16bit = (() => {
    // 本棚　12fps・64コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 70;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", M: "#7e1933", E: "#bf1c39", R: "#f43c49",
      P: "#ff8980", j: "#482333", H: "#74351f", J: "#9e5227",
      O: "#cb7130", T: "#efa54e", G: "#ffbf2f", Y: "#fff28a",
      I: "#ffe69c", V: "#154336", N: "#237942", U: "#4db349",
      a: "#202e63", b: "#2a56ae", c: "#258ee8", f: "#49266a",
      g: "#7241b1", h: "#9c6cfa"
    };

    const caseWood = { x: -2, y: -2, rows: [
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK...",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      ".KKKJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJKKK.",
      "KKKJIIIIIIIIIIIIIIIIIIIIIIIIITTTTTTTTTTTTTTTJKKK",
      "KKHOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTOJHKK",
      "KKHOTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTOJHKK",
      "KKHJOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOJJHKK",
      "KKKHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHKKK",
      ".KKjHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHjKK.",
      ".KKjTTOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJJJjKK.",
      ".KKjTTOHEEEMHHHHHNNNVHHHHHHHHHHHHHHbbbbaHJJJjKK.",
      ".KKjTTOHRREMHHHHHUUNVOOHHHHHHHHHHHHcccbaHJJJjKK.",
      ".KKjTTOHIIIMbbbbaIIIVGOHHHHHHHHHHHHIIIIaHJJJjKK.",
      ".KKjTTOHRREMcccbaUUNVIIHHHHHHHHHHHHcccbaHJJJjKK.",
      ".KKjTTOHRREMIIIIaUUNVGOHHHHHHHHHHHHcccbaHJJJjKK.",
      ".KKjTTOHRREMcccbaUUNVGOHHHHHHHHHHHHcccbaHJJJjKK.",
      ".KKjTTOHRREMcccbaUUNVGOHHHHHHHHHHHHcccbaHJJJjKK.",
      ".KKjTTOHTTTMTTTTaTTTVTTHHHHHHHHHHHHTTTTaHJJJjKK.",
      ".KKjTTOjEEEMbbbbaNNNVOOHjjjjjjjjjjjbbbbajJJJjKK.",
      ".KKjTTOjMMMMaaaaaVVVVHHHjjjjjjjjjjjaaaaajJJJjKK.",
      ".KKjTTjTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTjJJjKK.",
      ".KKjTTjOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOjJJjKK.",
      ".KKjTTjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjJJjKK.",
      ".KKjTTjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjJJjKK.",
      ".KKjTTOHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHJJJjKK.",
      ".KKjTTOHHHHHHHHHHHbbbbbaHHHHHHHHEEEMHHHHHJJJjKK.",
      ".KKjTTOHNNNNVHHHHHccccbaOOHHHHHHRREMgggfHJJJjKK.",
      ".KKjTTOHUUUNVNNNVHIIIIIaGOHHEEEMIIIMhhgfHJJJjKK.",
      ".KKjTTOHIIIIVUUNVHccccbaIIHHRREMRREMIIIfHJJJjKK.",
      ".KKjTTOHUUUNVIIIVHccccbaGOHHIIIMRREMhhgfHJJJjKK.",
      ".KKjTTOHUUUNVUUNVHccccbaGOHHRREMRREMhhgfHJJJjKK.",
      ".KKjTTOHUUUNVUUNVHccccbaGOHHRREMRREMhhgfHJJJjKK.",
      ".KKjTTOHTTTTVTTTVHTTTTTaTTHHTTTMTTTMTTTfHJJJjKK.",
      ".KKjTTOHNNNNVNNNVHbbbbbaOOHHEEEMEEEMgggfHJJJjKK.",
      ".KKjTTOjVVVVVVVVVjaaaaaaHHHjMMMMMMMMffffjJJJjKK.",
      ".KKjTTjTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTjJJjKK.",
      ".KKjTTjOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOjJJjKK.",
      ".KKjTTjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjJJjKK.",
      ".KKjTTjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjJJjKK.",
      ".KKjTTOHHHHHHHHHHHHHHHHNNNVHHHHHHHHHHHHHHJJJjKK.",
      ".KKjTTOHbbbaHHHHEEEEEMHUUNVHHHggggfHHHHHHJJJjKK.",
      ".KKjTTOHccbabbbaRRRREMHIIIVOOHhhhgfEEEEMHJJJjKK.",
      ".KKjTTOHIIIaccbaIIIIIMHUUNVGOHIIIIfRRREMHJJJjKK.",
      ".KKjTTOHccbaIIIaRRRREMHUUNVIIHhhhgfIIIIMHJJJjKK.",
      ".KKjTTOHccbaccbaRRRREMHUUNVGOHhhhgfRRREMHJJJjKK.",
      ".KKjOOOHccbaccbaRRRREMHUUNVGOHhhhgfRRREMHJJJjKK.",
      ".KKjOOOHTTTaTTTaTTTTTMHTTTVTTHTTTTfTTTTMHJJJjKK.",
      ".KKjOOOjbbbabbbaEEEEEMjNNNVOOHggggfEEEEMjJJJjKK.",
      ".KKjOOOjaaaaaaaaMMMMMMjVVVVHHHfffffMMMMMjJJJjKK.",
      ".KKjHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHjKK.",
      ".KKHTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTHKK.",
      ".KKHJOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOJJHKK.",
      ".KKHHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHHKK.",
      ".KKKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKKK.",
      "..KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..",
      "...KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..."
    ] };

    const volume = { x: 23, y: 6, rows: [
      ".KKKKKK.",
      "KPPPEEMK",
      "KPPPREMK",
      "KYYYYYMK",
      "KRRRREMK",
      "KRRRREMK",
      "KRRRREMK",
      "KRRRREMK",
      "KRRRREMK",
      "KTTTTTMK",
      "KEEEEEMK",
      "KMMMMMMK",
      ".KKKKKK."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 13, y + 9, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const i = Math.round(c * x + s * y + cx - part.x);
          const j = Math.round(c * y - s * x + cy - part.y);
          if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
        }
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 64;
      const read = pulse(t, 9, 23, 29, 46);
      paint(caseWood);
      tilt(volume, 27, 17, .33 * read, 0, Math.round(1.5 * read));
      return canvas;
    };
  })();
  SPRITES['bookshelf'] = bookshelf_16bit;

  // ---------- coin：跳ねる金貨（ゲームUI / batch:121） ----------
  const coin_16bit = (() => {
    // 跳ねる金貨　12fps・36コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 75;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", W: "#fffefd", H: "#733828", O: "#ca7026",
      T: "#ea9647", G: "#ffbf2f", Y: "#fff28a", I: "#ffdf9e"
    };

    const gold = { x: -2, y: -2, rows: [
      ".....................KKKKKKKKKKK.....................",
      ".................KKKKKKKKKKKKKKKKKK..................",
      "..............KKKKKKKKOOOOOOOOOKKKKKKK...............",
      "............KKKKKKGGGGGYYYYYYYGOOOKKKKKK.............",
      "...........KKKKGGGGYYYYYYYYYYYYYYYOOOKKKK............",
      "..........KKKGGGGYYYYYYYYYYYYYYYYYYYOOOKKKK..........",
      "........KKKKGGGYYYYYYYYYGGGGGGYYYYYYYYOOKKKK.........",
      ".......KKKKGGYYYYYYYYYYYYYYGGGGGGYYYYYYYOOKKK........",
      ".......KKGGGYYYYYWWWWWYOOOOOOOGGGGGGYYYYYOOKKK.......",
      "......KKKGGYYYYWWWWWWWOOOOOOOOOOOGGGGYYYYYOOKKK......",
      ".....KKKGGYYYYWWWYOOOOOYYYOYYYOOOOOGGGGYYYYOOKKK.....",
      "....KKKGGYYYYWWWOOOOYYYYGOOOGYYGGOOOOGGGYYYYOHKK.....",
      "....KKGGYYYYWWWOOOYYYGGGOOOOOGGGGGGOOOGGGYYYYOKKK....",
      "...KKKGGYYYWWWOOOYYGGGGOOOYOOOGGGGGGOOOGGGYYYOOKKK...",
      "...KKGGYYYWWWOOYYGGGGGOOOYYYOOOGGGGGGGOOGGYYYYOHKK...",
      "..KKKGGYYWWWOOYYGGGGGOOOYYYYYOOOGGGGGGGOOGGYYYOOKKK..",
      "..KKHGYYYWWOOOYGGGGGOOOYYYYYYYOOOGGGGGGOOOGGYYYOHKK..",
      "..KKGGYYYYYOOYGGGGGOOOYYYYGYYYYOOOGGGGGGOOGGYYYOOKK..",
      ".KKKGYYYYYOOYYGGGGGOOYYYYTGGYYYYOOOGGGGGGOOGYYYYOKKK.",
      ".KKHGYYYGGOOYGGGGGOOYYYYTGGGGYYYYOOGGGGGGOOGGYYYOHKK.",
      ".KKOGYYYGOOYGGGGGOOOYYYTTGGGGGYYYOOOGGGGGGOOGYYYOOKK.",
      ".KKOGYYYGOOYGGGGOOOYYYTTTGGGGGGYYYOOOGGGGGOOGYYYOOKK.",
      "KKKOYYYGGOOGGGGOOOYYYYTTGGGGGGGYYYYOOOGGGGOOGOYYYOKKK",
      "KKHOYYYGOOGGGGOOIIIYYTTTGGGGGGGGYYYYOOOGGGGOOOYYYOHKK",
      "KKHOYYYGOOGGGOOOIIIYTTTTGGGGGGGGGYYYYOOOGGGOOOYYYOHKK",
      "KKHOYYYGOOGGOOOYIIITTTTGGGGGGGGGGGYYYYOOOGGOOOYYYOHKK",
      "KKHOYYYGOOGOOOYYYYTTTTTGGGGGGGGGGGGYYYYOOOGOOOYYYOHKK",
      "KKHOYYYGOOGGOOOYYYYTTTTTGGGGGGGGGGYYYYOOOGGOOOYYYOHKK",
      "KKHOYYYGOOGGGOOOYYYYTTTTGGGGGGGGTYYYYOOOGGGOOOYYYOHKK",
      "KKHOOYYYOOGGGGOOOYYYYTTTTGGGGGGTYYYYOOOGGGGOOYYYOOHKK",
      "KKKOOYYYGOOGGGGOOOYYYYTTTGGGGTTYYYYOOOGGGGOOOYYYOOKKK",
      ".KKHOYYYGOOGGGGOOOOYYYTTTTGTTTTYYYOOOOGGGGOOOYYYOHKK.",
      ".KKHOYYYYOOGGGGGOOOOYYYTTTTTTTYYYOOOOGGGGOOOYYYYOHKK.",
      ".KKHOOYYYGOOGGGGGOOOYYYYTTTTTYYYYOOOGGGGOOOOYYYOOHKK.",
      ".KKKHOYYYGOOGGGGGGOOOYYYYTTTYYYYOOOGGGGGOOOOYYYOHKKK.",
      "..KKHOOYYYOOOGGGGGGOOOYYYYTYYYYOOOGGGGGOOOOYYYOOHKK..",
      "..KKHHOYYYYOOOGGGGGGOOOYYYYYYYOOOGGGGGOOOOYYYYOHHKK..",
      "..KKKHOOYYYOOOGGGGGGGOOOYYYYYOOOGGGGGOOOOOYYYOOHKKK..",
      "...KKHHOYYYYOOOGGGGGGGOOOYYYOOOGGGGGOOOOOYYYYOHHKK...",
      "...KKKHHOYYYYOOOOOGGGGOOOOYOOOOGGGOOOOOOYYYYOHHKKK...",
      "....KKKHOOYYYYOOOOOOOGGOOOOOOOGGOOOOOOOYYYYOOHKKK....",
      ".....KKHHOOYYYYYOOOOOOOOOOOOOOOOOOOOOYYYYYOOHHKK.....",
      ".....KKKHHOOYYYYYOOOOOOOOOOOOOOOOOOOYYYYYOOHHKKK.....",
      "......KKKHHOOYYYYYYYOOOOOOOOOOOOOYYYYYYYOOHHKKK......",
      ".......KKKHHHOOYYYYYYYYOOOOOOOYYYYYYYYOOHHHKKK.......",
      "........KKKHHHOOOYYYYYYYYYYYYYYYYYYYOOOHHHKKK........",
      ".........KKKKHHHOOOYYYYYYYYYYYYYYYOOOHHHKKKK.........",
      "..........KKKKHHHHHOOOOYYYYYYYOOOOHHHHHKKKK..........",
      "............KKKKHHHHHHOOOOOOOOOHHHHHHKKKK............",
      ".............KKKKKKHHHHHHHHHHHHHHHKKKKKK.............",
      "...............KKKKKKKKHHHHHHHKKKKKKKK...............",
      "..................KKKKKKKKKKKKKKKKK..................",
      "......................KKKKKKKKK......................"
    ] };

    const rim = { x: 19, y: 0, rows: [
      "....KKK....",
      "...KOOOK...",
      "..KOYYYOK..",
      ".KOGGGGOOK.",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGOOOOOOHK",
      "KHGOOOOOOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGOOOOOOHK",
      "KHGOOOOOOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGOOOOOOHK",
      "KHGOOOOOOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGOOOOOOHK",
      "KHGOOOOOOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGOOOOOOHK",
      "KHGOOOOOOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHGGGGGGOHK",
      "KHOGGGGOOHK",
      ".KHOGGOOHK.",
      "..KHOOOHK..",
      "...KHHHK...",
      "....KKK...."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 13, y + 17, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function shine(x, y, radius, color = "W") {
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, color);
        dot(x, y + i, color);
      }
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 36;
      const lift = -Math.round(7 * Math.sin(t * Math.PI / 36) ** 2);
      const angle = t * Math.PI / 18;
      const width = Math.round(26 * Math.abs(Math.cos(angle)));
      paint(rim, 0, lift);
      if (width > 2) {
        gold.rows.forEach((row, j) => {
          for (let i = -width; i <= width; i++) {
            const index = Math.round((1 + i / width) * (row.length - 1) / 2);
            dot(24 + i, gold.y + j + lift, row[index]);
          }
        });
      }
      if (t >= 15 && t <= 21) shine(37, 5 + lift, 4 - Math.abs(18 - t));
      return canvas;
    };
  })();
  SPRITES['coin'] = coin_16bit;

  // ---------- chat：入力中の吹き出し（Web UI / batch:11） ----------
  const chat_16bit = (() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#211a34", D: "#233760", B: "#466191", C: "#dcf8ff",
      W: "#fffefd", L: "#b9eeff", T: "#8ed6ff", U: "#5eafea",
      N: "#4775b7"
    };

    const bubble = { x: 6, y: 8, rows: [
      "..........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK..........",
      ".......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.......",
      ".....KKKKKKLLLLLLLLLLLLLLLLLLLLLLLTTTTTTTKKKKKK.....",
      "....KKKKLCCCCCCCCCCCCCCCCCCCCCCCCCCCCTTTTTTTKKKK....",
      "...KKKLCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCTTTTTTTKKK...",
      "..KKKLCCCCCWWWWWWWWWWWWCCCCCCCCCCCCCCCCCTTTTTTTKKK..",
      "..KKLCCCCCCWWWWWWWWWWWWLLLLLLLLLLLLLLLLLLTTTTTTTKK..",
      ".KKKLCCCWWWWWWWWWWWWWWWLLLLLLLLLLLLLLLLLLTTTTTTTKKK.",
      ".KKLCCCCWWWWWWWCCCCLLLLLLLLLLLLLLLLLLLLLLLTTTTTUUKK.",
      ".KKLCCCCWWWWWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLTTTTTUUKK.",
      "KKKLCCCCCCLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLTTTTTUUKKK",
      "KKLCCCWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLTTTTTUUKK",
      "KKLCCCWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLUUUNNKK",
      "KKLCCCWWWLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLLUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTLLTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTCCCLLTTUUUNNKK",
      "KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTCCCLLTTUUUNNKK",
      "KKKLCCCTTTTTTTTTTTTTTTTTTTTLLLLLLLLLLLCCCTTTUUUNNKKK",
      ".KKLCCCTTTTTTTTTTTTTTTTTTTTLLLLLLLLLLLLTTTTTUUUNNKK.",
      ".KKLCCCTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTTUUUNNKK.",
      ".KKKUUUUULLLLLTTTTTTTTUUUUUUUUUUUUUUUUUUUUUUUUNNKKK.",
      "..KKUUUUUULLLLTTTTTTTUUUUUUUUUUUUUUUUUUUUUUUUUNNKK..",
      "..KKKUUUUNULLLLTTTTTTUUUUUUUUUUUUUUUUUUUUUUUUNNKKK..",
      "...KKKNNNNNTLLLTTTTTUUUUNNNNNNNNNNNNNNNNNNNNNNKKK...",
      "....KKKKNNNTLLLTTTTUUUUNNNNNNNNNNNNNNNNNNNNNKKKK....",
      ".....KKKKNNULLTTTTTUUUNNNNNNNNNNNNNNNNNNNKKKKKK.....",
      ".......KKNNLLLTTTTUUUUNNKKKKKKKKKKKKKKKKKKKKK.......",
      ".......KKNNLLTTTTUUUUNNKKKKKKKKKKKKKKKKKKK..........",
      ".......KKNUTTTTUUUUUNNKKK...........................",
      "......KKKNUTTUUUUUNNNKKK............................",
      "......KKNUTUUUUUNNNNKKK.............................",
      ".....KKKNUUUUUNNNNKKKK..............................",
      ".....KKNUUNNNNNNKKKKK...............................",
      "....KKKNNNNNNKKKKKK.................................",
      "....KKNNNKKKKKKKK...................................",
      "....KKKKKKKKKK......................................",
      ".....KKKKK.........................................."
    ] };

    const dotMark = { x: 5, y: 8, rows: [
      "..NNNN..",
      ".NDDDDN.",
      "NDBBDDDN",
      "NDBBDDDN",
      "NDDDDDDN",
      "NDDDDDDN",
      ".NKKKKN.",
      "..NNNN.."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x, y, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      paint(bubble);
      const bounce = [0, 1, 3, 5, 5, 3, 1, 0, -1, 0];
      for (let i = 0; i < 3; i++) {
        const t = (frame + 30 - i * 5) % 30;
        const lift = bounce[t] || 0;
        paint(dotMark, 10 + i * 13, 16 - lift);
      }
      return canvas;
    };
  })();
  SPRITES['chat'] = chat_16bit;

  // ---------- manuscript_sheet：原稿用紙（文房具 / batch:3131） ----------
  const manuscript_sheet_16bit = (() => {
    // 原稿用紙
    const S = 68;
    const PAL = {
      K: "#251728", W: "#ffffff", a: "#4a2a14", b: "#6e3f1c", c: "#92582a", d: "#b87a3c", e: "#d9a05a",
      f: "#f0c585", g: "#4b5470", h: "#7a86a3", i: "#a9b4cb", j: "#d2dae8", k: "#f4f7fc", l: "#c9c1b0",
      m: "#e6e0d0", n: "#f7f3e8", o: "#fffdf6", p: "#7a1626", q: "#b3223a", r: "#de3a45", s: "#ff6a62",
      t: "#1d3f8a", u: "#2f6bd0", v: "#5a9cf0", x: "#9ccaff", y: "#1f6b45", z: "#2f9a5c", A: "#58c77a",
      B: "#a5ec9a", C: "#b8801a", D: "#f0b429", E: "#ffd95a", F: "#fff1a0", G: "#c25a14", H: "#ee8a2a",
      I: "#ffb35a", J: "#c4437a", L: "#ee6fa0", M: "#ffa6c6", N: "#5a3a9a", O: "#8a62d0", P: "#b898f0",
      Q: "#0c0a12", R: "#1d1a26", S: "#34303f", T: "#55506a", U: "#1d6e6a", V: "#2f9e96", X: "#6fd2c6"
    };
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = S;
    const ctx = canvas.getContext("2d");
    const img = ctx.createImageData(S, S);
    const g = new Array(S * S).fill("");
    const post = [];
    const ALL = Object.keys(PAL).join("");
    const rgb = {};
    for (const k in PAL) {
      const n = parseInt(PAL[k].slice(1), 16);
      rgb[k] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    let CA = 1, SA = 0, OX = 0, OY = 0, TX = 0, TY = 0, SH = null;

    // 回転・平行移動の変換を設定
    function xf(a, ox, oy, tx, ty) {
      CA = Math.cos(a); SA = Math.sin(a); OX = ox; OY = oy; TX = tx || 0; TY = ty || 0;
    }
    function shape(x0, y0, x1, y1, fn, over) {
      let a = 999, b = 999, e = -999, f = -999;
      for (let k = 0; k < 4; k++) {
        const cx = (k & 1 ? x1 : x0) - OX, cy = (k & 2 ? y1 : y0) - OY;
        const X = OX + TX + cx * CA - cy * SA, Y = OY + TY + cx * SA + cy * CA;
        if (X < a) a = X; if (X > e) e = X; if (Y < b) b = Y; if (Y > f) f = Y;
      }
      const xa = Math.max(0, Math.floor(a) - 1), xb = Math.min(S - 1, Math.ceil(e) + 1);
      const ya = Math.max(0, Math.floor(b) - 1), yb = Math.min(S - 1, Math.ceil(f) + 1);
      for (let y = ya; y <= yb; y++) {
        for (let x = xa; x <= xb; x++) {
          const dx = x - OX - TX, dy = y - OY - TY;
          const lx = OX + dx * CA + dy * SA, ly = OY - dx * SA + dy * CA;
          if (lx < x0 - 0.5 || lx > x1 + 0.5 || ly < y0 - 0.5 || ly > y1 + 0.5) continue;
          const i = y * S + x;
          if (over && (!g[i] || over.indexOf(g[i]) < 0)) continue;
          const c = fn(lx, ly, x, y);
          if (c) g[i] = c === "!" ? "" : c;
        }
      }
    }
    function dot(x, y, c) {
      const dx = x - OX, dy = y - OY;
      const X = Math.round(OX + TX + dx * CA - dy * SA), Y = Math.round(OY + TY + dx * SA + dy * CA);
      if (X >= 0 && Y >= 0 && X < S && Y < S) g[Y * S + X] = c;
    }
    // 変換後の座標を返す
    function tp(x, y) {
      const dx = x - OX, dy = y - OY;
      return [Math.round(OX + TX + dx * CA - dy * SA), Math.round(OY + TY + dx * SA + dy * CA)];
    }
    // 矩形（x, y, 幅, 高さ）
    function rect(x, y, w, h, c, over) {
      shape(x, y, x + w - 1, y + h - 1, typeof c === "function" ? c : () => c, over);
    }
    // 角丸矩形（両端の座標を含む）
    function rr(x0, y0, x1, y1, r, c, over) {
      shape(x0, y0, x1, y1, (lx, ly, x, y) => {
        const cx = lx < x0 + r ? x0 + r : lx > x1 - r ? x1 - r : lx;
        const cy = ly < y0 + r ? y0 + r : ly > y1 - r ? y1 - r : ly;
        const dx = lx - cx, dy = ly - cy;
        if (dx * dx + dy * dy > r * r + 0.3) return null;
        return typeof c === "function" ? c(lx, ly, x, y) : c;
      }, over);
    }
    // 縦・横・斜めのグラデーション関数
    function gy(y0, y1, ramp) {
      return (lx, ly) => { let k = Math.floor((ly - y0) / (y1 - y0 + 1) * ramp.length); return ramp[k < 0 ? 0 : k >= ramp.length ? ramp.length - 1 : k]; };
    }
    function gx(x0, x1, ramp) {
      return (lx, ly) => { let k = Math.floor((lx - x0) / (x1 - x0 + 1) * ramp.length); return ramp[k < 0 ? 0 : k >= ramp.length ? ramp.length - 1 : k]; };
    }
    // 球状の陰影つき楕円（ramp は暗→明）
    function ell(cx, cy, rx, ry, ramp, over) {
      const n = ramp.length;
      shape(cx - rx, cy - ry, cx + rx, cy + ry, (lx, ly, x, y) => {
        const nx = (lx - cx) / rx, ny = (ly - cy) / ry, d = nx * nx + ny * ny;
        if (d >= 1) return null;
        if (n === 1) return ramp;
        const v = -0.45 * nx - 0.55 * ny + 0.7 * Math.sqrt(1 - d);
        let k = Math.floor(v * n);
        return ramp[k < 0 ? 0 : k >= n ? n - 1 : k];
      }, over);
    }
    function seg(x0, y0, x1, y1, r0, r1, c, over) {
      const R = Math.max(r0, r1) + 1, ddx = x1 - x0, ddy = y1 - y0, L2 = ddx * ddx + ddy * ddy || 1;
      shape(Math.min(x0, x1) - R, Math.min(y0, y1) - R, Math.max(x0, x1) + R, Math.max(y0, y1) + R, (lx, ly, x, y) => {
        let t = ((lx - x0) * ddx + (ly - y0) * ddy) / L2;
        t = t < 0 ? 0 : t > 1 ? 1 : t;
        const px = x0 + t * ddx - lx, py = y0 + t * ddy - ly, r = r0 + (r1 - r0) * t;
        if (px * px + py * py > r * r) return null;
        return typeof c === "function" ? c(lx, ly, x, y, t) : c;
      }, over);
    }
    function poly(p, c, over) {
      let a = 999, b = 999, e = -999, f = -999;
      for (const q of p) {
        if (q[0] < a) a = q[0]; if (q[0] > e) e = q[0]; if (q[1] < b) b = q[1]; if (q[1] > f) f = q[1];
      }
      shape(a, b, e, f, (lx, ly, x, y) => {
        let inside = false;
        for (let i = 0, j = p.length - 1; i < p.length; j = i++) {
          const xi = p[i][0], yi = p[i][1], xj = p[j][0], yj = p[j][1];
          if ((yi > ly) !== (yj > ly) && lx < (xj - xi) * (ly - yi) / (yj - yi) + xi) inside = !inside;
        }
        return inside ? (typeof c === "function" ? c(lx, ly, x, y) : c) : null;
      }, over);
    }
    // 1ピクセル幅の直線
    function ln(x0, y0, x1, y1, c) {
      const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1;
      for (let i = 0; i <= n; i++) dot(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), c);
    }
    // 斜めの光の帯：既存の色（over）の上にだけ描く。t は帯の位置、w は幅
    function band(x0, y0, x1, y1, t, w, c, over) {
      shape(x0, y0, x1, y1, (lx, ly) => {
        const u = (lx - x0) + (ly - y0);
        return u >= t && u < t + w ? c : null;
      }, over || ALL);
    }
    // 輪郭の外側に載せるきらめき用ピクセル
    function glint(x, y, c) { post.push([x, y, c]); }
    function sparkle(x, y, r, c, c2) {
      glint(x, y, c2 || c);
      for (let k = 1; k <= r; k++) {
        const cc = k === r ? c : c2 || c;
        glint(x - k, y, cc); glint(x + k, y, cc); glint(x, y - k, cc); glint(x, y + k, cc);
      }
    }
    const tri = (ph) => Math.sin(ph);
    const clamp01 = (v) => v < 0 ? 0 : v > 1 ? 1 : v;
    const ease = (v) => { v = clamp01(v); return v * v * (3 - 2 * v); };

    const N = 48;
    function scene(f) {
      const ph = f * Math.PI * 2 / N;
      const c = 6 + Math.round(2.5 * (1 + Math.sin(ph)) / 2 * 2);
      const wave = (x) => Math.round(1.0 * Math.sin(x * 0.15 - ph));
      const tex = (lx, ly) => {
        // 緑の罫線（マス目）
        const gx0 = lx - 12, gy0 = ly - 22;
        if (lx >= 12 && lx <= 56 && ly >= 22 && ly <= 50) {
          if (lx === 12 || lx === 56 || ly === 22 || ly === 50) return "z";
          if (gx0 % 4 === 0 || gy0 % 4 === 2) return gx0 === 24 || gx0 === 40 ? "A" : "B";
        }
        return ly > 50 ? "m" : "n";
      };
      for (let x = 8; x <= 60; x++) {
        const dy = wave(x);
        const bot = x > 60 - c ? 52 - (x - (60 - c)) - 0 : 52;
        const h = Math.min(bot, 52 + dy) - (16 + dy) + 1;
        rect(x, 16 + dy, 1, h, (lx, ly) => {
          if (x === 8) return "o";
          if (x === 60) return "l";
          if (ly > 15.5 + dy && ly < 16.5 + dy) return "o";
          if (ly > bot - 0.5 + (bot === 52 ? dy : 0)) return "l";
          return tex(lx, ly - dy);
        });
      }
      // めくれた角（裏面）
      const dyR = wave(60);
      poly([[60 - c, 52 + wave(60 - c)], [60, 52 - c + dyR], [60 - c, 52 - c + wave(60 - c)]], (lx, ly) => (lx - (60 - c)) + (52 - ly) > c * 0.6 ? "o" : "n");
      ln(60 - c, 52 - c + wave(60 - c), 60, 52 - c + dyR, "l");
      ln(60 - c, 52 + wave(60 - c), 60, 52 - c + dyR, "m");
      // 影
      rect(60 - c + 1, 53 - c + 1 + wave(60 - c), 2, 1, "l");
    }

    function flush() {
      const d = img.data;
      for (let y = 0; y < S; y++) {
        for (let x = 0; x < S; x++) {
          const i = y * S + x, o = i * 4;
          let c = g[i];
          if (!c && ((x > 0 && g[i - 1]) || (x < S - 1 && g[i + 1]) || (y > 0 && g[i - S]) || (y < S - 1 && g[i + S]))) c = "K";
          if (c) {
            const p = rgb[c];
            d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
          } else {
            d[o] = d[o + 1] = d[o + 2] = d[o + 3] = 0;
          }
        }
      }
      for (const q of post) {
        if (q[0] < 1 || q[1] < 1 || q[0] > S - 2 || q[1] > S - 2) continue;
        const o = (q[1] * S + q[0]) * 4, p = rgb[q[2]];
        d[o] = p[0]; d[o + 1] = p[1]; d[o + 2] = p[2]; d[o + 3] = 255;
      }
      ctx.putImageData(img, 0, 0);
    }

    return function(frame = 0) {
      g.fill("");
      post.length = 0;
      xf(0, 0, 0, 0, 0);
      scene(((frame % N) + N) % N);
      flush();
      return canvas;
    };
  })();
  SPRITES['manuscript_sheet'] = manuscript_sheet_16bit;

  // ---------- abacus：珠をはじくそろばん（道具 / batch:501） ----------
  const abacus_16bit = (() => {
    // 珠をはじくそろばん　12fps・72コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 69;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", j: "#482333", H: "#733828", J: "#aa5128",
      O: "#ca7026", T: "#ea9647", G: "#ffbf2f", Y: "#fff28a",
      I: "#ffdf9e", F: "#fff2ce"
    };

    const frameWood = { x: -1, y: 1, rows: [
      ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
      "...KKHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHKK...",
      "..KGGGTTTTTTTTTTTTTTTTTOOOOOOOOOOOOOOOOOOOOOOOOOOGGGK..",
      "..KYYYJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJYYYK..",
      ".KHYYYHJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJHYYYHK.",
      "KjJYYYJJJHHHJJJJJJHHHJJJJJJHHHJJJJJJHHHJJJJJJHHHJYYYHjK",
      "KjJTHJKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKJHJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKJJJHjK",
      "KjJTTjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjJJHjK",
      "KjJTTjOTTTTTTTTTTTTTTTTTTTTTFTTTTTTTTTTTTTTTTTTTOjJJHjK",
      "KjJTTjOOOOOOOOOOOOOOOOOOOOOFFFOOOOOOOOOOOOOOOOOOOjJJHjK",
      "KjJTTjjjjjjjjjjjjjjjjjjjjjjjFjjjjjjjjjjjjjjjjjjjjjJJHjK",
      "KjJTTjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjJJHjK",
      "KjJTTJKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJTTJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJJJJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJJJJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJJJJK.KHIHK....KHIHK....KHIHK....KHIHK....KHIHKJJJHjK",
      "KjJGGGKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKKKKKKHIHKGGGHjK",
      "KjHYYYJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJJYYYHjK",
      ".KHYYYHIIIIIIIIIIIIOOOOOOOOOOOOOOOOOOOOOOOOOOOOJHYYYHK.",
      "..KYYYJOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOOJJYYYK..",
      "...KHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHK...",
      "....KjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjjK....",
      ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK....."
    ] };

    const bead = { x: 0, y: -2, rows: [
      "..OGGGG..",
      ".OYYYGGO.",
      "OGGGGGOOH",
      ".OOOOOOH.",
      "..HHHHH.."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 8, y + 11, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 72;
      const k = (t + 16) % 72;
      paint(frameWood);
      for (let i = 0; i < 5; i++) {
        const x = 5 + 9 * i;
        const lift = Math.max(0, Math.min(1, (k - 5 * i) / 3, (66 - k - 2 * i) / 4));
        const upper = i === 2 ? Math.max(0, Math.min(1, (k - 28) / 4, (55 - k) / 4)) : 0;
        paint(bead, x, 9 + Math.round(3 * upper));
        for (let j = 0; j < 3; j++) {
          const raised = j <= (i % 3) ? Math.round(5 * lift) : 0;
          paint(bead, x, 27 + 5 * j - raised);
        }
      }
      return canvas;
    };
  })();
  SPRITES['abacus'] = abacus_16bit;

  // ---------- calculator：電卓（Web UI / batch:171） ----------
  const calculator_16bit = (() => {
    // 電卓　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 71;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#59587b", S: "#8893b6",
      A: "#acbfe0", C: "#daeaff", W: "#fffefd", H: "#733828",
      J: "#aa5128", T: "#ea9647", G: "#ffbf2f", Y: "#fff28a",
      V: "#154336", N: "#237942", U: "#4db349", L: "#adec55",
      a: "#202e63", b: "#2a56ae", c: "#258ee8", d: "#64ceff",
      n: "#bcf4ff"
    };

    const pad = { x: -1, y: -1, rows: [
      "......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......",
      ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
      "....KKKBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBKKK....",
      "...KKKCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCBKKK...",
      "..KKKBCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCBBKKK..",
      ".KKKBSCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCCSBBKKK.",
      "KKKBCCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASBBKKK",
      "KKDSCCAABBBBBBBBBBBBBBBBBBBBBBBBBBBBBBAAASBDKK",
      "KKDACCABSVVVVVVVVVVVVVVVVVVVVVVVVVVVVBBAAABDKK",
      "KKDACCDSVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVBDAABDKK",
      "KKDACCDVVNNNNNNNNNNNNNNNNNNNNNNNNNNNNVVDAABDKK",
      "KKDACCDVNUULLLLLLUULLLUUUUUUUUUUUUUUUNVDAABDKK",
      "KKDACCDVNUULLLLLUULLLUUUUUUUUUUUUUUUUNVDAABDKK",
      "KKDACCDVNULLLLLUULLLUUUUUUUUUUUUUUUUUNVDAABDKK",
      "KKDACCDVNULLLLLUULLLUUUUUUUUUUUUUUUUUNVDAABDKK",
      "KKDACCDVNLLLLLUULLLUUUUUUUUUUUUUUUUUUNVDAABDKK",
      "KKDACCDVNLLLLUULLLUUUUUUUUUUUUUUUUUUUNVDAABDKK",
      "KKDACCDSVNNNNNNNNNNNNNNNNNNNNNNNNNNNNVBDAABDKK",
      "KKDACCDBSVVVVVVVVVVVVVVVVVVVVVVVVVVVVBBDAABDKK",
      "KKDACCADBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBDAAABDKK",
      "KKDACCAADDDDDDDDDDDDDDDDDDDDDDDDDDDDDDAAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDACCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAAABDKK",
      "KKDSCCASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSAASBDKK",
      "KKDSSAASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSASSBDKK",
      "KKDBSSASSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSBBDKK",
      "KKKDBSSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAASSBBDKKK",
      ".KKKDBSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSBBDKKK.",
      "..KKKDBSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSSBBDKKK..",
      "...KKKDBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBDKKK...",
      "....KKKDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDKKK....",
      ".....KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.....",
      "......KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK......"
    ] };

    const key = { x: 5, y: 21, rows: [
      ".KBBBBK.",
      "KWWWWWWK",
      "KCWWWCBK",
      "KCCCCCBK",
      "KBCCCBBK",
      "KKBBBBKK",
      ".KKKKKK."
    ] };

    const blue = { x: 5, y: 21, rows: [
      ".abbbba.",
      "adWWWnna",
      "acccccba",
      "acccccba",
      "abcccbba",
      "aabbbbaa",
      ".aaaaaa."
    ] };

    const enter = { x: 32, y: 35, rows: [
      "..JJJJ..",
      ".GYYYYJ.",
      "HGYYYYJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HGGGGGJH",
      "HJTTTJJH",
      ".HJJJJH.",
      "..HHHH.."
    ] };

    const readout = { x: 7, y: 9, rows: [
      ".LLLLLYYYYYYYYLLYYYYLLLLLLLLL.",
      "LLLLLYYYYYYYYLLYYYYLLLLLLLLLLL",
      "LLLLLYYYYYYYLLYYYYLLLLLLLLLLLL",
      "LLLLYYYYYYYLLYYYYLLLLLLLLLLLLL",
      "LLLYYYYYYYYLLYYYYLLLLLLLLLLLLL",
      "LLYYYYYYYYLLYYYYLLLLLLLLLLLLLL",
      "LLYYYYYYYLLYYYYLLLLLLLLLLLLLLL",
      ".YYYYYYYLLYYYYLLLLLLLLLLLLLLL."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 14, y + 8, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      paint(pad);
      const step = Math.floor(t / 8);
      const selected = [1, 9, 7, 6, 11, -1][step];
      for (let row = 0; row < 4; row++) {
        for (let col = 0; col < 4; col++) {
          if (row === 3 && col === 3) continue;
          const down = selected === row * 4 + col && t % 8 < 4;
          if (col === 3 && row === 2) paint(enter, 0, down ? 1 : 0);
          else paint(col === 3 || row === 0 ? blue : key, 9 * col, 7 * row + (down ? 1 : 0));
        }
      }
      if (step === 4 || (step < 4 && t % 8 === 3)) paint(readout);
      return canvas;
    };
  })();
  SPRITES['calculator'] = calculator_16bit;

  // ---------- star：星（Web UI / batch:991） ----------
  const star_16bit = (() => {
    // 星　12fps・52コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 75;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#2b1626", W: "#fffeff", H: "#78311a", O: "#db7510",
      G: "#ffbd19", Y: "#ffeb67", I: "#fff0a1", F: "#fff8cd"
    };

    const star0 = { x: -3, y: -2, rows: [
      ".............................KKK...........................",
      "...........................KKKKKKK.........................",
      "..........................KKKKHKKKK........................",
      ".........................KKKHHOHHKKK.......................",
      "........................KKKHGGGGOHKK.......................",
      "........................KKHOYYYYOHKKK......................",
      ".......................KKKHGYYYYGOHKK......................",
      ".......................KKHOYYFFYYOHKKK.....................",
      "......................KKKHGYFFFYYGOHKK.....................",
      "......................KKHOYYFFYGYGOHKKK....................",
      ".....................KKKHGYFFFYGYYOHHKK....................",
      "....................KKKHOYYFFYGGGYGOHKK....................",
      "....................KKHHGYFFFYGGGYGOHKKK...................",
      "...................KKKHOGYFFYYGGGYYGOHKK...................",
      "...................KKHHGYFFFYGGGGGYGOHKKK..................",
      "..................KKKHOGFWWIYGGGGGYGOHHKK..................",
      "...........KKKKKKKKKHHGYFWWIYGGGGGYYGOHKKKK................",
      "...KKKKKKKKKKKKKKKKKHOGFFWWYGGGGGGGYGOHHKKKKKKKK...........",
      "..KKKKKKKKKKHHHHHHHHHGYFFWWYGGGGGGGYGGOHHHKKKKKKKKKKK......",
      ".KKKHHHHHHHHHOGGGGGGYYFFFIYYGGGGGGGYYGGGOHHHHHHKKKKKKKKK...",
      ".KKHHOGGGGGGGGYIIIIIIIFFIIYGGGGGGGGGYYYGGGGGGOHHHHHHKKKKK..",
      "KKKHOGGIIIIIIFFFFFFIIIIIIYYGGGGGGGGGGGYYYYYYYGGGGGGHHHHKKK.",
      "KKHOGYYYFFFFFFFFFFFIIIIIIYYGGGGGGGGGGGGGGGGYYYYYYYYGGGHHKK.",
      "KKHHOGYYFFFFFFIIIIIIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGYYYYYGHKKK",
      "KKKHOOGYYYYIIIIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      ".KKHHOOGYYYYIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      ".KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGGOOHKKK",
      "..KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKK.",
      "...KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHKKK.",
      "....KKKHHOOOGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHKKK..",
      ".....KKKHHOOOGYYYYYGGGGGGGGGGGGGGGGGGGGGGGYYYGGGYOOOHKKK...",
      "......KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGYYYYGGYYOOHHKKK....",
      ".......KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGGYYYYYGGYOOOHHKKK.....",
      "........KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGYYYGGGYOOOHHKKK......",
      ".........KKKHHHOOGYYYYGGGGGGGGGGGGGGGGYYGGGYOOOHHKKK.......",
      "..........KKKHHHOGYYYGGGGGGGGGGGGGGGGGYYGGGOOOHHKKK........",
      "...........KKKHHOYYYYGGGGGGGGGGGGGGGGGGYGGOOHHHKKK.........",
      "...........KKKHOGYYYGGGGGGGGGGGGGGGGGGGYGGOHHHKKK..........",
      "...........KKHHOGYYYGGGGGGGGGGGGGGGGGGGYYGOHHKKK...........",
      "...........KKHHOGYYGGGGGGGGGGGGGGGGGGGGYYGOHHKK............",
      "..........KKKHOOGYYGGGGGGGGYYGGGGGGGGGGYYGGOHKK............",
      "..........KKHHOGYYGGGGGGGYYYYYYGGGGGGGGYYGGOHKKK...........",
      "..........KKHHOGYYGGGGGYYYYGGYYYYGGGGGGGYGGOHHKK...........",
      "..........KKHHOGYGGGGYYYYGGGGGGYYYYGGGGGYGGOHHKK...........",
      ".........KKKHOOGYGGYYYYGGYYGGGGGGYYYYGGGYGGOHHKK...........",
      ".........KKHHOGYYYYYYGGYYGGOOGGGGGGYYYYGYYGOOHKK...........",
      ".........KKHHOGYYYYGGYYGGOOOOOOGGGGGGYYYYYGOOHKK...........",
      "........KKKHOOGYYGYYYGOOOOOHHOOOOGGGGGGYYYGOOHKK...........",
      "........KKHHOOGGYYGGOOOOOHHHHHHOOOOGGGGGGYGGOHKK...........",
      "........KKHHOGYYGOOOOOOHHHHKKHHHOOOOGGGGGGGGOHKKK..........",
      "........KKHOOGGOOOOOOHHHHKKKKKKHHHOOOOGGGGGGOOHKK..........",
      "........KKKOOOOOOOOHHHHKKKKKKKKKKHHOOOOOGGGGOOHKK..........",
      ".........KKHOOOOOHHHKKKKKK....KKKKHHHOOOOOGOOOHKK..........",
      ".........KKHHOOHHHKKKKKK........KKKKHHOOOOOOOHHKK..........",
      ".........KKKKHHHKKKKK............KKKKHHHOOOOOHKKK..........",
      "..........KKKKKKKKK................KKKKHHHOOHHKK...........",
      "............KKKKK...................KKKKKHHHHKKK...........",
      "......................................KKKKKKKKK............",
      "........................................KKKKKK............."
    ] };

    const star1 = { x: -3, y: -2, rows: [
      ".............................KKK...........................",
      "...........................KKKKKKK.........................",
      "..........................KKKKHKKKK........................",
      ".........................KKKHHOHHKKK.......................",
      "........................KKKHGGGGOHKK.......................",
      "........................KKHOYYYYOHKKK......................",
      ".......................KKKHGYYYYGOHKK......................",
      ".......................KKHOYFFYYYOHKKK.....................",
      "......................KKKHGYFFYYYGOHKK.....................",
      "......................KKHOYFFFGYYGOHKKK....................",
      ".....................KKKHGYFFYGYYYOHHKK....................",
      "....................KKKHOYFFFGGGYYGOHKK....................",
      "....................KKHHGYFFYGGGYYGOHKKK...................",
      "...................KKKHOGFFFYGGGGYYGOHKK...................",
      "...................KKHHGYFFYYGGGGYYGOHKKK..................",
      "..................KKKHOGWWFYGGGGGGYGOHHKK..................",
      "...........KKKKKKKKKHHGYWWIYGGGGGGYYGOHKKKK................",
      "...KKKKKKKKKKKKKKKKKHOGFWWYYGGGGGGYYGOHHKKKKKKKK...........",
      "..KKKKKKKKKKHHHHHHHHHGYFWWYYGGGGGGGYGGOHHHKKKKKKKKKKK......",
      ".KKKHHHHHHHHHOGGGGGGYYFFFIYGGGGGGGGYYGGGOHHHHHHKKKKKKKKK...",
      ".KKHHOGGGGGGGGYIIIIIIIFFIYYGGGGGGGGGYYYGGGGGGOHHHHHHKKKKK..",
      "KKKHOGGIIIIIIIIIIIIIIIIIIYYGGGGGGGGGGGYYYYYYYGGGGGGHHHHKKK.",
      "KKHOGYYYIIIIIFFFFFFIIIIIIYYGGGGGGGGGGGGGGGGYYYYYYYYGGGHHKK.",
      "KKHHOGYYFFFFFFFFFFFIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGYYYYYGHKKK",
      "KKKHOOGYFFFFFFIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      ".KKHHOOGYYYIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      ".KKKHHOOGYYYIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGGOOHKKK",
      "..KKKHHOOGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKK.",
      "...KKKHHOOGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHKKK.",
      "....KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYYOOOHKKK..",
      ".....KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHHKKK...",
      "......KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGYYYYGGYOOOHHKKK....",
      ".......KKHHHOOGGYYYYYGGGGGGGGGGGGGGGGGYYYYYGYYOOOHHKKK.....",
      ".......KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGYYYGGYOOOHHKKKK......",
      "........KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGYYGGGOOOHHKKKK.......",
      ".........KKKHHHOOGYYYGGGGGGGGGGGGGGGGGGYGGOOOHHKKK.........",
      "..........KKKHHHOGYYYGGGGGGGGGGGGGGGGGGYGGOHHHKKK..........",
      "...........KKKHHOGYYYGGGGGGGGGGGGGGGGGGYYGOHHKKK...........",
      "...........KKKHOGYYYGGGGGGGGGGGGGGGGGGGYYGOHHKK............",
      "...........KKHHOGYYYGGGGGGGGGGGGGGGGGGGGYGGOHKK............",
      "...........KKHHOGYYYGGGGGGGGGYGGGGGGGGGGYGGOHKKK...........",
      "..........KKKHOOGYYGGGGGGGGYYYYYGGGGGGGGYYGOHHKK...........",
      "..........KKHHOGGYYGGGGGGYYYYGGYYYGGGGGGYYGOHHKK...........",
      "..........KKHHOGGYYGGGGYYYYGGGGGGYYYGGGGGYGOHHKK...........",
      "..........KKHHOGGYGGGYYYYGYYGGGGGGGYYYGGGYGOOHKK...........",
      ".........KKKHOOGYYGYYYYGYYGGOOGGGGGGGYYYGYYOOHKK...........",
      ".........KKHHOGGYYYYYGYYGGOOOOOOGGGGGGGYYYYOOHKK...........",
      ".........KKHHOGGYYYGYYGGOOOOOHOOOOGGGGGGGYYGOHKK...........",
      "........KKKHOOGGYGYYGGOOOOOHHHHHOOOOGGGGGGGGOHKKK..........",
      "........KKHHOOGGYYGOOOOOOHHHKKHHHOOOOOGGGGGGOOHKK..........",
      "........KKHHOGYYGOOOOOOHHHKKKKKKHHHOOOOOGGGGOOHKK..........",
      "........KKHOOGGOOOOOOHHHKKKKKKKKKKHHHOOOOOGOOOHKK..........",
      "........KKKOOOOOOOOHHHKKKKK....KKKKHHHOOOOOOOHHKK..........",
      ".........KKHOOOOOHHHKKKKK........KKKKHHHOOOOOHKKK..........",
      ".........KKHHOOHHHKKKKK...........KKKKKHHHOOHHKK...........",
      ".........KKKKHHHKKKKK...............KKKKKHHHHKKK...........",
      "..........KKKKKKKKK...................KKKKKKKKK............",
      "............KKKKK.......................KKKKKK............."
    ] };

    const star2 = { x: -3, y: -2, rows: [
      "............................KKK............................",
      "..........................KKKKKKK..........................",
      ".........................KKKKHKKKK.........................",
      "........................KKKHHOHHKKK........................",
      "........................KKHGGGGOHKKK.......................",
      ".......................KKKHYYYYOHHKK.......................",
      ".......................KKHGYYYYGOHKKK......................",
      "......................KKKHYYFFYYOHHKK......................",
      "......................KKHGYYFFYYGOHKKK.....................",
      ".....................KKKHGYFFFGYYOHHKK.....................",
      ".....................KKHOYYFFYGYYGOHKKK....................",
      "....................KKKHGYFFFGGGYGOHHKK....................",
      "....................KKHOGYFFYGGGYYGOHKKK...................",
      "...................KKKHGYFFFYGGGGYGOHHKK...................",
      "...................KKHOGYFFYYGGGGYYGOHKKK..................",
      "..................KKKHOYWWFYGGGGGGYGOHHKK..................",
      "...............KKKKKHOGYWWIYGGGGGGYGGOHKKKKK...............",
      ".......KKKKKKKKKKKKKHOGFWWYYGGGGGGYYGOHHKKKKKKKKKKKK.......",
      "...KKKKKKKKKKKKKHHHHOGYFWWYYGGGGGGGYGGOHHHHKKKKKKKKKKKKK...",
      "..KKKKKKHHHHHHHHHOGGYYFFFIYGGGGGGGGYYGGGGOHHHHHHHHHKKKKKK..",
      ".KKKHHHHHOGGGGGGYYIIIIFFIYYGGGGGGGGGYYYYYGGGGGGGGOHHHHHKKK.",
      ".KKHHOGGGGGIIIIIIIIIIIIIIYYGGGGGGGGGGGGYYYYYYYYYYGGGGGHHKK.",
      "KKKHOGGIIIIIIFFFFFFIIIIIIYYGGGGGGGGGGGGGGGGGGGGYYYYYYYGHKKK",
      "KKHOGYYYFFFFFFFFFFFIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      "KKHHOGYYFFFFFFIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      "KKKHOOGYYYYIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGGOOHKKK",
      ".KKHHOOGYYYYIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYGGYOOOHKK.",
      ".KKKHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKKK.",
      "..KKKHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKKK..",
      "...KKKHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHKKK...",
      "....KKKHHOOOGYYYYYGGGGGGGGGGGGGGGGGGGGGGGYYYYGYYOOHHKKK....",
      ".....KKKHHOOOGYYYYYGGGGGGGGGGGGGGGGGGGGGYYYYGYOOOHHKKK.....",
      "......KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGGYYYYGGYOOOHHKKK......",
      ".......KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGYYYGGYOOOHHKKK.......",
      "........KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGYYGGGOOOHHKKK........",
      ".........KKKHHHOOGYYYGGGGGGGGGGGGGGGGGGYGGOOHHHKKK.........",
      "..........KKKHHHOGYYYGGGGGGGGGGGGGGGGGGYGGOHHHKKK..........",
      "...........KKKHHOGYYYGGGGGGGGGGGGGGGGGGYYGOHHKKK...........",
      "............KKHHGYYYGGGGGGGGGGGGGGGGGGGYYGGOHKK............",
      "...........KKKHOGYYYGGGGGGGGGGGGGGGGGGGGYGGOHKKK...........",
      "...........KKHHOGYYYGGGGGGGGGYGGGGGGGGGGYGGOHHKK...........",
      "...........KKHHOGYYGGGGGGGGYYYYYGGGGGGGGYYGOHHKK...........",
      "...........KKHHOGYYGGGGGGYYYYGGYYYGGGGGGYYGOOHKK...........",
      "..........KKKHOOGYYGGGGYYYYGGGGGGYYYGGGGGYGGOHKK...........",
      "..........KKHHOGGYGGGYYYYGGYGGGGGGGYYYGGGYGGOHKKK..........",
      "..........KKHHOGYYGYYYYGGYYGOOGGGGGGGYYYGYYGOHHKK..........",
      "..........KKHHOGYYYYYGGYYGOOOOOOGGGGGGGYYYYGOOHKK..........",
      ".........KKKHOOGYYYGGYYGOOOOOHOOOOGGGGGGGYYGOOHKK..........",
      ".........KKHHOOGYGGYYGOOOOOHHHHHOOOOGGGGGGGGGOHKK..........",
      ".........KKHHOGGGYYGOOOOOHHHHKHHHHOOOOGGGGGGGOHKKK.........",
      ".........KKHHOGYYGOOOOOHHHHKKKKKHHHOOOOOGGGGGOOHKK.........",
      ".........KKHOOGGOOOOOHHHHKKKKKKKKKHHHOOOOOGGOOOHKK.........",
      ".........KKKOOOOOOOHHHHKKKKK...KKKKKHHHOOOOOOOHHKK.........",
      "..........KKHOOOOHHHHKKKKK.......KKKKKHHHOOOOOHKKK.........",
      "..........KKHHOHHHHKKKKK...........KKKKKHHHOOHHKK..........",
      "..........KKKKHHHKKKKK...............KKKKKHHHHKKK..........",
      "...........KKKKKKKKK...................KKKKKKKKK...........",
      ".............KKKKK.......................KKKKKK............"
    ] };

    const star3 = { x: -3, y: -2, rows: [
      "...........................KKK.............................",
      ".........................KKKKKKK...........................",
      "........................KKKKHKKKK..........................",
      ".......................KKKHHOHHKKK.........................",
      ".......................KKHGGGGOHKKK........................",
      "......................KKKHYYYYGOHKK........................",
      "......................KKHGYYYYGOHKKK.......................",
      ".....................KKKHYYYFFYGOHKK.......................",
      ".....................KKHOYYYFFYGOHKKK......................",
      "....................KKKHGYYFFFGYGOHKK......................",
      "....................KKHHGYYFFYGYGOHKKK.....................",
      "....................KKHOYYFFFGGGYGOHKKK....................",
      "...................KKKHGYYFFYGGGYGOHHKK....................",
      "...................KKHOGYFFFYGGGGYGOHKKK...................",
      "..................KKKHOYYFFYYGGGGYGOHHKK...................",
      "..................KKHHGYWWFYGGGGGGYGOHKKK..................",
      "................KKKKHOGYWWIYGGGGGGYGOHHKKKKKKKKK...........",
      "...........KKKKKKKKHHOGFWWYYGGGGGGYYGOHKKKKKKKKKKKKKKKKK...",
      "......KKKKKKKKKKKHHHOGYFWWYYGGGGGGGYGOHHHHHHHHHKKKKKKKKKK..",
      "...KKKKKKKKKHHHHHHOGGYFFFIYGGGGGGGGYYGGGGGGGGOHHHHHHHHHKKK.",
      "..KKKKKHHHHHHOGGGYYIIIFFIYYGGGGGGGGGYYYYYYYYYGGGGGGGGGHHKK.",
      ".KKKHHHHOGGGGGYIIIIIIIIIIYYGGGGGGGGGGGGGGGGYYYYYYYYYYYGHKKK",
      ".KKHHOGGGGIIIFFFFFFIIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      "KKKHOGGIFFFFFFFFFFFIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      "KKHOGYYYFFFFFFIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGYYGGOOHKKK",
      "KKHHOGYYYYIIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGYOOOHKK.",
      "KKKHOOGYYYYYIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGYOOOHKKK.",
      ".KKHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHKKK..",
      ".KKKHHOOOGYYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHKKK...",
      "..KKKHHOOOGYYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHKKK....",
      "...KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHKKK.....",
      "....KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHHKK......",
      ".....KKKHHHOOGGYYYYYYGGGGGGGGGGGGGGGGGYYYYGGYOOHHHKKK......",
      "......KKKKHHOOOGGYYYYYGGGGGGGGGGGGGGGGYYYGGYOOHHHKKK.......",
      ".......KKKKHHOOOGGYYYYGGGGGGGGGGGGGGGGYYGGGOOHHHKKK........",
      ".........KKKHHHOOGYYYGGGGGGGGGGGGGGGGGGYGGOOHHHKKK.........",
      "..........KKKHHHOGYYYGGGGGGGGGGGGGGGGGGYGGOHHHKKK..........",
      "...........KKKHHOGYYYGGGGGGGGGGGGGGGGGGYYGGHHKKK...........",
      "............KKHHOYYYGGGGGGGGGGGGGGGGGGGYYGGOHKKK...........",
      "............KKHOOYYYGGGGGGGGGGGGGGGGGGGGYGGOHHKK...........",
      "...........KKKHOGYYYGGGGGGGGGYGGGGGGGGGGYGGOHHKK...........",
      "...........KKHHOGYYGGGGGGGGYYYYYGGGGGGGGYYGGOHKK...........",
      "...........KKHHOGYYGGGGGGYYYYGGYYYGGGGGGYYGGOHKKK..........",
      "...........KKHHOGYYGGGGYYYYGGGGGGYYYGGGGGYGGOHHKK..........",
      "...........KKHHOGYGGGYYYYGGYGGGGGGGYYYGGGYGGOOHKK..........",
      "...........KKHOOYYGYYYYGGYYGGOOGGGGGGYYYGYYGGOHKK..........",
      "..........KKKHOOYYYYYGGYYGGOOOOOOGGGGGGYYYYGGOHKKK.........",
      "..........KKHHOOYYYGGYYGGOOOOHOOOOOGGGGGGYYGGOOHKK.........",
      "..........KKHHOGYGGYYGGOOOOHHHHHOOOOOGGGGGGGGOOHKK.........",
      "..........KKHHOGGYYGGOOOOHHHHKHHHHOOOOOGGGGGGGOHKK.........",
      "..........KKHOOGYGGOOOOHHHHKKKKKHHHHOOOOOGGGGGOOKKK........",
      "..........KKHOOGGOOOOOHHHKKKKKKKKKHHHHOOOOOGGOOOHKK........",
      "..........KKKOOOOOOOHHHKKKKK...KKKKKHHHHOOOOOOOHHKK........",
      "...........KKHOOOOHHHKKKKK.......KKKKKHHHHOOOOOHKKK........",
      "...........KKHHOHHHKKKKK...........KKKKKHHHHOOHHKK.........",
      "...........KKKKHHKKKKK...............KKKKKHHHHHKKK.........",
      "............KKKKKKKK...................KKKKKKKKKK..........",
      "..............KKKK.......................KKKKKKK..........."
    ] };

    const star4 = { x: -3, y: -2, rows: [
      "...........................KKK.............................",
      ".........................KKKKKKK...........................",
      "........................KKKKHKKKK..........................",
      ".......................KKKHHOHHKKK.........................",
      ".......................KKHGGGGOHKKK........................",
      "......................KKKHYYYYGOHKK........................",
      "......................KKHGYYYYGOHKKK.......................",
      ".....................KKKHYYFFYYGOHKK.......................",
      ".....................KKHOYYFFYYGOHKKK......................",
      "....................KKKHGYFFFGYYGOHKK......................",
      "....................KKHHGYFFYGGYGOHKKK.....................",
      "....................KKHOYFFFYGGYYGOHKKK....................",
      "...................KKKHGYFFYGGGGYGOHHKK....................",
      "...................KKHOGYFFYGGGGYYGOHKKK...................",
      "..................KKKHOYFFFYGGGGGYGOHHKK...................",
      "..................KKHHGWWFYYGGGGGYYGOHKKK..................",
      "................KKKKHOGWWFYYGGGGGGYGOHHKKKKKKKKK...........",
      "...........KKKKKKKKHHOGWWIYGGGGGGGYYGOHKKKKKKKKKKKKKKKKK...",
      "......KKKKKKKKKKKHHHOGFWWYYGGGGGGGGYGOHHHHHHHHHKKKKKKKKKK..",
      "...KKKKKKKKKHHHHHHOGGYFFIYYGGGGGGGGYYGGGGGGGGOHHHHHHHHHKKK.",
      "..KKKKKHHHHHHOGGGYYIIIFFIYYGGGGGGGGGYYYYYYYYYGGGGGGGGGHHKK.",
      ".KKKHHHHOGGGGGYIIIIIIIIIIYYGGGGGGGGGGGGGGGGYYYYYYYYYYYGHKKK",
      ".KKHHOGGGGIIIIIIIIIIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      "KKKHOGGIIIIIIFFFFFFIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      "KKHOGYYYFFFFFFFFFFFIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGYYGGOOHKKK",
      "KKHHOGYYFFFFFFIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGYYGYOOOHKK.",
      "KKKHOOGYYYYIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYGYOOOHKKK.",
      ".KKHHOOGGYYYIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHKKK..",
      ".KKKHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHKKK...",
      "..KKKHHOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYYOOHHKKK....",
      "...KKKHHOOGGGYYYYGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHHKKK.....",
      "....KKKHHOOOGGYYYYYGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHHKKK......",
      ".....KKKHHOOOGGYYYYYGGGGGGGGGGGGGGGGGGYYYYGYOOOHHKKK.......",
      "......KKKHHHOOGGGYYYYYGGGGGGGGGGGGGGGGYYYGGOOOHHKKK........",
      ".......KKKHHHOOGGGYYYYGGGGGGGGGGGGGGGGGYGGOOHHHKKK.........",
      "........KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGGYGGOHHHKKK..........",
      ".........KKKHHHOOGYYYGGGGGGGGGGGGGGGGGGYYGGHHKKK...........",
      "..........KKKHHHOGYYYGGGGGGGGGGGGGGGGGGGYGGOHKKK...........",
      "...........KKKHHOGYYYGGGGGGGGGGGGGGGGGGGYGGOHHKK...........",
      "............KKHHOGYYYGGGGGGGGGGGGGGGGGGGYYGOHHKK...........",
      "............KKHOOGYYGGGGGGGGGGYYGGGGGGGGGYGGOHKK...........",
      "...........KKKHOGGYYGGGGGGGGYYYYYYGGGGGGGYGGOHKKK..........",
      "...........KKHHOGYYYGGGGGGYYYYGGYYYYGGGGGYYGOHHKK..........",
      "...........KKHHOGYYYGGGGYYYYGGGGGGYYYYGGGGYGOOHKK..........",
      "...........KKHHOGYYGGGYYYYGGYGGGGGGGGYYYGGYGGOHKK..........",
      "...........KKHHOGYYGYYYYYGYYGGOOGGGGGGGGYYYYGOHKKK.........",
      "...........KKHOOGYYYYYYGYYGGOOOOOOGGGGGGGGYYGOOHKK.........",
      "..........KKKHOOGYYYYYGYGGOOOOHOOOOOGGGGGGGGGOOHKK.........",
      "..........KKHHOOGYYYGYYGOOOOHHHHHOOOOOOGGGGGGGOHKK.........",
      "..........KKHHOGGYGYYGOOOOHHHHKKHHHOOOOOOGGGGGOOKKK........",
      "..........KKHHOGGYYGOOOOOHHHKKKKKKHHHOOOOOOGGOOOHKK........",
      "..........KKHOOGYGOOOOOHHHKKKKKKKKKKHHHOOOOOOOOHHKK........",
      "..........KKHOOGOOOOOHHHKKKKK....KKKKKHHHOOOOOOHKKK........",
      "..........KKKOOOOOOOHHHKKKK........KKKKKHHHHOOHHKK.........",
      "...........KKHOOOOHHHKKKK............KKKKKHHHHHKKK.........",
      "...........KKHHOHHHKKKKK...............KKKKKKKKKK..........",
      "...........KKKKHHKKKKK...................KKKKKKK...........",
      "............KKKKKKKK.......................................",
      "..............KKKK........................................."
    ] };

    const star5 = { x: -3, y: -2, rows: [
      "..........................KKK..............................",
      "........................KKKKKKK............................",
      ".......................KKKKHKKKK...........................",
      "......................KKKHHOHHKKK..........................",
      "......................KKHGGGGOHKKK.........................",
      ".....................KKKHYYYYGOHKK.........................",
      ".....................KKHGYYYYGOHKKK........................",
      "....................KKKHYYYFFYGOHKK........................",
      "....................KKHHYYYFFYGOHKKK.......................",
      "....................KKHGYYFFFGYGOHKKK......................",
      "...................KKKHGYYFFYGGGOHHKK......................",
      "...................KKHOYYFFFYGGYGOHKKK.....................",
      "..................KKKHOYYFFYGGGGGGOHKKK....................",
      "..................KKHHGYFFFYGGGGYGOHHKK....................",
      "..................KKHOGYFFYYGGGGGGGOHKKK...................",
      ".................KKKHOYWWFYYGGGGGYGOHHKKKKKKKKK............",
      ".................KKHHGYWWIYYGGGGGGGGOHKKKKKKKKKKKKKKKKK....",
      "...............KKKKHOGFWWIYGGGGGGGYGOHHHHHHHHHKKKKKKKKKK...",
      "...........KKKKKKKHHOGFWWYYGGGGGGGGGGGGGGGGGOHHHHHHHHHKKK..",
      "......KKKKKKKKKKHHHOGFFFIYYGGGGGGGGYGGGGGGGGGGGGGGGGGHHKKK.",
      "...KKKKKKKKKHHHHHOGGYFFIIYYGGGGGGGGGYYYYYYYYYYYYYYYYYYOHKKK",
      "..KKKKKHHHHHHOGGGYIIIFFIIYYGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      ".KKKHHHHOGGGGGIIIIIIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      ".KKHHOGGGGIIIFFFFFFIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGYYGGOOHKKK",
      "KKKHOGGIFFFFFFFFFFFIIIIIGGGGGGGGGGGGGGGGGGGGGGGGYYGYOOOHKK.",
      "KKHOGYYYFFFFFFIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGYYGYOOOHKKK.",
      "KKHHOGYYYYIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHKKK..",
      "KKKHOOGYYYYYIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGYOOOHHKK...",
      ".KKHHOOOGYYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHHKKK...",
      ".KKKHHOOOGYYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHHKKK....",
      "..KKKHHHOOGYYYYYYGGGGGGGGGGGGGGGGGGGGGGGYYYGGYOOOHHKKK.....",
      "...KKKHHHOOGGYYYYYYGGGGGGGGGGGGGGGGGGGYYYYGGYOOOHHKKK......",
      "....KKKKHHOOOGYYYYYYGGGGGGGGGGGGGGGGGGYYYGGYOOOHHKKK.......",
      ".....KKKKHHHOOGYYYYYYYGGGGGGGGGGGGGGGGGYGGGOOOHHHKK........",
      ".......KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGGYGGOOOHHHKKK........",
      "........KKKHHHOOOGYYYYGGGGGGGGGGGGGGGGGYYGOOHHHKKK.........",
      ".........KKKHHHHOOYYYGGGGGGGGGGGGGGGGGGGYGGOHHKKK..........",
      "..........KKKKHHHOYYYGGGGGGGGGGGGGGGGGGGYGGOOHKKK..........",
      "...........KKKKHHOYYYGGGGGGGGGGGGGGGGGGGYYGOOHHKK..........",
      ".............KKHHOYYYGGGGGGGGGGGGGGGGGGGYYGOOHHKK..........",
      ".............KKHOOYYGGGGGGGGGGYYGGGGGGGGGYGGOOHKK..........",
      "............KKKHOGYYGGGGGGGGYYYYYYGGGGGGGYGGOOHKKK.........",
      "............KKHHOGYYGGGGGGGYYYGGYYYYGGGGGYYGOOHHKK.........",
      "............KKHHOYYYGGGGGYYYGGGGGGYYYYGGGGYGOOOHKK.........",
      "............KKHHOYYGGGGYYYGGYGGGGGGGGYYYGGYGGOOHKK.........",
      "............KKHHOYYGGGYYYGYYGGOOGGGGGGGGYYYYGOOHKKK........",
      "............KKHOOYYGYYYGGYGGOOOOOOGGGGGGGGYYGOOOHKK........",
      "...........KKKHOOYYYYYGYYGOOOOHHOOOOOGGGGGGGGOOOHKK........",
      "...........KKHHOOYYYGYYGOOOOHHHHHHOOOOOGGGGGGGOOHKK........",
      "...........KKHHOGYGGYGGOOOOHHHKKHHHHOOOOOOGGGGOOOKKK.......",
      "...........KKHHOGGYYGOOOOHHHKKKKKKHHHHOOOOOOGGOOOHKK.......",
      "...........KKHOOGYGOOOOOHHKKKKKKKKKKHHHHOOOOOOOOHHKK.......",
      "...........KKHOOGOOOOOHHHKKKK....KKKKKKHHHOOOOOOHKKK.......",
      "...........KKKOOOOOOHHHKKKK........KKKKKKHHHHOOHHKK........",
      "............KKHOOOOHHHKKKK............KKKKKHHHHHKKK........",
      "............KKHHOHHHKKKK................KKKKKKKKKK.........",
      "............KKKKHHKKKKK...................KKKKKKK..........",
      ".............KKKKKKKK......................................",
      "...............KKKK........................................"
    ] };

    const star6 = { x: -3, y: -2, rows: [
      "..........................KKK.............................",
      "........................KKKKKKK...........................",
      ".......................KKKKHKKKK..........................",
      "......................KKKHHOHHKKK.........................",
      "......................KKHGGGGOHKKK........................",
      ".....................KKKHYYYYGOHKK........................",
      ".....................KKHGYYYYYOHKKK.......................",
      "....................KKKHYYFFYYGOHKK.......................",
      "....................KKHHYYFFYYYOHKKK......................",
      "....................KKHGYFFFGYYGOHKKK.....................",
      "...................KKKHGYFFYGGYYOHHKK.....................",
      "...................KKHOYFFFYGGYYGOHKKK....................",
      "..................KKKHOYFFYYGGGYYGOHKKK...................",
      "..................KKHHGYFFYGGGGYYGOHHKK...................",
      "..................KKHOGFFFYGGGGGYYGOHKKK..................",
      ".................KKKHOYFFIYGGGGGYYGOHHKKKKKKKKK...........",
      ".................KKHHGYWWIYGGGGGGYYGOHKKKKKKKKKKKKKKKKK...",
      "...............KKKKHOGFWWIYGGGGGGYYGOHHHHHHHHHKKKKKKKKKK..",
      "..........KKKKKKKKHHOGFWWYYGGGGGGGYYGGGGGGGGOHHHHHHHHHKKK.",
      ".....KKKKKKKKKKKHHHOGFFWWYYGGGGGGGYYYYYYYYYYGGGGGGGGGHHKK.",
      "..KKKKKKKKKHHHHHHOGGYFFIIYYGGGGGGGGGGGGGGGYYYYYYYYYYYGHKKK",
      ".KKKKKHHHHHHOGGGGYIIIFFIIYGGGGGGGGGGGGGGGGGGGGGGGGGYGGOHKK",
      ".KKHHHHOGGGGGGIIIIIIIIIIIYGGGGGGGGGGGGGGGGGGGGGGGGYGGOOHKK",
      ".KKHOGGGGGIIIIIFFFIIIIIIYYGGGGGGGGGGGGGGGGGGGGGGGYGGOOOHKK",
      "KKKHOGGIIIIFFFFFFFIIIIIIGGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKK",
      "KKHOGYYYFFFFFFFFIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKKK",
      "KKHHOGYYFFFFIIIIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGYYGGYOOOHKKK.",
      "KKKHOOGGYYYIIIIIIIGGGGGGGGGGGGGGGGGGGGGGGGGYYYYGYOOOHHKK..",
      ".KKHHOOOGYYYIIGGGGGGGGGGGGGGGGGGGGGGGGGGGGYYYYGYOOOHHKKK..",
      ".KKKHHOOOGYYYYYGGGGGGGGGGGGGGGGGGGGGGGGGGYYYYGYOOOHHKKK...",
      "..KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGGGYYYYYGYOOOHHKKK....",
      "...KKKHHHOOGGYYYYGGGGGGGGGGGGGGGGGGGGGYYYYYGYGOOHHKKK.....",
      "....KKKKHHOOOGGYYYYGGGGGGGGGGGGGGGGGGGYYYYGYGOOHHKKK......",
      ".....KKKKHHHOOGGYYYYGGGGGGGGGGGGGGGGGGGYYGGGOOHHHKK.......",
      ".......KKKHHHOOGGYYYYYGGGGGGGGGGGGGGGGGYYGGOOHHHKKK.......",
      "........KKKHHHOOOGGYYYGGGGGGGGGGGGGGGGGGYYGOHHHKKK........",
      ".........KKKHHHHOOGYYYGGGGGGGGGGGGGGGGGGYYGGHHKKK.........",
      "..........KKKKHHHOGYYYGGGGGGGGGGGGGGGGGGYYGGOHKKK.........",
      "...........KKKKHHOGYYGGGGGGGGGGGGGGGGGGGGYYGOHHKK.........",
      ".............KKHHOGYYGGGGGGGGGGGGGGGGGGGGYYGOHHKK.........",
      ".............KKHOOGYYGGGGGGGGGYYGGGGGGGGGYYGGOHKK.........",
      "............KKKHOGGYYGGGGGGGYYYYYYGGGGGGGGYGGOHKKK........",
      "............KKHHOGGYYGGGGGGYYYGGYYYYGGGGGGYYGOOHKK........",
      "............KKHHOGYYYGGGGGYYGGGGGGGYYYYGGGGYGOOHKK........",
      "............KKHHOGYYGGGGYYYGYGGGGGGGGYYYYGGYGGOHKKK.......",
      "............KKHHOGYYGGGYYGYYGGOOGGGGGGGGYYYYYGOOHKK.......",
      "............KKHOOGYYGYYYGYGGOOOOOOGGGGGGGGGYYGOOHKK.......",
      "............KKHOOGYYYYGYYGOOOOOHOOOOOGGGGGGGGGOOHKK.......",
      "...........KKKHOOGYYYYYGOOOOOHHHHHOOOOOGGGGGGGGOOKKK......",
      "...........KKHHOGGYGYGGOOOOHHHHKKHHHOOOOOOGGGGGOOHKK......",
      "...........KKHHOGGYYGOOOOOHHHKKKKKKHHHOOOOOOGGOOOHKK......",
      "...........KKHOOGYGOOOOOHHHKKKKKKKKKKHHHOOOOOOOOHKKK......",
      "...........KKHOOGOOOOOHHHHKKKK....KKKKKHHHOOOOOOHKK.......",
      "...........KKHOOOOOOOHHHKKKK........KKKKKHHHHOOHKKK.......",
      "...........KKKHOOOOHHHHKKKK...........KKKKKHHHKKKK........",
      "............KKHHOHHHHKKKK...............KKKKKKKKK.........",
      "............KKKKHHHKKKKK..................KKKKK...........",
      ".............KKKKKKKKK....................................",
      "...............KKKKK......................................"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 11, y + 10, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function shine(x, y, radius, color = "W") {
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, color);
        dot(x, y + i, color);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 52;
      const swing = pulse(t, 3, 11, 13, 20) - .62 * pulse(t, 16, 23, 25, 34);
      const tiltBy = -.093 * swing;
      paint([star0, star1, star2, star3, star4, star5, star6][2 + Math.round(swing * 4)]);
      const r = Math.round(3.3 * pulse(t, 7, 12, 14, 21));
      if (r) shine(10 + Math.round(5 * tiltBy), 21 - Math.round(16 * tiltBy), r);
      return canvas;
    };
  })();
  SPRITES['star'] = star_16bit;

  // ---------- ironsword：鉄の剣（装備 / batch:841） ----------
  const ironsword_16bit = (() => {
    // 鉄の剣　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 68;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#434d71", S: "#6d84a9",
      A: "#a4c1de", C: "#daebf7", W: "#fffefd", j: "#482333",
      H: "#733828", J: "#aa5128", O: "#ca7026", T: "#ea9647",
      G: "#ffbf2f", Y: "#fff28a"
    };

    const blade = { x: 7, y: -2, rows: [
      "......................................KKKKK.",
      "..................................KKKKKKKKKK",
      ".............................KKKKKKKKKKBBBKK",
      "..........................KKKKKKKKKBWWWCABKK",
      ".........................KKKKKBWWWWWWCCASBKK",
      "........................KKKBWWWWWWWCCCABSKKK",
      ".......................KKKBWWWWWWCCCCABSBKK.",
      "......................KKKBWWWWWCCCCCABBSBKK.",
      ".....................KKKBWWWWCCCCCCABBSSBKK.",
      "....................KKKBWWWWCCCCCAABBSSSBKK.",
      "...................KKKBWWWWCCCCCWABBBSSBKKK.",
      "..................KKKBWWWWCCCCCWABBBSSSBKK..",
      ".................KKKBWWWWCCCCCWABBBSSSSBKK..",
      "................KKKBWWWWCCCCCWABBBBSSSSBKK..",
      "...............KKKBWWWWCCCCCWABBBBSSASBKKK..",
      "..............KKKBWWWWCCCCCWABBBBSSAASBKK...",
      ".............KKKBWWWWCCCCCWABBBBSSAASSBKK...",
      "............KKKBWWWWCCCCCWABBBBSSAAACBKKK...",
      "...........KKKBWWWWCCCCCWABBBBSSAAACBKKK....",
      "..........KKKBWWWWCCCCAWABBBBSSAAACBKKK.....",
      ".........KKKBWWWWCCCCAWABBBBBSAAACBKKK......",
      "........KKKBWWWWCCCCAWABBBBBSAAACBKKK.......",
      ".......KKKBWWWWCCCCAWABBBBBSAAACBKKK........",
      "......KKKBWWWWCCCCAWABBBBBSAAACBKKK.........",
      ".....KKKBWWWWCCCCAWABBBBBSAAACBKKK..........",
      "....KKKBWWWWCCCCAWABBBBBSAAACBKKK...........",
      "...KKKBWWWWCCCCAWABBBBBSAAACBKKK............",
      "..KKKBWWWWCCCCAWABBBBBSAAACBKKK.............",
      ".KKKBWWWWCCCAAWABBBBBSAAACBKKK..............",
      "KKKBWWWWCCCAAWABBBBBSAAACBKKK...............",
      "KKBSAWWCCCAAWABBBBBSAAACBKKK................",
      "KKKBSWCCCAAWABBBBBSAAACBKKK.................",
      ".KKKBAACAAWABBBBBBAAACBKKK..................",
      "..KKKBAAAWABBBBBBAAACBKKK...................",
      "...KKKBAWABBBBBBAAACBKKK....................",
      "....KKKAABBBBBBAAACBKKK.....................",
      ".....KKKBBBBBBAAACBKKK......................",
      "......KKKBBBBAAACBKKK.......................",
      ".......KKKBSAAACBKKK........................",
      "........KKKBSACBKKK.........................",
      ".........KKKBSBKKK..........................",
      "..........KKKBKKK...........................",
      "...........KKKKK............................",
      "............KKK............................."
    ] };

    const grip = { x: -2, y: 29, rows: [
      "..............K.......",
      ".............KjK......",
      "............KjOjK.....",
      "...........KjHHOjK....",
      "..........KjOHHHHjK...",
      ".........KTTOOHHHHHK..",
      "........KHHOTTJJHHHHK.",
      ".......KjHHHHJTTJJHHjK",
      "......KjOOHHHHHJJJOjK.",
      "....KKTTOOJJHHHHHOjK..",
      "...KHHHOTTJJJJHHHjK...",
      "...KOGHHHJTTJJJOjK....",
      "..KHGGYYHHHJJJOjK.....",
      "..KGWWYYGGHHHOjK......",
      ".KHGWWYGGGOHHjK.......",
      ".KOGGGGGGGOHjK........",
      "KHOGGGGGGGOOK.........",
      ".KHGGGGGGGOOHK........",
      ".KHOGGGGGOOHHK........",
      "..KHOOGOOOHHK.........",
      "..KHHHOOOHHK..........",
      "...KKKHHHHK...........",
      "......KKKK............"
    ] };

    const guard = { x: 2, y: 22, rows: [
      "..KKKKKKK.................",
      ".KHHHHHHHK................",
      ".KHOWWWGGHK...............",
      ".KHOWWWGGGHK..............",
      "KHOGGYYYGGGHK.............",
      "KHOGGGYYYGGGK.............",
      "KHHOGGGYYYGGHKK...........",
      ".KHHHOGGYYYGOOOKKK........",
      "..KKHHHOGGGGYYYGOHK.......",
      "....KKHHGGYWWWYYOOHK......",
      "......KKGGJWWWYYJOHK......",
      ".......KGGJYYYYYJOHHK.....",
      ".......KGGJJYYYJJOHHK.....",
      ".......KHGGJJJJJOOHGHK....",
      "........KGGGJJJGOHGYOHK...",
      "........KHHHOOOHHHGGYOHK..",
      ".........KHHHHHHHGGGYGHHK.",
      "..........KKHHHHHOGGGYOHHK",
      "............KKKKHOOGGGYOHK",
      "................KHOOGGGOHK",
      "................KHOOGGOOHK",
      ".................KOOOGOOHK",
      ".................KHOOOOOHK",
      "..................KOOOHHHK",
      "..................KHHHKKK.",
      "...................KKK...."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 10, y + 9, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function shine(x, y, radius, color = "W") {
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, color);
        dot(x, y + i, color);
      }
    }

    function reflect(part, lineX, dy = 0) {
      part.rows.forEach((row, j) => {
        const y = part.y + j;
        for (let i = 0; i < row.length; i++) {
          const x = part.x + i;
          const d = x + Math.round(y / 2) - lineX;
          const c = row[i];
          if (c === "." || c === "K" || c === "D") continue;
          if (d >= 0 && d <= 2) dot(x, y + dy, d === 2 ? "C" : "W");
        }
      });
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      paint(blade);
      if (t >= 6 && t <= 26) reflect(blade, t + 22);
      if (t >= 24 && t <= 30) shine(44, 4, 4 - Math.abs(t - 27));
      paint(grip);
      paint(guard);
      return canvas;
    };
  })();
  SPRITES['ironsword'] = ironsword_16bit;

  // ---------- woodenshield：木の盾（装備 / batch:841） ----------
  const woodenshield_16bit = (() => {
    // 木の盾　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 70;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#251728", D: "#453049", B: "#59587b", S: "#788ca8",
      A: "#afc9d9", C: "#dfedfd", W: "#fffefd", j: "#482333",
      H: "#733828", J: "#aa5128", O: "#ca7026", T: "#ea9647",
      I: "#ffdf9e"
    };

    const shield = { x: -2, y: -2, rows: [
      ".....................KKKKKKKKKK......................",
      ".................KKKKKKKKKKKKKKKKKK..................",
      "...............KKKKKKKAAAAAAABKKKKKKKK...............",
      ".............KKKKKAAAAAAACSCCAAAABKKKKKK.............",
      "...........KKKKKAAAACCCCCWWSSSAAAAABDKKKK............",
      "..........KKKKAAAACCCCCCDDSDDSSSSSAAABDKKKK..........",
      ".........KKKAAAACCCWWWCCCDDDSSSSSSSSAAABKKKK.........",
      "........KKKAAACCCWWWWWCCKKDKKSSSSSSSSSAABDKKK........",
      ".......KKKAACCWWWWWWKKKKHHHHHKKKKSSSSSSAABDKKK.......",
      "......KKKAASCWWWWWKKHjTHHHHHHHjTHKKSSSSSASBDKKK......",
      ".....KKKAAWWSWWCKKHHHjTOOOOJJHHTHHHKKSSSWWSBDKKK.....",
      ".....KKAADDSDDKKHHHOHjTIOOOJJHHTJJHHHKKDDSDDBDKK.....",
      "....KKKACCDDDKKHHHOOHjTIOOOJJHHTJJJHHHKKDDDABBKKK....",
      "...KKKACCWWDKKHHOOOOHjTIOOOJJHHTJJJJJHHKKDSSABDKKK...",
      "...KKDACWWWKKTHOOOOOHJTIOOOJJHHTJJJJJJHjKKSSSBBDKK...",
      "..KKKACWWWCKjTOOOOOOHJTIOOOJJHHTJJJJJJHjTKSSSABDKKK..",
      "..KKDACWWCKHjTOHOOOOHJTOOOOJJHHTJJJJJJHjTHKSSSBBDKK..",
      "..KKACCCCKKHjTOHOOOOHJTOKKKKKHHTJJJJJJHjTHKKSSABDKK..",
      ".KKKACCCCKHHjTOHJOOOHJKSSSSSBKKTJJJJJJHjTHHKSSSBBKKK.",
      ".KKDCCCCCKHHjTOHJOOOKSSASSSSSSBKKJJJJJHjTJHKSSSBBDKK.",
      ".KKDCCCCKHHHjTOHJOOKSAACCCAAASSBKKJJJJHjTJHHKSSBBDKK.",
      ".KKCCCCCKHHHjTOHJOOSSACCCWWAAASSBKJJJJHjTJHHKSSABDKK.",
      "KKKCCCCCKHOHjTOHJOKSACCWWWWCAASSBBKJJJHjTJJHKSSSBBKKK",
      "KKDCCCCKKHOHjTOOJOKSAAWWWWCAAAASBBKJJJHjTJJHKKSSBBDKK",
      "KKDCCSCKHHOHjTOOJKSSAAWWCCAAAAASBBKKJJHjTTJHHKSSCBDKK",
      "KKDCWWSKHHOHjTOOOKDSAAAAAAAAAAASBBDKJJHjTTJHHKWWSBDKK",
      "KKDDDSDDHHOHjTOOOKDSBAAAAAAAAASSBBDKJJHjTTJHHDDSDDDKK",
      "KKDCDDDKHHOHjTOOOKDSSAAAAAAAAASBBBDKJJHjTTJHHKDDDBDKK",
      "KKDBCDCKHHOHjTOOOKKBSBAAAAAAACCCBBKKJJHjTTJHHKCDCBDKK",
      "KKDDCCCKKHOHjTOOOjKDBSBBSSSSSCCCBDKHJJHjTJJHKKCCCDDKK",
      "KKKDCCCCKHOHjTOOOjKDDBBBBBBBBBBBDDKHJJHjTJJHKCCCCDKKK",
      ".KKDCCCCKHHHjTOOOjOKDDBBBBBBBBBDDKJHJJHjTJHHKCCCCDKK.",
      ".KKDCCCCKHHHjTOOOjOKKDDDBBBBBDDDKKJHJJHjTJHHKCCCCDKK.",
      ".KKDCCASSKHHjTOOOjOOKKDDDDDDDDDKKJJHJJHjTJHKCCCCDDKK.",
      ".KKKDBASSKHHjTOOOjOOHjKKKDDDKKKTOJJHJJHjTHHKCCCCDKKK.",
      "..KKDDAASKKHjTOOOOOOHjTHKKKKKHjTOJJHJJHjTHKKCCCDDKK..",
      "..KKDDBASSKHjTOOOOOOHjTHOTOJJHjTOJJHJJHjTHKCCCCDDKK..",
      "..KKKDDAASSKjTOOOOOOHjTHOTOJJHjTOJJHJJHjTKCCCCDDKKK..",
      "...KKDDBAASKKTHOOOOOHjTHOTOJJHjTJJJHJJHjKKCCCCDDKK...",
      "...KKKDDBAASKKHHOOOOHjTHOTOJJHjTJJJJJHHKKSCCCDDKKK...",
      "....KKKDDBWWSKKHHHOOHjTHOTOJJHjTJJJHHHKKWWSCCDKKK....",
      ".....KKDDDDSDDKKHHHOHjTOOTOJJHjTJJHHHKKDDSDDDDKK.....",
      ".....KKKDDDDDASSKKHHHjTOOOOJJHjTHHHKKCCCDDDDDKKK.....",
      "......KKKDDDBBASSSKKHjTHHHHHHHjTHKKCCCCCCDDDKKK......",
      ".......KKKDDDBBBASSSKKKKHHHHHKKKKCCCCCCCDDDKKK.......",
      "........KKKDDDDBBBASSSSSKKSKKSCCCCCCCCDDDDKKK........",
      ".........KKKKDDDDBBBBBASSWWSSCCCCCCCCDDDKKKK.........",
      "..........KKKKDDDDDBBBBBDDSDDCCCCCCDDDDKKKK..........",
      "............KKKKDDDDDDDBBDDDCCCDDDDDDKKKK............",
      ".............KKKKKKDDDDDDDDDDDDDDDKKKKKK.............",
      "...............KKKKKKKKDDDDDDDKKKKKKKK...............",
      "..................KKKKKKKKKKKKKKKKK..................",
      "......................KKKKKKKKK......................"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 11, y + 10, 1, 1);
    }

    function shine(x, y, radius, color = "W") {
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, color);
        dot(x, y + i, color);
      }
    }

    function tilt(part, cx, cy, angle, dx = 0, dy = 0) {
      const c = Math.cos(angle), s = Math.sin(angle);
      const w = part.rows[0].length, h = part.rows.length;
      const mx = part.x + (w - 1) / 2 - cx, my = part.y + (h - 1) / 2 - cy;
      const x0 = Math.round(c * mx - s * my), y0 = Math.round(s * mx + c * my);
      const rx = Math.ceil((Math.abs(w * c) + Math.abs(h * s)) / 2);
      const ry = Math.ceil((Math.abs(w * s) + Math.abs(h * c)) / 2);
      for (let y = y0 - ry; y <= y0 + ry; y++) {
        for (let x = x0 - rx; x <= x0 + rx; x++) {
          const i = Math.round(c * x + s * y + cx - part.x);
          const j = Math.round(c * y - s * x + cy - part.y);
          if (i >= 0 && i < w && j >= 0 && j < h) dot(cx + x + dx, cy + y + dy, part.rows[j][i]);
        }
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const slam = pulse(t, 9, 12, 13, 18) - .45 * pulse(t, 14, 18, 19, 25);
      tilt(shield, 24, 24, -.13 * slam, -Math.round(2 * slam), Math.round(slam));
      if (t >= 24 && t <= 37) {
        const x = 18 + t - 24;
        const y = 19 + Math.round((x - 23) ** 2 / 8);
        shine(x, y, Math.round(3 * pulse(t, 24, 27, 31, 37)));
      }
      return canvas;
    };
  })();
  SPRITES['woodenshield'] = woodenshield_16bit;

  // ---------- crown：王冠（装備 / batch:1251） ----------
  const crown_16bit = (() => {
    // 王冠　12fps・72コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 74;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#2b1626", W: "#fffeff", M: "#750c2a", E: "#b6112d",
      R: "#fc263a", P: "#ff7376", H: "#78311a", J: "#b44b15",
      O: "#db7510", T: "#ef9516", G: "#ffbd19", Y: "#ffeb67",
      F: "#fff8cd"
    };

    const gold = { x: -4, y: -5, rows: [
      "...........................KKKKK...........................",
      "..........................KKKKKKK..........................",
      ".........................KKKGGGKKK.........................",
      "........................KKKYYYGGKKK........................",
      ".............KKKKK.....KKKYWWYYGGKKK.....KKKKK.............",
      "............KKKKKKK....KKJGYYYGGGJKK....KKKKKKK............",
      "...........KKKGGGKKK...KKJGGGGGGGJKK...KKKGGGKKK...........",
      "..........KKKYYYGGKKK..KKJJGGGGGJJKK..KKKYYYGGKKK..........",
      ".........KKKYWWYYGGKKK.KKKJJGGGJJKKK.KKKYWWYYGGKKK.........",
      ".........KKJGYYYGGGJKK..KKKJJJJJKKK..KKJGYYYGGGJKK.........",
      "....KKKKKKKJGGGGGGGJKK..KKKOJJJOKKK..KKJGGGGGGGJKKKKKKK....",
      "...KKKKKKKKJJGGGGGJJKK..KKHOYTYOHKK..KKJJGGGGGJJKKKKKKKK...",
      "..KKKGGGKKKKJJGGGJJKKK..KKOYYTYYOKK..KKKJJGGGJJKKKKGGGKKK..",
      ".KKKYYYGGKKKKJJJJJOKKK.KKKOYYTTYOKKK.KKKOJJJJJKKKKYYYGGKKK.",
      "KKKYWWYYGGKKKOJJJGGOKK.KKHYYYYTYOHKKKKKOGGJJJOKKKYWWYYGGKKK",
      "KKJGYYYGGGJKKGGGGGGOKKKKKOYYYYTTYOKKKKOOGGGGGOKKJGYYYGGGJKK",
      "KKJGGGGGGGJKOGGGMGGGOKKKHOYYYYTTYOHKKHOGGGGMGGOKJGGGGGGGJKK",
      "KKJJGGGGGJJKOGGGMMGGGOKKHYYWWYTTTGHKKOGGGGMMGGOKJJGGGGGJJKK",
      "KKKJJGGGJJKKGGGMMMMGGGHHOYYWWYYTTGOHOOGGGMMMMGOKKJJGGGJJKKK",
      ".KKKJJJJJHHOGGGMMMMMGGOHYYWWWYYTTTOHOGGGMMMMMGGOHHJJJJJKKK.",
      "..KKKJJJYYHHGGMMMMMMMGGHYYWWYYYTTTGHGGGMMMMMMGGHHOGJJJKKK..",
      "...KKOYYYYYHHGMMMMMMMMHOYWWWYYYTTTGOHGMMMMEMMMHHOGYYGOKK...",
      "...KKOOYYYYYHHMMMEMMMMHYYWWYYYYTTTTGHGMMMEEEMHHOGGYYOOKK...",
      "...KKHOYYYYYOHHMEEEMMHOYWWWYYYGGTTTGOHMEEEEEHHOGGYYYOHKK...",
      "...KKKOYYYYYYOOHEEEEEHYYWWYYYYGGTTTTOHEEEEEHOOGGYYYYOKKK...",
      "....KKOOYYYYYYOOHEEEHHYWWWYYYGGGTTTTGHHEEEHOOGGYYYYGOKK....",
      "....KKOOYYYYYYYOOHHHHYYWWYYYYHGGTTTTTOHHHHOOGGYYYYYOOKK....",
      "....KKOOYYYYYYYYOOOOOYWWWYYYHHHGTTTTTGOOOOOGGYYYYYYOOKK....",
      "....KKHOOYYYYYYYYGGGGYWWYYYYHHHHGTTTTTGGGTTTTYYYYYYOHKK....",
      "....KKKOOYYYYYYYYGGGYYWWYYYHHYHHGTTTTTTTTTTTYYYYYYOOKKK....",
      ".....KKOOYYYYYYYGGGGYYYYYYHHYMYHHTTTTTTTTTTYYYYYYYOOKK.....",
      ".....KKOOYYYYYYYGGGYYYYYYHHYMRMYHHTTTTTTTTTTYYYYYGOOKK.....",
      ".....KKHOOYYYYYGGHHHHHHHHHHYRPRMHHHHHHHHHHTTYYYYGOOHKK.....",
      ".....KKKOOYHHHHHHGYYYYYYHHYMPPRMYHHYYYYYYYHHHHHHGOOKKK.....",
      "......KKHHHTGYYYWWWWYYYHHYMPWWRRMYHHYYYYYYYYYYGTHHHKK......",
      "......KKTGYYWWWWWWWWGGHHYMRWWWRRMMYHHGGGGYYYYYYYYGTKK......",
      "......KKTGYYWWWYYYGGGGHHYRPWWPRRRMMHHHGGGYYYGYYYYTTKK......",
      "......KKHTGGGGWWWYYGGHHYMPWWWRRREMMYHHGGWWWYYGGGGTHKK......",
      "......KKKTGGGJWWWYYJHHYMRRWWRRRREEMMYHHJWWWYYJGGTTKKK......",
      ".......KKTGGGJWWWYYJGHHYMERRRRREEMMYHHGJWWWYYJGTTTKK.......",
      ".......KKHTGGJJYYYJJGGHHYMEERREEMMYHHGGJJYYYJJGTTHKK.......",
      ".......KKHTJJJJJJJJGGGGHHYMMEEEMMYHHGGGGJJJJJJJJTHKK.......",
      ".......KKHTTTTJJJJJGGGGGHHMMMEMMMYHGGGGGJJJJJTTTTHKK.......",
      ".......KKKHTTYYTTTTJJJTTTHYMMMMMYHHTTJJJTTTTTTTTHKKK.......",
      "........KKHTTTTYYYYTTTTTTHHYMMMYHHTTTTTTTTTTTTTTHKK........",
      "........KKHHHHTTTTTYYYYYYYHHYMYHHYYYYTTTTTTTTHHHHKK........",
      "........KKKKHHHHHHTTTTTTTTTHHYHHTTTTTTTTTHHHHHHKKKK........",
      ".........KKKKKKKHHHHHHHHHHHHHHHHHHHHHHHHHHHKKKKKKK.........",
      "...........KKKKKKKKKKKKKKKKKKHKKKKKKKKKKKKKKKKKK...........",
      "...............KKKKKKKKKKKKKKKKKKKKKKKKKKKKK...............",
      "............................KKK............................"
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 12, y + 17, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function shine(x, y, radius, color = "W") {
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, color);
        dot(x, y + i, color);
      }
    }

    function disk(x, y, radius, color) {
      for (let j = -radius; j <= radius; j++) {
        const span = Math.floor(Math.sqrt(radius * radius + radius / 2 - j * j));
        for (let i = -span; i <= span; i++) dot(x + i, y + j, color);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 72;
      paint(gold);
      const points = [[2, 11], [11, 5], [25, 1], [39, 5], [48, 11], [38, 34], [25, 32]];
      points.forEach(([x, y], i) => {
        const k = t - i * 7;
        const r = Math.round((i === 6 ? 6 : 3) * pulse(k, 2, 6, 6, 11));
        if (r > 0) {
          shine(x, y, r, "F");
          if (r >= 2) disk(x, y, 1, "W");
          if (r > 3) disk(x, y, 2, "W");
        }
      });
      return canvas;
    };
  })();
  SPRITES['crown'] = crown_16bit;

  // ---------- flame：炎（効果 / batch:1151） ----------
  const flame_16bit = (() => {
    // 炎　12fps・36コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 70;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#331330", W: "#fffdfa", M: "#8b152c", E: "#d11425",
      R: "#ff3921", T: "#ff8a01", G: "#ffb800", Y: "#ffea20",
      F: "#fff590", o: "#ff6711"
    };

    const ember = { x: -2, y: -2, rows: [
      "..............................KKK................",
      "............................KKKKKK...............",
      "..........................KKKKKMKK...............",
      "........................KKKKKMEMKK...............",
      "......................KKKKKMEEEKKK...............",
      ".....................KKKKMMEEEMKK................",
      "....................KKKMMMEEEEMKK................",
      "...................KKKMMEEEEEMMKK................",
      "...................KKMMEEEREEMKKK................",
      "..................KKKMEEERREMMKK.................",
      ".................KKKMEEERRREMMKK.................",
      "................KKKMMEERRRREMMKKK......KKK.......",
      "................KKMMEERRRRREMMMKK.....KKKKK......",
      "................KKMEERRRRREEEMMKK.....KKMKKK.....",
      "................KKMEERRRRREEEMMKKK....KKMMKK.....",
      "........KKK....KKKMEERRRRREEEMMMKKK...KKMMKKK....",
      ".......KKKKKK..KKMMEERRRRREEEMMMMKKK.KKKMMMKK....",
      ".......KKMKKKK.KKMEEERRRooooEEMMMMKK.KKMMEMKKK...",
      ".......KKMEMKKKKKMEEERRRooooEEEMMMKKKKKMMEEMKK...",
      ".......KKMEMMKKKKMEERRRooooooEEEEMMKKKKMMEEMKKK..",
      "......KKKMEEMKKKKMEERRRooooooEEEEEMMKKKMEEEEMKK..",
      "......KKMEEEMMKKMEERRRooooooooEEEEEMKKMMEREEMKK..",
      "......KKMEEREMKKMEERRRooooooooREEEEMKMMEEREEMKK..",
      ".....KKKEEEREMKMEERRRoooTooooooREEEMKMMERREEMKK..",
      "....KKKMEERREMMMEERRRooTTTTooooREEEMMMEERREEMKK..",
      "...KKKMEEERREMMEERRRooTTTTTTToooEEEMMEERRREMKKK..",
      "..KKKMEEERRREEEERRRoooTTTTTTToooREEMEEERREEMKK...",
      "..KKMEEERRRREEERRooooTTTTTTTTToooEEMEERRREEMKK...",
      ".KKKMEEERRRREERRooooTTTTTTTTTToooEEEERRRREEMKKK..",
      ".KKMEEERRRRRERRoooooTTTTTTTTTTTooEEERRoRREEEMKK..",
      ".KKMEERRRRRRRRRooooTTTTTTTTTTTTooRERRooRRREEMKKK.",
      "KKKMEERRRoRRRRoooooTTTTTTTTTTTTooRRRooooRREEEMKK.",
      "KKMMERRRRooRRRooooTTTTTTTTTTTTTToRooooooRRREEMKKK",
      "KKMEERRRooToRRooooTTTTTTTTTTTTTTooooooooRRREEEMKK",
      "KKMEERRRooTTTRoooTTTTTTTTTTTTTTToooooooooRRREEMKK",
      "KKMEERRRoooTTToooTTTTTTTTTTTTTTTTooooooooRRREEMKK",
      "KKKEEERooooTTTTTTTTTTTTTTTTTTTTTToooTooooRRREEMKK",
      ".KKMEERooooTTTTTTTTTTTTTTTTTTTTTTTTTTooooRREEMKKK",
      ".KKMEERoooooTTTTTTTTTTTTTTTTTTTTTTTTTooooRREEMKK.",
      ".KKMMERRooooTTTTTTTTTTTTTTTTTTTTTTTTToooRRREEMKK.",
      ".KKKMERRooooTTTTTTTTTTTTTTTTTTTTTTTTooooRREEEMKK.",
      "..KKMMERRooooTTTTTTTTTTTTTTTTTTTTTTTooooRREEMKKK.",
      "..KKKMEERooooTTTTTTTTTTTTTTTTTTTTTTToooRREEEMKK..",
      "...KKKMEERooooTTTTTTTTTTTTTTTTTTTTTTooRRREEMKKK..",
      "....KKMMEERooooTTTTTTTTTTTTTTTTTTTToooRREEMKKK...",
      "....KKKMMEERooooTTTTTTTTTTTTTTTTTToooRREEMMKK....",
      ".....KKKMMMERooooTTTTTTTTTTTTTTTToooREEEMMKKK....",
      "......KKKKMMEEooooTTTTTTTTTTTTTToooREEEMMKKK.....",
      ".......KKKKMMEEEooooooTTTTTTTooooRREEMMKKKK......",
      ".........KKKMMMEEERRoooooooooooRREEMMMKKKK.......",
      "..........KKKKMMMEEEERRRooooRRREEMMMKKKK.........",
      "...........KKKKKMMMEEEERRRREEMMMMMKKKKK..........",
      ".............KKKKKKMMEEEEMMMMMMKKKKKK............",
      "...............KKKKKKKMMMMKKKKKKKKK..............",
      "..................KKKKKKKKKKKKKK.................",
      ".....................KKKKKK......................"
    ] };

    const gold = { x: 9, y: 12, rows: [
      "..............G.............",
      "..............G.............",
      ".............GG.............",
      ".............GGG............",
      ".............GGG............",
      ".............GGG............",
      "............GGGG............",
      "............GGGG............",
      "...........GGYGG............",
      "...........GYYGGG...........",
      "..........GGYYGGG...........",
      ".........GGYYYGGG...........",
      ".........GYYYYGGGG..........",
      "........GGYYYYGGGGG.........",
      "........GYYYYYYGGGGG........",
      "........GYYYYYYYGGGGG.......",
      "........GYYYYYYYYGGGG.......",
      "G......GGYYYYYYYYYGGG.......",
      "GG.....GGYYYYYYYYYYGG.......",
      "GGG....GGYYYYYYYYYYYGG....G.",
      "GGGG.GGGGYYYYYYYYYYYGG...GG.",
      "GGGGGGGGYYYYYYYYYYYYGG.GGGG.",
      "GGYGGGGGYYYYYYYYYYYYGGGGGGGG",
      "GGYYGGGYYYYYYYYYYYYYYGGGGYGG",
      "GGYYYYGYYYYYYYYYYYYYYGGGYYGG",
      "GGYYYYYYYYYYYYYYYYYYYGYYYGGG",
      ".GYYYYYYYYYYYYYYYYYYYYYYYGGG",
      ".GYYYYYYYYYYYYYYYYYYYYYYYGG.",
      "..GYYYYYYYYYYYYYYYYYYYYYGGG.",
      "..GYYYYYYYYYYYYYYYYYYYYYGG..",
      "...GYYYYYYYYYYYYYYYYYYYGGG..",
      "....GYYYYYYYYYYYYYYYYYGGG...",
      ".....YYYYYYYYYYYYYYYYGGG....",
      "......YYYYYYYYYYYYYYGGG.....",
      ".......GYYYYYYYYYYYGG.......",
      "........GGYYYYYGGGGG........",
      "..........GGGGGGGG..........",
      "............GGG............."
    ] };

    const core = { x: 15, y: 25, rows: [
      "........F......",
      "........F......",
      "........FF.....",
      "........FF.....",
      ".......FFF.....",
      ".......FFF.....",
      ".......FFFF....",
      "......FFWFF....",
      ".....FFFWFF....",
      "....FFFWWFFF...",
      "...FFFFWWWFF...",
      "...FFFFWWWFFF..",
      "..FFFFWWWWFFFF.",
      "..FFFFWWWWFFFF.",
      ".FFFFWWWWWWWFFF",
      ".FFFFWWWWWWWWFF",
      "FFFFWWWWWWWWWFF",
      "FFFWWWWWWWWWWF.",
      ".FFWWWWWWWWWFF.",
      "..FFWWWWWWWWFF.",
      "..FFWWWWWWWFF..",
      "...FFFWWWFF....",
      "......FFF......"
    ] };

    const tongue = { x: 7, y: 2, rows: [
      ".KKK.................",
      "KKKKKK...............",
      "KKMKKKKK.............",
      "KKMMMKKKKK...........",
      "KKKMMMMKKKK..........",
      ".KKMEMMMMKKK.........",
      ".KKKEEEMMMKKK........",
      "..KKMEEEEMMKKK.......",
      "..KKMEEREEMMKK.......",
      "..KKKMERREEMKKKK.....",
      "...KKMEERREEMKKKKK...",
      "...KKKMERRREEMMKKKK..",
      "....KKMERRRREEMMMKKK.",
      "....KKMEERRRREEMMMKK.",
      "....KKKMERRRRREEMMKK.",
      ".....KKMEERRRRREMMKK.",
      ".....KKKMERRRRREMMKKK",
      "......KKMERRRRRRMMMKK",
      "......KKMMERRRRRMMMKK",
      "......KKKMERRRRRMMMKK",
      ".......KKMMMMMMMMMMKK",
      ".......KKKKKKKKKKKKKK",
      "........KKKKKKKKKKKK."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 12, y + 9, 1, 1);
    }

    function bend(part, shift, dy = 0) {
      part.rows.forEach((row, j) => {
        const dx = Math.round(shift(j, part.y + j));
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
      if (sx <= 0 || sy <= 0) return;
      const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
      const x = cx + dx + Math.round((part.x - cx) * sx);
      const y = cy + dy + Math.round((part.y - cy) * sy);
      for (let j = 0; j < h; j++) {
        const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
        for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 36;
      const phase = t * Math.PI / 18;
      const flicker = Math.sin(phase * 3);
      const split = pulse(t, 4, 11, 14, 26);
      if (split) stretch(tongue, 17, 22, .79 + .26 * split, split, Math.round(2 * split), -2);
      bend(ember, (j, row) => Math.max(0, 43 - row) * (.054 * Math.sin(phase * 2 + row * .19) + .105 * split));

      stretch(gold, 22, 48, 1, .94 + .1 * Math.sin(phase * 2), Math.round(flicker));
      stretch(core, 22, 46, 1 + .09 * flicker, .95 + .14 * flicker);
      return canvas;
    };
  })();
  SPRITES['flame'] = flame_16bit;

  // ---------- confetti：紙吹雪（効果 / batch:1881） ----------
  const confetti_16bit = (() => {
    // 紙吹雪　12fps・84コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 76;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#28172b", M: "#7e1933", E: "#be1833", R: "#f53a49",
      P: "#ff837f", J: "#a84e29", O: "#cf722e", G: "#ffbd32",
      Y: "#fff38b", V: "#144832", N: "#1a7c42", U: "#45b547",
      L: "#aced55", Q: "#104566", Z: "#108398", X: "#24ccb8",
      z: "#97ffde", a: "#192d61", b: "#2453aa", c: "#198fe5",
      d: "#5bd4ff", f: "#4a2363", g: "#743eaa", h: "#975bec",
      i: "#cfabff"
    };

    const strip0 = { x: -4, y: -5, rows: [
      "..KKKKK..",
      ".KEEEEEK.",
      "KMPPPREMK",
      "KMPPPREMK",
      "KMRRRREMK",
      "KMRRRREMK",
      "KMRREEEMK",
      "KMEEEPPMK",
      "KMEEEEEMK",
      ".KMMMMMK.",
      "..KKKKK.."
    ] };

    const strip1 = { x: -4, y: -5, rows: [
      "..KKKKK..",
      ".KOOOOOK.",
      "KJYYYGOJK",
      "KJYYYGOJK",
      "KJGGGGOJK",
      "KJGGGGOJK",
      "KJGGOOOJK",
      "KJOOOYYJK",
      "KJOOOOOJK",
      ".KJJJJJK.",
      "..KKKKK.."
    ] };

    const strip2 = { x: -4, y: -5, rows: [
      "..KKKKK..",
      ".KbbbbbK.",
      "KadddcbaK",
      "KadddcbaK",
      "KaccccbaK",
      "KaccccbaK",
      "KaccbbbaK",
      "KabbbddaK",
      "KabbbbbaK",
      ".KaaaaaK.",
      "..KKKKK.."
    ] };

    const strip3 = { x: -4, y: -5, rows: [
      "..KKKKK..",
      ".KNNNNNK.",
      "KVLLLUNVK",
      "KVLLLUNVK",
      "KVUUUUNVK",
      "KVUUUUNVK",
      "KVUUNNNVK",
      "KVNNNLLVK",
      "KVNNNNNVK",
      ".KVVVVVK.",
      "..KKKKK.."
    ] };

    const strip4 = { x: -4, y: -5, rows: [
      "..KKKKK..",
      ".KgggggK.",
      "KfiiihgfK",
      "KfiiihgfK",
      "KfhhhhgfK",
      "KfhhhhgfK",
      "KfhhgggfK",
      "KfgggiifK",
      "KfgggggfK",
      ".KfffffK.",
      "..KKKKK.."
    ] };

    const strip5 = { x: -4, y: -5, rows: [
      "..KKKKK..",
      ".KZZZZZK.",
      "KQzzzXZQK",
      "KQzzzXZQK",
      "KQXXXXZQK",
      "KQXXXXZQK",
      "KQXXZZZQK",
      "KQZZZzzQK",
      "KQZZZZZQK",
      ".KQQQQQK.",
      "..KKKKK.."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 38, y + 38, 1, 1);
    }



    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 84;
      const pieces = [strip0, strip1, strip2, strip3, strip4, strip5];
      for (let i = 0; i < 20; i++) {
        const lane = i % 5;
        const period = lane % 2 ? 42 : 84;
        const offset = [6, 10, 17, 4, 11][lane];
        const h = (t + offset + Math.floor(i / 5) * period / 4) % period;
        const u = h / period;
        const a = Math.PI * 2 * u;
        const spin = a * (i % 3 + 1) + i * 2;
        const x = -21 + Math.round(lane * 10.5 + 2.4 * Math.sin(a + 2 * i));
        const y = -26 + Math.round(52 * u);
        const size = Math.min(1, u * 12, (1 - u) * 12);
        if (size < .35) continue;
        const part = pieces[i % 6];
        const w = (.38 + .51 * Math.abs(Math.cos(spin))) * size;
        const hScale = (.53 + .23 * Math.abs(Math.sin(spin))) * size;
        const slope = .67 * Math.sin(spin * 2);
        const rx = Math.max(1, Math.round(w * 4));
        const ry = Math.max(2, Math.round(hScale * 5));
        for (let j = -ry; j <= ry; j++) {
          const row = part.rows[5 + Math.round(j * 5 / ry)];
          for (let k = -rx; k <= rx; k++) {
            const color = row[4 + Math.round(k * 4 / rx)];
            dot(x + k + Math.round(j * slope), y + j, color);
          }
        }
      }
      return canvas;
    };
  })();
  SPRITES['confetti'] = confetti_16bit;

  // ---------- coinpurse：がま口財布（生活用品 / batch:1191） ----------
  const coinpurse_16bit = (() => {
    // がま口財布　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 72;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#21172c", D: "#35314b", B: "#515778", S: "#778bb2",
      A: "#abc2df", C: "#daefff", W: "#fffef9", M: "#7b1133",
      E: "#b71332", R: "#f33246", P: "#ff7881"
    };

    const purse = { x: -2, y: 10, rows: [
      ".................KKKKKKKKKK...........................",
      "...............KKKKKKKKKKKKKKKKKKKKK..................",
      ".............KKKKKMMMMMMMMKKKKKKKKKKKK................",
      "...........KKKKKMMMMMMMMMMMMMMMMMMMKKKKK..............",
      "..........KKKKMMMMMMEEEEEEEEEEMMMMMMMKKKKK............",
      ".........KKKMMMEEEEEEEEEEEEEEEEEEEEEEEMKKKKK..........",
      ".........KKMEEEEEERRRRRRRRRREEEEEEEEEEEMMKKKK.........",
      "........KKKEEERRRRRRRRRRRRRRRRRRRRRRRREEMMMKKK........",
      "........KKMERRRRRRRRRRRRPPPPPPPPRRRRRRREEMMMKK........",
      ".......KKKERRRRRRPPPPPPPEEEEPPPPPPPPRRRREEMMKKK.......",
      ".......KKMERRRRPPPWWWEEEEEEEPPPPPPPPPPRRREEMMKKK......",
      "......KKKERRRRPPWWWWWEEEEEEEPPPPPPPPPPPERREEMMKKK.....",
      "......KKMERRPPWWWWWPPEEEEEEPPPPPPPPPPPPEEMREEMMKK.....",
      ".....KKKERPPEPWWWPPPPPEEEEEPPPPPPPPPPPEEEEMREEMKKK....",
      "....KKKEEPPPEEPPPPPPPPPEEEERRRPPPPPPPPEEEEMMREEMKKK...",
      "....KKMERPPPEEPPPPPPPPPREEERRRRRRRRRREEEEEEMMMEMMKK...",
      "...KKKEERPPPEEEPPPPPRRRREERRRRRRRRRRREEEEEEMMMMEMKKK..",
      "..KKKMERPPPPEEEEPPRRRRRRRERRRRRRRRRREEEEEEEEMMMMMMKK..",
      "..KKMEERPPPPEEEEPRRRRRRRRRRRRRRRRRRREEEEEREEMMMEMMKK..",
      ".KKKMERRPPPPEEEEERRRRRRRRRRRRRRRRRREEEERRREEMMMEEMKKK.",
      ".KKMEERRPPPEEEEEEERRRRRRRRRRRRRRRRREEERRRRREMMREEMMKK.",
      ".KKMERRRPPPEEPPREERRRRRRRRRRRRRRRREEERRRRRREMMRREEMKK.",
      ".KKMERRPPPPEEPRRRRERRRRRRRRRRRRRRRERRRRRRRRRMERREEMKK.",
      ".KKMERRPWWWEPRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREERREEMKK.",
      ".KKMERRPWWWERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRERREEEKK.",
      "KKKMERRRWWWRRRRRPPPPRRRRRRRRRRRRRRRRRRRRRRRRRERRREEKKK",
      "KKMMEERRWWWRRRRRPPPPRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMKK",
      "KKMMEERRRERRRRRRPPPPRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMKK",
      "KKMMEERRRERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMMKK",
      "KKMMEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEMMKK",
      "KKMMEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEMKKK",
      "KKKMMERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEMKK.",
      ".KKMMEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEMMKK.",
      ".KKKMMEEERRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRRREEEEEMKKK.",
      "..KKMMMEEERRRRRRRMRRRRRRRRRRRRRRRRRRRRRRRREEEEEEMMKK..",
      "..KKKMMEEEEERRRMMMRRRRREEEEEEEERRRRRRMREEEEEEEMMMKKK..",
      "...KKMMMEEEEEEMMMEEEEEEEEEEEEEEEEEEEMMMEEEEEEMMMMKK...",
      "...KKKMMMMMEMMMMMEEEEEEEEEEEEEEEEEEEMMMMMEEEMMMMKKK...",
      "....KKKKMMMMMMMMEEEEEEEEEMMMMMMMMMMMMMMMMMMMMMKKKK....",
      ".....KKKKKMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMMKKKKK.....",
      ".......KKKKKKMMMMMMMMMMMMMMKKKKKKKKMMMMMMMKKKKK.......",
      ".........KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.........",
      "............KKKKKKKKKKKKKKKK......KKKKKKKKK..........."
    ] };

    const inside = { x: 8, y: 7, rows: [
      ".............DDDDDDD.............",
      ".......DDDDDDDDDDDDDDDDDDD.......",
      ".....DDDDDDDDKKKKKKKDDDDDDDD.....",
      "...DDDDDKKKKKKKKKKKKKKKKKDDDDD...",
      "..DDDDKKKKKKKKKKKKKKKKKKKKKDDDD..",
      ".DDDKKKKKKKKKKKKKKKKKKKKKKKKKDDD.",
      "DDDDKKKKKKKKKKKKKKKKKKKKKKKKKDDDD",
      "DDDKKKKKKKKKKKKKKKKKKKKKKKKKKKDDD",
      "DDDDKKKKKKKKKKKKKKKKKKKKKKKKKDDDD",
      ".DDDKKKKKKKKKKKKKKKKKKKKKKKKKDDD.",
      "..DDDDKKKKKKKKKKKKKKKKKKKKKDDDD..",
      "...DDDDDKKKKKKKKKKKKKKKKKDDDDD...",
      ".....DDDDDDDDKKKKKKKDDDDDDDD.....",
      ".......DDDDDDDDDDDDDDDDDDD.......",
      ".............DDDDDDD............."
    ] };

    const back = { x: 4, y: 7, rows: [
      "...........KKKKKKKKKKKKKKKKKKKK...........",
      ".........KKBBBBBBBBBBBBBBBBBBBBKK.........",
      "........KBBBWWAACCCCCCCCCCCCAAABBK........",
      "......KKBBAWWWAACCCCCCCCCCCCAAAAABKK......",
      ".....KBBAWWWWAAAAAAAAAAAAAAAAAAAAABBK.....",
      "....KBAAWWWWBBBBBBBBBBBBBBBBBAAAAAAABK....",
      "....KAAAWWBKKKKKKKKKKKKKKKKKKBAAAAAAAK....",
      "...KBAAAABK..................KBBAAAAABK...",
      "...KAAAABK....................KKBAAAAAK...",
      "..KBAAABK.......................KBAAAABK..",
      "..KAAAABK.......................KBAAAABK..",
      ".KBAAABK.........................KBAAABBK.",
      ".KAABBBK.........................KBAAAABK.",
      "KBBBBBK...........................KBAAABBK",
      ".KKBBBK...........................KBBBBBBK",
      "...KKK.............................KBBBBK.",
      "...................................KBBKK..",
      "....................................KK...."
    ] };

    const lock = { x: -6, y: -6, rows: [
      "....KKKK.....",
      "...KCCCSKK...",
      "..KCWCCCSSK..",
      ".KCWWWCCCSSK.",
      "KCWWWWWCCCSSK",
      "KCCWWWCCCCSSK",
      "KCCCWCCCCCSSK",
      "KBCCCCCCCSSBK",
      ".KBCCCCCSSBK.",
      ".KBBCCCSBBBK.",
      "..KBBBBBBBK..",
      "...KKBBBKK...",
      ".....KKK....."
    ] };

    const rim = { x: 3, y: 9, rows: [
      "...........KKKKKKKKKKKKKKKKKKKKK............",
      ".........KKBBBBBBBBBBBBBBBBBBBBBKK..........",
      "........KBBWWWWWWWWWWWWWWWWWAAAABBKK........",
      "......KKBBAWWWWWWWWWWWWWWWWWAAAAAABBKK......",
      ".....KBBBACCAAAAAAAAAAAAAAAAAAAAAAABBBK.....",
      "....KBBAACCCAAAAAAAAAAAAAAAAAAAAAAAAABBK....",
      "....KBAACCCABBBBBBBBBBBBBBBBBBBAAAAAAABK....",
      "...KBBAACCBBBKKKKKKKKKKKKKKKKKBBBAAAAABBK...",
      "...KBAACCCBKK.................KBBBAAAAABK...",
      "...KBACCCKK....................KKBAAAAABBK..",
      "..KCCCCCBK.......................KBAAACCCK..",
      ".KWWWCCBK........................KBBAWWWCCK.",
      "KBWWWCCBK.........................KBBWWWCCBK",
      "KBWWWCCBK.........................KBBWWWCCBK",
      "KBBCCCBBK..........................KBBCCCBBK",
      ".KBBBBBK...........................KBBBBBBK.",
      "..KBBBBK............................KBBBBK..",
      "...KKKK..............................KKKK..."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 11, y + 12, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function stretch(part, cx, cy, sx, sy, dx = 0, dy = 0) {
      if (sx <= 0 || sy <= 0) return;
      const w = Math.round(part.rows[0].length * sx), h = Math.round(part.rows.length * sy);
      const x = cx + dx + Math.round((part.x - cx) * sx);
      const y = cy + dy + Math.round((part.y - cy) * sy);
      for (let j = 0; j < h; j++) {
        const row = part.rows[Math.round(j * (part.rows.length - 1) / Math.max(1, h - 1))];
        for (let i = 0; i < w; i++) dot(x + i, y + j, row[Math.round(i * (row.length - 1) / Math.max(1, w - 1))]);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      const opening = pulse(t, 6, 19, 24, 29);
      const gap = Math.round(5 * opening);
      const move = Math.round(4 * opening);
      paint(purse);
      stretch(back, 24, 22, 1, 1 + opening * .31);
      if (opening > .1) stretch(inside, 24, 14, 1, opening);
      paint(lock, 29 + move, 6 - gap);
      stretch(rim, 25, 23, 1, 1 - .35 * opening);
      paint(lock, 19 - move, 6 + gap);
      return canvas;
    };
  })();
  SPRITES['coinpurse'] = coinpurse_16bit;

  // ---------- diamond：ダイヤモンド（素材 / batch:1141） ----------
  const diamond_16bit = (() => {
    // ダイヤモンド　12fps・48コマ
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 73;
    const ctx = canvas.getContext("2d");
    const palette = {
      K: "#181534", C: "#d9fffc", W: "#fffefd", b: "#1545a1",
      c: "#168bea", d: "#4bd7ff", n: "#acf7ff"
    };

    const gem = { x: -2, y: -2, rows: [
      ".............KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK.............",
      "............KKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKKK............",
      "...........KKKbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbKKK...........",
      "..........KKKbnCCCCCCCCCCCCCCCCCCCCCCCCCCCCbbKKK..........",
      ".........KKKbnnndddddddddWWWWWWWWCCCCccccccdbbKKK.........",
      ".........KKbnnnndbbbbbddWWWWWWWWCCCCCccccccCdbbKK.........",
      "........KKKbnnncnbbbbdddWWWWWWWCCCCCCCcccccCCdbKKK........",
      ".......KKKbnnnccnbbbbddWWWWWWCCCCCCCCCnccccCCCcbKKK.......",
      "......KKKbnnncccnbbbdddWWWWWCCCCCCCCCCCcccccCCCcbKKK......",
      ".....KKKbnnnccccnbbbddWWWWWCCCCCCCCCCCCnccccCCCCcbKKK.....",
      "....KKKbbnnnccccnbbdddWWWWWCCCCCCCCCCCCCncccCCCCCbbKKK....",
      "...KKKbbnnnccccnnbbddWWWWWCCCCCCCCCCCCCCncccCCCCCdbbKKK...",
      "...KKbbnnncccccnnbddCWWWWWCCCCCCCCCCCCCCCnccCCCCCCdbbKK...",
      "..KKKbnnnccccccnnnddWWWWWCCCCCCCCCCCCCCCCnnccCCCCCCcbKKK..",
      ".KKKbdnncccccccnnndCCCCCCCCCCCCCCCCCCCCCCCnccCCCCCCCcbKKK.",
      "KKKbdnWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWcbKKK",
      "KKbdnnWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWWCWWWWWWWWWdcbKK",
      "KKKbcCCCCCCCccccWCWWWWWWnnnnndcddddddddddccCbbbbbbbbbbbKKK",
      ".KKKbcCCCCCCddddCWnWWWWWnnnnCCcdddddddddccCbcnnnnncccbKKK.",
      "..KKbbcCCCCCCdddcWCWWWWnnnndddddddddddddccCbcnnnncccbbKK..",
      "..KKKbccCCCCCdddcCWnWWWnnnnddddddddddddccCbcnnnncccbbKKK..",
      "...KKKbccCCCCddddcWnWWWnnnnddddddddddddccCbcnnncccbbKKK...",
      "....KKKbccCCCCdddcCWnWnnnnCCddddddddddccCbcnnncccbbKKK....",
      ".....KKKbcCCCCdddccWnWnnnnCCddddddddddccCbcnncccbbKKK.....",
      "......KKKbcCCCdddccWCnnnnCCCdddddddddccCbcnncccbbbKK......",
      ".......KKbbcCCddddccWnnnnCCCdddddddddccCbcncccbbbKKK......",
      ".......KKKbccCCcddccWnnnCCCCddddddddcccCcncccbbbKKK.......",
      "........KKKbccCccdccCWnnCCCCddddddddccCbcccccbbKKK........",
      ".........KKKbccccccccWnCCCCCCdcddddcccCcccccbbbKK.........",
      "..........KKKbcccccccCWCCCCCCdcddddccCbccccbbbKKK.........",
      "...........KKbbcccccccWCCCCCCdcdddcccCccccbbbKKK..........",
      "...........KKKbbccccccWCCCCCCCcdddccCbcccbbbKKK...........",
      "............KKKbcccccccWCCCCCccddcccCcccbbbKKK............",
      ".............KKKbccccccWCCCCCccddccCbccbbbbKK.............",
      "..............KKKbccccccWCCCCccdcccCccbbbbKKK.............",
      "...............KKKbcccccWCCCCcccccCbcbbbbKKK..............",
      "................KKbbccccWCCCCcccccCbbbbbKKK...............",
      "................KKKbbccccWCCCcccccCbbbbKKK................",
      ".................KKKbccccWCCCccccCbbbbbKK.................",
      "..................KKKbccccWCCccccCbbbbKKK.................",
      "...................KKKbcccWCCcccCbbbbKKK..................",
      "....................KKbbcccWCcccCbbbKKK...................",
      "....................KKKbbccWCccCbbbbKK....................",
      ".....................KKKbbccCccCbbbKKK....................",
      "......................KKKbccCcCbbbKKK.....................",
      ".......................KKKbcccCbbKKK......................",
      "........................KKKbccbbKKK.......................",
      ".........................KKbbcbbKK........................",
      ".........................KKKbbbKKK........................",
      "..........................KKKbKKK.........................",
      "...........................KKKKK..........................",
      "............................KKK..........................."
    ] };

    const left = { x: 3, y: 2, rows: [
      "...........W....",
      "..........WW....",
      ".........WWW....",
      "........WWW.....",
      ".......WWWW.....",
      "......WWWWW.....",
      "......WWWWW.....",
      ".....WWWWWW.....",
      "....WWWWWWW.....",
      "...WWWWWWW......",
      "..WWWWWWWW......",
      ".WWWWWWWWW......",
      "WWWWW...........",
      ".WWWWWWWWCC.....",
      "..WWWWWWWCC.....",
      "...WWWWWWWCC....",
      "....WWWWWWCC....",
      ".....WWWWWCC....",
      ".....CWWWWWCC...",
      "......CWWWWCC...",
      ".......CWWWCC...",
      "........CWWCCC..",
      ".........CWWCC..",
      "..........CWCC..",
      "...........CCC..",
      "............CCC.",
      "............CCC.",
      ".............CC.",
      "..............CC",
      "...............C"
    ] };

    const center = { x: 15, y: 2, rows: [
      ".........WWWWWWWWWW.......",
      "........WWWWWWWWWWWW......",
      "........WWWWWWWWWWWW......",
      ".......WWWWWWWWWWWWWW.....",
      "......WWWWWWWWWWWWWWW.....",
      "......WWWWWWWWWWWWWWWW....",
      ".....WWWWWWWWWWWWWWWWW....",
      ".....WWWWWWWWWWWWWWWWWW...",
      "....WWWWWWWWWWWWWWWWWWW...",
      "...WWWWWWWWWWWWWWWWWWWWW..",
      "...WWWWWWWWWWWWWWWWWWWWW..",
      "..WWWWWWWWWWWWWWWWWWWWWWW.",
      "..........................",
      "CWWWWWWWWWWWCnnnnnnnnnnnnn",
      "CCWWWWWWWWWWCnnnnnnnnnnnn.",
      ".CWWWWWWWWWCCnnnnnnnnnnnn.",
      ".CCWWWWWWWWCCnnnnnnnnnnn..",
      "..CWWWWWWWWCCnnnnnnnnnnn..",
      "..CCWWWWWWCCCnnnnnnnnnn...",
      "...CWWWWWWCCCnnnnnnnnnn...",
      "...CCWWWWWCCCnnnnnnnnn....",
      "....CWWWWCCCCnnnnnnnnn....",
      "....CCWWWCCCCnnnnnnnn.....",
      ".....CWWWCCCCnnnnnnnn.....",
      ".....CCWCCCCCnnnnnnn......",
      "......CWCCCCCnnnnnn.......",
      "......CCCCCCCnnnnnn.......",
      "......CCCCCCCnnnnn........",
      ".......CCCCCCnnnnn........",
      ".......CCCCCCnnnn.........",
      "........CCCCCnnnn.........",
      "........CCCCCnnn..........",
      ".........CCC.nnn..........",
      ".........CCC.nn...........",
      "..........CC.nn...........",
      "..........CC.n............",
      "...........C..............",
      "...........C.............."
    ] };

    const right = { x: 32, y: 2, rows: [
      ".........W..........",
      ".........WW.........",
      ".........WWW........",
      "..........WWW.......",
      "..........WWWW......",
      "..........WWWWW.....",
      "..........WWWWW.....",
      "..........WWWWWW....",
      "..........WWWWWWW...",
      "...........WWWWWWW..",
      "...........WWWWWWWW.",
      "...........WWWWWWWWW",
      "....................",
      "..........WWWWWWWWCC",
      "..........WWWWWWWCC.",
      ".........WWWWWWWCC..",
      ".........WWWWWWCCC..",
      "........CWWWWWCCC...",
      "........WWWWWCCC....",
      ".......CWWWWCCC.....",
      ".......WWWWCCC......",
      ".......WWWCCC.......",
      "......CWWCCCC.......",
      "......WWCCCC........",
      ".....CWCCCC.........",
      ".....CCCCC..........",
      "....CCCCC...........",
      "....CCCC............",
      "...CCCCC............",
      "...CCCC.............",
      "...CCC..............",
      "..CCC...............",
      "..CC................",
      ".CC.................",
      ".CC.................",
      "CC..................",
      "C..................."
    ] };

    function dot(x, y, color) {
      if (color === ".") return;
      ctx.fillStyle = palette[color];
      ctx.fillRect(x + 10, y + 13, 1, 1);
    }

    function paint(part, dx = 0, dy = 0) {
      part.rows.forEach((row, j) => {
        for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
      });
    }

    function shine(x, y, radius, color = "W") {
      for (let i = -radius; i <= radius; i++) {
        dot(x + i, y, color);
        dot(x, y + i, color);
      }
    }

    function disk(x, y, radius, color) {
      for (let j = -radius; j <= radius; j++) {
        const span = Math.floor(Math.sqrt(radius * radius + radius / 2 - j * j));
        for (let i = -span; i <= span; i++) dot(x + i, y + j, color);
      }
    }

    function pulse(t, start, peak, release, end) {
      return Math.max(0, Math.min(1, (t - start) / (peak - start), (end - t) / (end - release)));
    }

    return function(frame = 0) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const t = frame % 48;
      paint(gem);
      [left, center, right].forEach((facet, i) => {
        const light = pulse(t, 3 + i * 6, 8 + i * 6, 9 + i * 6, 14 + i * 6);
        if (!light) return;
        facet.rows.forEach((row, j) => {
          if (j > light * facet.rows.length) return;
          for (let k = 0; k < row.length; k++) dot(facet.x + k, facet.y + j, row[k]);
        });
      });
      const gleam = pulse(t, 26, 31, 32, 39);
      if (gleam) {
        const r = Math.round(5 * gleam);
        shine(12, 8, r);
        if (r >= 3) disk(12, 8, 2, "W");
      }
      return canvas;
    };
  })();
  SPRITES['diamond'] = diamond_16bit;

  window.PIXEL_SPRITES = SPRITES;
})();
