// Renders the game cards from games.json.
// For each game, fill in:
//   itchUrl      - the game's itch.io page (where people buy it)
//   itchEmbedId  - the number from itch.io's "Embed game" widget (optional)
//   previewUrl   - a free browser build to play here, e.g. "play/my-game/" (optional)
//   cover        - an image path in this folder, e.g. "img/my-game.png" (optional)
fetch('games.json')
  .then(r => r.json())
  .then(games => {
    const list = document.getElementById('game-list');
    for (const g of games) {
      const card = document.createElement('article');
      card.className = 'card';
      if (g.cover) {
        const img = document.createElement('img');
        img.src = g.cover; img.alt = g.title;
        card.appendChild(img);
      }
      const body = document.createElement('div');
      body.className = 'body';
      const h = document.createElement('h3'); h.textContent = g.title; body.appendChild(h);
      const p = document.createElement('p'); p.textContent = g.summary || ''; body.appendChild(p);
      if (g.itchEmbedId) {
        const f = document.createElement('iframe');
        f.src = 'https://itch.io/embed/' + encodeURIComponent(g.itchEmbedId);
        f.title = g.title + ' on itch.io';
        f.loading = 'lazy';
        body.appendChild(f);
      }
      const actions = document.createElement('div'); actions.className = 'actions';
      if (g.previewUrl) {
        const a = document.createElement('a'); a.className = 'btn secondary';
        a.href = g.previewUrl; a.textContent = 'Play preview';
        actions.appendChild(a);
      }
      if (g.itchUrl) {
        const a = document.createElement('a'); a.className = 'btn';
        a.href = g.itchUrl; a.textContent = 'Get it on itch.io';
        actions.appendChild(a);
      }
      body.appendChild(actions);
      card.appendChild(body);
      list.appendChild(card);
    }
  })
  .catch(() => {
    document.getElementById('game-list').textContent = 'Games could not load.';
  });
