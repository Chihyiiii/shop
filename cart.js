document.addEventListener('DOMContentLoaded', () => {
    const list = document.getElementById('cartItemsList');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('finalTotal');

    function render() {
        let cart = JSON.parse(localStorage.getItem('auraCart')) || [];
        list.innerHTML = cart.length ? '' : '<p>購物車目前沒有商品</p>';
        
        let subtotal = 0;
        cart.forEach((item, index) => {
            subtotal += item.price;
            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <img src="${item.img}">
                <div style="flex:1"><h3>${item.name}</h3><p>$${item.price.toLocaleString()}</p></div>
                <button onclick="del(${index})" style="color:red; background:none; border:none; cursor:pointer;">移除</button>
            `;
            list.appendChild(div);
        });
        subtotalEl.innerText = `$${subtotal.toLocaleString()}`;
        totalEl.innerText = `$${(subtotal > 0 ? subtotal + 60 : 0).toLocaleString()}`;
    }

    window.del = (idx) => {
        let cart = JSON.parse(localStorage.getItem('auraCart'));
        cart.splice(idx, 1);
        localStorage.setItem('auraCart', JSON.stringify(cart));
        render();
    };
    render();
});