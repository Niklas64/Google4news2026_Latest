// jquery.editWorld.imagemapsterNYTest5.js

$(document).ready(function () {
    console.log("== INITIERAR USA-KARTA (NYTest5-sanerad) ==");

    var image = $('#world');

    // Initiera Mapster på bilden
    image.mapster({
        mapKey: 'state',
        singleSelect: true,
        clickNavigate: false,
        fillOpacity: 0.6,
        fillColor: "ff0000",
        stroke: true,
        strokeColor: "000000",
        strokeWidth: 2,

        mapKey: 'state',
        render_select: {
            fill: true,
            fillOpacity: .6,
            fillColor: '000099',
            stroke: true,
            strokeColor: '000099',
            strokeWidth: 2
        },

        onClick: function (data) {
            console.log("🖱 Klick på state:", data.key);
            image.mapster("set", true, data.key);

            // Öppna popup för staten
            openStateMenu(data.key);
            return false;
        },

        onMouseover: function (data) {
            console.log("👆 Hover på state:", data.key);
        }
    });

    // 🔧 Koppling mellan namn i stateSearch och popupmenu-id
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

    // Funktion som öppnar rätt popupmeny

    function openStateMenu(key) {
        console.log("🔎 Försöker öppna popupmenu för:", key);

        // Debug: lista alla popupmenyer
        $(".jqpopupmenu").each(function () {
            console.log("➡ Tillgänglig popupmenu id:", $(this).attr("id"));
        });

        // Mappa namn → id
        var menuId = stateMenuMap[key] || key;

        // 🔧 Fallback: försök både med kortnamn (ca) och fullständigt namn (California)
        var $menu = $("#" + menuId);
        if (!$menu.length) {
            $menu = $("#" + key);
        }

        if ($menu.length && typeof jqpopupmenu === "function") {
            console.log("▶ Anropar jqpopupmenu för:", $menu.attr("id"));
            jqpopupmenu($menu);
        } else {
            console.warn("⚠ Ingen popupmenu hittades för:", menuId, "(eller", key, ")");
        }
    }

    // 🔎 stateSearch → färg + popup
    $(".searchState").on("click", "a", function (e) {
        e.preventDefault();
        var key = $(this).text().trim();
        console.log("✅ Klick i searchState fångat:", key);

        // Avmarkera tidigare val
        image.mapster("deselect");

        // Markera vald state om den finns i kartan
        if (stateMenuMap[key]) {
            image.mapster("set", true, stateMenuMap[key]);
        }

        // Öppna popup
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

