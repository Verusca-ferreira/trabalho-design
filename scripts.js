document.addEventListener('DOMContentLoaded', () => {

    const artistsData = [

        { name: 'Henrique & Juliano', image: './img/artista-henrique-juliano.jpg' },
        { name: 'Jorge & Mateus', image: './img/artista-jorge-mateus.jpg' },
        { name: 'Zé Neto & Cristiano', image: './img/artista-ze-neto.jpg' },
        { name: 'Gusttavo Lima', image: './img/artista-gustavo-limma.jpg' },
        { name: 'Luan Santana', image: './img/artista-luan-santana.jpg' },
        { name: 'Matheus & Kauan', image: './img/artista-mateus-kauan.jpg' },


    ];

    const albumsData = [

        { name: 'White Noise (Sleep & Relaxation Sounds)', artist: 'Sleepy John', image: './img/album-white-noise.jpg' },
        { name: 'O Céu explica tudo (Ao Vivo)', artist: 'Henrique & Juliano', image: './img/album-ceu-explica.jpg' },
        { name: 'Nada como um dia após o outro', artist: 'Racionais Mcs', image: './img/album-vida-loka.jpg' },
        { name: 'HIT ME HARD AND SOFT', artist: 'Billie Eilish', image: './img/album-hit-me.jpg' },
        { name: 'CAJU', artist: 'Liniker', image: './img/album-caju.jpg' },
        { name: 'Escândalo intimo', artist: 'Luisa Sonza', image: './img/album-escandalo.jpg' },






    ];

    const artistGrid = document.querySelector('.artists-grid')
    const albumsGrid = document.querySelector('.albums-grid')


    artistsData.forEach(artist => {

        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
            <img src="${artist.image}" alt="imagem do ${artist.name}">
            <h3> ${artist.name} </h3>
            <p>artista</p>            

            `

        artistGrid.appendChild(artistCard)

    })

    albumsData.forEach(album => {

        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')

        albumCard.innerHTML = `
            <img src="${album.image}" alt="imagem do ${album.name}">
            <h3>${album.name} </h3>
            <p>${album.artist}</p>            

            `

        albumsGrid.appendChild(albumCard)

    })

    // --- Função de Busca ---
document.getElementById('searchInput').addEventListener('input', function () {
    let filtro = this.value.toLowerCase();

    // Filtra artistas
    document.querySelectorAll('.artist-card').forEach(card => {
        let nome = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = nome.includes(filtro) ? '' : 'none';
    });

    // Filtra álbuns
    document.querySelectorAll('.album-card').forEach(card => {
        let nome = card.querySelector('h3').textContent.toLowerCase();
        let artista = card.querySelector('p').textContent.toLowerCase();
        card.style.display = (nome.includes(filtro) || artista.includes(filtro)) ? '' : 'none';
    });
});

// --- Criar Playlist ---
document.getElementById('createPlaylistBtn').addEventListener('click', function () {
    const playlist = document.getElementById('playlist');
    let musica = prompt("Digite o nome da música para adicionar na playlist:");

    if (musica && musica.trim() !== "") {
        let li = document.createElement('li');
        li.textContent = musica;
        playlist.appendChild(li);
    }
});

  window.onload = function() {
    let playlists = JSON.parse(localStorage.getItem("playlists")) || [];
    playlists.forEach(p => addPlaylistToDOM(p.name, p.link));
  }

  function addPlaylist() {
    let name = document.getElementById("playlistName").value;
    let link = document.getElementById("playlistLink").value;

    if(name && link){
      addPlaylistToDOM(name, link);

      // Salvar no localStorage
      let playlists = JSON.parse(localStorage.getItem("playlists")) || [];
      playlists.push({name, link});
      localStorage.setItem("playlists", JSON.stringify(playlists));
    }
  }

  function addPlaylistToDOM(name, link){
    let ul = document.getElementById("playlists");
    let li = document.createElement("li");
    li.innerHTML = `<a href="${link}" target="_blank">${name}</a>`;
    ul.appendChild(li);
  }
    
});