$(document).ready(function ()
{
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

// --- searchState klick-handler ---
$(".searchState").on("click", ".selectUSA", function (e) {
    e.preventDefault();
    console.log("✅ Klick i searchState fångat:", $(this).attr("id"));


    var key = $(this).attr("id"); // hämtar <a id="...">
    console.log("🔎 Klick från searchState:", key);

    if (!key) return;

    // Avmarkera alla först
    image.mapster("deselect");

    // Markera valt state
    image.mapster("set", true, key);

    // Öppna popupmenyn
    var $menu = $("#" + key);
    if ($menu.length && typeof jqpopupmenu === "function") {
        console.log("▶ Anropar jqpopupmenu för:", key);
        jqpopupmenu($menu);
    } else {
        console.warn("⚠ Ingen popupmenu hittades för:", key);
    }
});


$('.selectUSA').bind('click', function (e) {

    var groupId = $(this).attr('id'),
        isSelected = image.mapster('get', groupId);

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

