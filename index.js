document.addEventListener('DOMContentLoaded', () => {
    // 加入購物車
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const card = button.closest('.product-card');
            const item = {
                id: Date.now(),
                name: card.querySelector('h3').innerText,
                price: parseInt(card.querySelector('.price').innerText.replace('$', '').replace(',', '')),
                img: card.querySelector('img').src
            };
            let cart = JSON.parse(localStorage.getItem('auraCart')) || [];
            cart.push(item);
            localStorage.setItem('auraCart', JSON.stringify(cart));
            alert('已加入購物車');
        });
    });

    // 隨機搭配：精準抓取各類別圖片
    const genBtn = document.getElementById('generateOutfitBtn');
    genBtn.addEventListener('click', () => {
        const tops = Array.from(document.querySelectorAll('.product-card[data-category="top"] img')).map(img => img.src);
        const bottoms = Array.from(document.querySelectorAll('.product-card[data-category="bottom"] img')).map(img => img.src);
        const outers = Array.from(document.querySelectorAll('.product-card[data-category="outer"] img')).map(img => img.src);

        if (tops.length) document.getElementById('outfitTop').src = tops[Math.floor(Math.random() * tops.length)];
        if (bottoms.length) document.getElementById('outfitBottom').src = bottoms[Math.floor(Math.random() * bottoms.length)];
        if (outers.length) document.getElementById('outfitOuter').src = outers[Math.floor(Math.random() * outers.length)];
    });
});