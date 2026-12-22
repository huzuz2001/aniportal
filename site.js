/* Static GitHub Pages site: previews stay entirely in the browser. */
(() => {
  const controls = document.querySelector('.preview-controls');
  if (!controls) return;
  const image = document.getElementById('explorer-image');
  const content = {
    releases: {
      image: 'assets/releases.png',
      alt: 'マンガ・ラノベの発売日を確認できる新刊画面',
      label: 'マンガ・ラノベの新刊',
      title: ['次に読む一冊、', 'もう決めた？'],
      body: '楽しみにしていた続巻も、気になる新しい作品も。今日・明日・月ごとに、マンガやラノベの発売日をチェックできます。',
      detail: '電子書籍と紙書籍の発売日を、それぞれ確認できます。'
    },
    anime: {
      image: 'assets/anime.png',
      alt: '今期のアニメとウォッチリストを確認するアニメ一覧画面',
      label: 'アニメ一覧・ウォッチリスト',
      title: ['観たい気持ちを、', 'リストに残そう。'],
      body: '今期、何を観る？ 気になる作品はウォッチリストへ。「見たい」「視聴中」「視聴済み」で整理すると、自分のアニメライフがひと目でわかります。',
      detail: '作品との出会いから、観終わったあとの記録まで。'
    },
    videos: {
      image: 'assets/videos.png',
      alt: 'アニメやゲームなどの公式動画が並ぶ動画画面',
      label: '公式の動画',
      title: ['気になったら、', '映像でもう少し。'],
      body: 'ニュースで知った作品の予告映像や、新しい発表の動画。アニメ・ゲームなどの公式動画から、次に楽しみたい作品を見つけましょう。',
      detail: '動画の視聴は、YouTubeでお楽しみいただけます。'
    }
  };
  controls.hidden = false;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-preview]');
    if (!button || !controls.contains(button)) return;
    const item = content[button.dataset.preview];
    if (!item) return;
    controls.querySelectorAll('button').forEach(el => {
      el.setAttribute('aria-pressed', String(el === button));
    });
    image.src = item.image;
    image.alt = item.alt;
    document.getElementById('preview-open').href = item.image;
    document.getElementById('preview-label').textContent = item.label;
    const title = document.getElementById('preview-title');
    title.replaceChildren(document.createTextNode(item.title[0]), document.createElement('br'), document.createTextNode(item.title[1]));
    document.getElementById('preview-body').textContent = item.body;
    document.getElementById('preview-detail').textContent = item.detail;
  });
})();
