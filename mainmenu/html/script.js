$(function () {
    // Afișează meniul imediat (pentru testare în browser)
    $("html").show();
    $("#menuContainer").show();

    // Opțional: efect de fade-in la pornire
    $("html").hide().fadeIn(500);

    // Poți adăuga acțiuni pe butoane pentru test
    $(".setari").click(function () {
        alert("Ai apăsat pe Setări!");
    });

    $(".meniufactiune").click(function () {
        alert("Ai apăsat pe Meniu Facțiune!");
    });

    $(".shop").click(function () {
        alert("Ai apăsat pe Shop!");
    });

    $(".inv").click(function () {
        alert("Ai apăsat pe Inventar!");
    });

    $(".admin").click(function () {
        alert("Ai apăsat pe Admin!");
    });
});
