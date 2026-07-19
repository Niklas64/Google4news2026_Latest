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
        if ($menu.length && typeof jquerypopupmenu === "function") {
            console.log("▶ Anropar jquerypopupmenu för:", data.key);
            jquerypopupmenu($menu);
        }
        return false;
    },

    onMouseover: function (data) {
        console.log("👆 Hover på state:", data.key);

        var $menu = $("#" + data.key);
        if ($menu.length && typeof jquerypopupmenu === "function") {
            console.log("▶ Anropar jquerypopupmenu (hover) för:", data.key);
            jquerypopupmenu($menu);
        } 
    }
});

// Koppla stateSearch → färg + popup
$("#stateSearch").on("change", function () {
    var key = $(this).val();
    console.log("🔽 stateSearch valt:", key);

    if (!key) return;

    // Avmarkera alla stater
    image.mapster("deselect");

    // Markera vald stat
    image.mapster("set", true, key);

    // Popup via data-popupmenu
    var $menu = $("#" + key);
    if ($menu.length && typeof jquerypopupmenu === "function") {
        console.log("▶ Anropar jquerypopupmenu för:", key);
        jquerypopupmenu($menu);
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

