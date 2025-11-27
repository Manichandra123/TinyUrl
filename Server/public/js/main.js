(function(){
  const form = document.getElementById('shortenForm');
  const longUrlInput = document.getElementById('longUrl');
  const resultDiv = document.getElementById('result');
  const linksList = document.getElementById('linksList');
  const empty = document.getElementById('empty');

  // Adjust endpoints to match your backend if different:
  const CREATE_ENDPOINT = '/api/shorten'; // POST { longUrl } -> { shortUrl, longUrl, code }
  const LIST_ENDPOINT = '/api/urls';     // GET -> [{ longUrl, shortUrl, code }, ...]

  function showResult(message, success=true){
    resultDiv.textContent = message;
    resultDiv.style.color = success ? 'var(--accent)' : 'salmon';
    setTimeout(()=> resultDiv.textContent = '', 4000);
  }

  async function fetchList(){
    try{
      const res = await fetch(LIST_ENDPOINT);
      if(!res.ok) return;
      const data = await res.json();
      renderList(Array.isArray(data) ? data : []);
    }catch(e){
      // silent fail — backend might not expose a list
    }
  }

  function renderList(items){
    linksList.innerHTML = '';
    if(!items.length){
      empty.style.display = 'block';
      return;
    }
    empty.style.display = 'none';
    items.slice(0,50).forEach(item=>{
      const li = document.createElement('li');

      const left = document.createElement('div');
      left.className = 'link-left';
      const original = document.createElement('span');
      original.className = 'original';
      original.title = item.longUrl || item.url || '';
      original.textContent = item.longUrl || item.url || '';
      const short = document.createElement('span');
      short.className = 'short';
      // prefer shortUrl or build from code
      short.textContent = item.shortUrl || (item.code ? `${location.origin}/${item.code}` : '');

      left.appendChild(original);
      left.appendChild(short);

      const actions = document.createElement('div');
      actions.className = 'actions';

      const copyBtn = document.createElement('button');
      copyBtn.className = 'btn copy';
      copyBtn.textContent = 'Copy';
      copyBtn.addEventListener('click', async () => {
        try{
          await navigator.clipboard.writeText(short.textContent);
          copyBtn.textContent = 'Copied';
          setTimeout(()=> copyBtn.textContent = 'Copy', 1500);
        }catch(e){
          showResult('Copy failed', false);
        }
      });

      const openBtn = document.createElement('a');
      openBtn.className = 'btn';
      openBtn.textContent = 'Open';
      openBtn.href = short.textContent;
      openBtn.target = '_blank';
      openBtn.rel = 'noopener noreferrer';

      actions.appendChild(copyBtn);
      actions.appendChild(openBtn);

      li.appendChild(left);
      li.appendChild(actions);
      linksList.appendChild(li);
    });
  }

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const longUrl = longUrlInput.value.trim();
    if(!longUrl) return showResult('Enter a valid URL', false);

    const btn = document.getElementById('shortenBtn');
    btn.disabled = true;
    const prevText = btn.textContent;
    btn.textContent = 'Shortening...';

    try{
      const res = await fetch(CREATE_ENDPOINT, {
        method: 'POST',
        headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ longUrl })
      });
      const data = await res.json();
      if(!res.ok) {
        showResult(data.message || 'Failed to shorten', false);
      } else {
        const short = data.shortUrl || (data.code ? `${location.origin}/${data.code}` : '');
        showResult('Short URL: ' + short, true);
        // update list (optimistic)
        fetchList();
      }
    }catch(err){
      showResult('Network error', false);
    }finally{
      btn.disabled = false;
      btn.textContent = prevText;
      longUrlInput.value = '';
    }
  });

  // initial load
  fetchList();
})();