$(document).ready(function ()
{
var image = $('#world');

    image.mapster({
        clickNavigate: true,
        singleSelect: true,
        fill: true,
        fillOpacity: .3,
        fillColor: 'FF0000',
        stroke: true,
        strokeColor: '000099',
        strokeWidth: 2,

        mapKey: 'state',
        render_select: {
        fill: true,
        fillOpacity: .6,
        fillColor: '000099',
        stroke: true,
        strokeColor: '000099',
        strokeWidth: 2,

        onClick: function (data) {
            console.log("Click på state:", data.key);

            // Hitta motsvarande <area> och trigga rätt event
            var $area = $('area[data-popupmenu="' + data.key + '"]');
            if ($area.length) {
                if (typeof jquerypopupmenu !== "undefined" && jquerypopupmenu.ismobile) {
                    console.log("Triggar popupmenu via click (mobil)");
                    $area.trigger("click");
                } else {
                    console.log("Triggar popupmenu via mouseenter (desktop)");
                    $area.trigger("mouseenter");
                }
            }
            return true; // behåll state markerad
        },

        onMouseover: function (data) {
            console.log("Hover på state:", data.key);

            var $area = $('area[data-popupmenu="' + data.key + '"]');
            if ($area.length) {
                console.log("Triggar popupmenu via mouseenter (hover)");
                $area.trigger("mouseenter");
            },
        },
 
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

