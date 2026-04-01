// Obsah souboru helper.js
(function() {
    const id = 'muj-p-123';
    // Pokud už panel existuje, nejdřív ho smažeme (aby se mohl aktualizovat)
    const existujici = document.getElementById(id);
    if (existujici) existujici.remove();

    const p = document.createElement('div');
    p.id = id;
    p.style.cssText = 'position:fixed;top:20px;right:20px;width:180px;z-index:999999;background:#222;color:white;border:2px solid #ed1c24;border-radius:8px;padding:10px;font-family:sans-serif;box-shadow:0 10px 20px rgba(0,0,0,0.5)';
    
    const h = document.createElement('div');
    h.style.cssText = 'display:flex;justify-content:space-between;margin-bottom:10px;border-bottom:1px solid #444;padding-bottom:5px';
    h.innerHTML = '<b style="color:#ed1c24;font-size:12px">CHAT HELPER (Cloud)</b><span id="c-p-x" style="cursor:pointer;font-weight:bold">&times;</span>';
    p.appendChild(h);

    const v = ['Ahoj!', 'Jak se máš?', 'Dáš pivo?', 'Půjdeš na pivo?', 'Aktualizováno z GitHubu!'];
    
    v.forEach(t => {
        const b = document.createElement('button');
        b.innerText = t;
        b.style.cssText = 'width:100%;margin-bottom:5px;padding:8px;background:#444;color:white;border:none;border-radius:4px;cursor:pointer;text-align:left';
        b.onclick = () => {
            const ed = document.querySelector('.ProseMirror');
            if (ed) {
                ed.focus();
                ed.innerHTML = `<p>${t}</p>`;
                ed.dispatchEvent(new Event('input', { bubbles: true }));
                ed.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter' }));
            } else {
                alert('Políčko chatu nenalezeno!');
            }
        };
        p.appendChild(b);
    });

    document.body.appendChild(p);
    document.getElementById('c-p-x').onclick = () => p.remove();
    
    console.log("Chat Helper byl úspěšně načten z externího zdroje.");
})();
