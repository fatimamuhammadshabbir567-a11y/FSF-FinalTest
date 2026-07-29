const form = document.getElementById("profileForm");

const preview = document.getElementById("preview");

const cardName = document.getElementById("cardName");
const cardRole = document.getElementById("cardRole");
const cardSkill = document.getElementById("cardSkill");

const downloadBtn = document.getElementById("downloadBtn");


form.addEventListener("submit", function (e) {

    e.preventDefault();

    function showProfile(name){

        alert(
            "Welcome " + name + " ✨\nProfile opened successfully!"
        );
    
    }

    const name = document.getElementById("name").value;
    const role = document.getElementById("role").value;
    const skill = document.getElementById("skill").value;

    cardName.textContent = name;
    cardRole.textContent = role;
    cardSkill.textContent = skill;

    preview.classList.remove("hidden");

});

downloadBtn.addEventListener("click", function () {

    window.print();

setTimeout(()=>{
    location.reload();
},1000);

});




