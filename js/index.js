document.querySelectorAll('.cat-itens').forEach(tab => {
    tab.addEventListener('click', () => {
        
        document.querySelectorAll('.cat-itens').forEach(t => t.classList.remove('active'));
        
       
        tab.classList.add('active');

       
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });

        
        const targetId = tab.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
    });
});