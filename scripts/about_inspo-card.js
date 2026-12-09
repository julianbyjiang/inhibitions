let imgPrefix ="inspo-card-img_";

let cateKayID = "the-three-lives-of-cate-kay";
let spellshopID = "the-spellshop";
let weddingPeopleID = "the-wedding-people";
let theoID = "theo-of-golden";
let justFriendsID = "just-friends";

/*
https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener
https://developer.mozilla.org/en-US/docs/Web/API/Element/classList
*/

function addAllListeners(cardId) {
    document.getElementById(imgPrefix + cardId).addEventListener("click", () => detectInspoCard(cardId));
    document.getElementById(cardId).addEventListener("mouseover", () => toggleShadow(cardId));
    document.getElementById(cardId).addEventListener("mouseout", () => toggleShadow(cardId));
}

addAllListeners(cateKayID);
addAllListeners(spellshopID);
addAllListeners(weddingPeopleID);
addAllListeners(theoID);
addAllListeners(justFriendsID);

function detectInspoCard(cardId) {
    document.getElementById(cardId).classList.toggle("desc-none");
}

function toggleShadow(cardId) {
    document.getElementById(cardId).classList.toggle("hovering");
}