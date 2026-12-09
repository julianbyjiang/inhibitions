const albumPrefix = "album-";

let albums = document.getElementsByClassName("album");
let imageArea = document.getElementById("images-full");
let imageCards = document.getElementsByClassName("image-card");

for (let i = 0; i < albums.length; i++) {
    albums[i].addEventListener('click', () => toggleAlbumSelect(albums[i]));
}

function toggleAlbumSelect(album) {
    album.classList.toggle("selected");
    updateAlbums(album);
}

function updateAlbums(album) {
    let albumName = album.id.replace("album-", "");
    if (album.classList.contains("selected")) {
        imageArea.classList.add(albumName);
    } else {
        imageArea.classList.remove(albumName);
    }
}