const glassA = document.getElementById("coffeeLiquid");
const glassB = document.getElementById("teaLiquid");
const glassC = document.getElementById("emptyLiquid");

let content = {
    A: "#5a3a22",  
    B: "#e0a34a",  
    C: ""          
};

function glass() {
    glassA.style.backgroundColor = content.A;
    glassB.style.backgroundColor = content.B;
    glassC.style.backgroundColor = content.C;
    glassA.style.height = content.A === "" ? "0%" : "70%";
    glassB.style.height = content.B === "" ? "0%" : "70%";
    glassC.style.height = content.C === "" ? "0%" : "70%";
}
glass();

const boxA = document.getElementById("glassCoffee");
const boxB = document.getElementById("glassTea");
const boxC = document.getElementById("glassEmpty");

function tuang(source, target) {
    if (content[source] !== "" && content[target] === "") {
        content[target] = content[source];
        content[source] = "";
        glass();
    }
}

boxA.addEventListener("click", function () {
    if (content.C === "") { tuang("A", "C"); }
    else if (content.B === "") { tuang("A", "B"); }
});

boxB.addEventListener("click", function () {
    if (content.A === "") { tuang("B", "A"); }
    else if (content.C === "") { tuang("B", "C"); }
});

boxC.addEventListener("click", function () {
    if (content.A === "") { tuang("C", "A"); }
    else if (content.B === "") { tuang("C", "B"); }
});