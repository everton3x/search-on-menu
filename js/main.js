function filterMenuItems(strSearch){
    let i = 0;
    let items = document.querySelectorAll('#menu > a');
    if(items.length == 0) return;
    items.forEach(function(item){
        if(item.textContent.toLowerCase().includes(strSearch.toLowerCase())){
            item.classList.add('filtered');
            item.classList.remove('disabled');
            if(i == 0){
                item.dataset.selected=true;
                item.classList.add('active');
            }
            i++;
        }else{
            item.classList.remove('filtered');
            item.classList.remove('active');
            item.classList.add('disabled');
            item.removeAttribute('data-selected');
        }
    });
}

// Define F3 como tecla de atalho para o campo de pesquisa do menu.
document.addEventListener('keydown', function(event){
    if(event.key == 'F3' && event.altKey == false && event.ctrlKey == false && event.metaKey == false && event.shiftKey == false) {
        event.preventDefault();
        event.stopPropagation();
        document.getElementById('search-input').focus();
    }
});

// Registra um ouvinte para o evento input do campo de pesquisa.
// O evento input é diparado sempre que o usuário digita algo no campo de pesquisa.
document.getElementById('search-input').addEventListener('input', function(event){
    document.getElementById('search-icon').classList.add('spinner');// Muda o ícone do campo de pesquisa
    document.getElementById('search-icon').classList.remove('search');
    let strSearch = document.getElementById('search-input').value;
    if(strSearch.length >= 3){// Inicia a pesquisa apenas se houver pelo menos 3 caracteres digitados.
        filterMenuItems(strSearch);
    }
    if(event.target.value.length == 0) undoSearch();// Se o usuário apagar os caracteres de pesquisa, limpa o filtro
});

// Faz a navegação usando as setas up e down do teclado
function navigateMenu(filtered){
    let selected = false;
    filtered.forEach(function(item){
        if(selected !== false){
            item.dataset.selected=true;
            selected.removeAttribute('data-selected');
            item.classList.add('active');
            selected.classList.remove('active');
            return;
        }
        if(item.hasAttribute('data-selected')){
            selected = item;
        }
    });
}

// Quando o campo de pesquisa recebe o foco (pela tecla de atalho ou de outra forma), monitora as teclas pressionadas para tomar a ação adequada.
document.getElementById('search-input').addEventListener('focus', function(event){
    event.target.addEventListener('keydown', function(event){// Inicia o monitoramento do pressionamento de teclas.
        if(event.key == 'Enter' && event.altKey == false && event.ctrlKey == false && event.metaKey == false && event.shiftKey == false){// ENTER: simula um clique no item de menu selecionado
            event.preventDefault();
            event.stopPropagation();
            let el = document.querySelector('[data-selected]');
            if(el != null) el.click();
        };
        if(event.key == 'Escape' && event.altKey == false && event.ctrlKey == false && event.metaKey == false && event.shiftKey == false){// ESC: reseta a pesquisa
            event.preventDefault();
            event.stopPropagation();
            undoSearch();
        };
        if(event.key == 'ArrowDown' && event.altKey == false && event.ctrlKey == false && event.metaKey == false && event.shiftKey == false) {// Move a seleção de item para o próximo item filtrado
            event.preventDefault();
            event.stopPropagation();
            let filtered = document.querySelectorAll('.filtered');
            if(filtered.length > 0) navigateMenu(filtered);
        }
        
        if(event.key == 'ArrowUp' && event.altKey == false && event.ctrlKey == false && event.metaKey == false && event.shiftKey == false) {// Move a seleção de item para o item filtrado anterior.
            event.preventDefault();
            event.stopPropagation();
            let filtered = Array.from(document.querySelectorAll('.filtered')).reverse();
            if(filtered.length > 0) navigateMenu(filtered);
        }
    });
});

// Reseta o filtro
function undoSearch() {
    document.getElementById('search-input').value = '';
    document.getElementById('search-icon').classList.remove('spinner');
    document.getElementById('search-icon').classList.add('search');
    let items = document.querySelectorAll('#menu > a');
    if(items.length == 0) return;
    items.forEach(function(item){
        item.classList.remove('filtered');
        item.classList.remove('active');
        item.classList.remove('disabled');
        item.removeAttribute('data-selected');
    });
}

// Quando o campo de pesquisa perde o foco, o filtro é resetado.
document.getElementById('search-input').addEventListener('blur', function(event){
    undoSearch();
});