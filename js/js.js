const container = document.querySelector("#container");
const next = document.querySelector("#next");
const prev = document.querySelector("#prev");
const ix = document.querySelector("#ix");
const i13 = document.querySelector("#i13");
const i12 = document.querySelector("#i12");
const i11 = document.querySelector("#i11");
const link0 = document.querySelector("#link0");
const link1 = document.querySelector("#link1");
const link2 = document.querySelector("#link2");
const link3 = document.querySelector("#link3");

const models = Array.from(container.children);
const imgTitle = [ix, i13, i12, i11];
const linkArray = [link0, link1, link2, link3];

function positions() {
  models.forEach((model) => model.classList.remove("posizione0", "posizione1", "posizione2", "posizione3"));
  imgTitle.forEach((title) => title.classList.remove("positionTitle0", "positionTitle1", "positionTitle2", "positionTitle3"));
  linkArray.forEach((ciao) => ciao.classList.remove("positionButton0", "positionButton1", "positionButton2", "positionButton3"));
  for (let i = 0; i < models.length; i++) {
    if (models[i] === models[0]) {
      models[i].classList.add("posizione0");
      imgTitle[i].classList.add("positionTitle0");
      linkArray[i].classList.add("positionButton0");
    }
    if (models[i] === models[1]) {
      models[i].classList.add("posizione1");
      imgTitle[i].classList.add("positionTitle1");
      linkArray[i].classList.add("positionButton1");
    }
    if (models[i] === models[2]) {
      models[i].classList.add("posizione2");
      imgTitle[i].classList.add("positionTitle2");
      linkArray[i].classList.add("positionButton2");
    }
    if (models[i] === models[3]) {
      models[i].classList.add("posizione3");
      imgTitle[i].classList.add("positionTitle3");
      linkArray[i].classList.add("positionButton3");
    }
  }
}

function front() {
  models.unshift(models.pop());
  imgTitle.unshift(imgTitle.pop());
  linkArray.unshift(linkArray.pop());
  positions();
}
function back() {
  models.push(models.shift());
  imgTitle.push(imgTitle.shift());
  linkArray.push(linkArray.shift());
  positions();
}

next.addEventListener("click", () => {
  front();
});
prev.addEventListener("click", () => {
  back();
});
