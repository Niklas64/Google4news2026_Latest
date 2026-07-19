// jquery.editWorld.imagemapsterNYTest5.js

$(document).ready(function ()
{
console.log("== INITIERAR USA-KARTA (NYTest5) ==");

var image = $('#world');

    image.mapster({
    clickNavigate : true,
    singleSelect : true,
	fill : true, 
	fillOpacity : .3,
	fillColor : 'FF0000',
	stroke : true,
	strokeColor : 'FF0000',
	strokeWidth : 2,

    mapKey: 'state',
    render_select: {
	    fill : true, 
	    fillOpacity : .6,
	    fillColor : '000099',
        stroke: true,
        strokeColor: '000099',
        strokeWidth: 2
    },

    onClick: function (data) {
        console.log("🖱 Klick på state:", data.key);

        // Avmarkera alla först
        image.mapster("deselect");

        // Färga vald state
        image.mapster("set", true, data.key);

        var $menu = $("#" + data.key);
        if ($menu.length && typeof jqpopupmenu === "function") {
            console.log("▶ Anropar jqpopupmenu för:", data.key);
            jqpopupmenu($menu);
        }
        return false;
    },

    onMouseover: function (data) {
        console.log("👆 Hover på state:", data.key);

        var $menu = $("#" + data.key);
        if ($menu.length && typeof jqpopupmenu === "function") {
            console.log("▶ Anropar jqpopupmenu (hover) för:", data.key);
            jqpopupmenu($menu);
        } 
    }
});

// === State → popupmeny-id mappning ===
var stateMenuMap = {
    "Alabama": "al",
    "Alaska": "ak",
    "Arizona": "az",
    "Arkansas": "ar",
    "California": "ca",
    "Colorado": "co",
    "Connecticut": "ct",
    "Delaware": "de",
    "Florida": "fl",
    "Georgia": "ga",
    "Hawaii": "hi",
    "Idaho": "id",
    "Illinois": "il",
    "Indiana": "in",
    "Iowa": "ia",
    "Kansas": "ks",
    "Kentucky": "ky",
    "Louisiana": "la",
    "Maine": "me",
    "Maryland": "md",
    "Massachusetts": "ma",
    "Michigan": "mi",
    "Minnesota": "mn",
    "Mississippi": "ms",
    "Missouri": "mo",
    "Montana": "mt",
    "Nebraska": "ne",
    "Nevada": "nv",
    "New Hampshire": "nh",
    "New Jersey": "nj",
    "New Mexico": "nm",
    "New York": "ny",
    "North Carolina": "nc",
    "North Dakota": "nd",
    "Ohio": "oh",
    "Oklahoma": "ok",
    "Oregon": "or",
    "Pennsylvania": "pa",
    "Rhode Island": "ri",
    "South Carolina": "sc",
    "South Dakota": "sd",
    "Tennessee": "tn",
    "Texas": "tx",
    "Utah": "ut",
    "Vermont": "vt",
    "Virginia": "va",
    "Washington": "wa",
    "West Virginia": "wv",
    "Wisconsin": "wi",
    "Wyoming": "wy",
    "District of Columbia": "dc",
    "Puerto Rico": "pr",
    "Top newspapers": "topnews"
};

function openStateMenu(key) {
    var menuId = stateMenuMap[key];
    if (menuId) {
        var $menu = $("#" + menuId);
        if ($menu.length && typeof jqpopupmenu === "function") {
            console.log("▶ Anropar jqpopupmenu för:", key, "→", menuId);
            jqpopupmenu($menu);
        } else {
            console.warn("⚠ jqpopupmenu saknas eller meny ej funnen:", key);
        }
    } else {
        console.warn("⚠ Ingen popupmenu-mappning hittades för:", key);
    }
}

// === Hantera stateSearch (click på listan) ===
$(".searchState").on("click", "li a", function (e) {
    e.preventDefault();
    var key = $(this).text().trim();
    console.log("✅ Klick i searchState fångat:", key);


    // Avmarkera alla stater
    image.mapster("deselect");
    // Markera vald stat
    image.mapster("set", true, key);
    // Öppna popupmenyn
    openStateMenu(key);
});




$('.selectUSA').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);
    console.log("selectUSA klickad:", id);
    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

$('.selectCanada').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

$('.selectEurope').bind('click', function (e) {

var groupId = $(this).attr('id'),
    isSelected = image.mapster('get', groupId);

switch (groupId) {
    default:
        image.mapster('set', !isSelected, groupId);
        break;
}
});

$('.selectAustralia').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

$('.selectAsia').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

$('.selectAfrica').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

$('.selectSoutAm').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

$('.selectCentralAm').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

    switch (groupId) {
        default:
            image.mapster('set', !isSelected, groupId);
            break;
    }
});

});

