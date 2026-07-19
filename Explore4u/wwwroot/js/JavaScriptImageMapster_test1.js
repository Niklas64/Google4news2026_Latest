var resizeTime = 100;     // total duration of the resize effect, 0 is instant
var resizeDelay = 100;    // time to wait before checking the window size again
                          // the shorter the time, the more reactive it will be.
                          // short or 0 times could cause problems with old browsers.
$(window).on('load', function () {
    console.log("== INITIERAR MAPSTER ==");

    var $mapImage = $('img');
    if (!$mapImage.length) return;

    $mapImage.mapster({
        mapKey: 'data-popupmenu', // första testet bara
        fillColor: 'ff0000',
        fillOpacity: 0.6,
        singleSelect: true,
        clickNavigate: false,
        onClick: function (data) {
            console.log("Click:", data.key);
            if (typeof popupmenu_show === "function") popupmenu_show(data.key);
            return true;
        },
        onMouseover: function (data) {
            console.log("Hover:", data.key);
            if (typeof popupmenu_show === "function") popupmenu_show(data.key);
        }
    });
});

// Resize the map to fit within the boundaries provided

function resize(maxWidth, maxHeight) {
    var image = $('img'),
        imgWidth = image.width(),
        imgHeight = image.height(),
        newWidth = 0,
        newHeight = 0;

    if (imgWidth / maxWidth > imgHeight / maxHeight) {
        newWidth = maxWidth;
    } else {
        newHeight = maxHeight;
    }
    image.mapster('resize', newWidth, newHeight, resizeTime);
}

// Track window resizing events, but only actually call the map resize when the
// window isn't being resized any more

function onWindowResize() {

    var curWidth = $(window).width(),
        curHeight = $(window).height(),
        checking = false;
    if (checking) {
        return;
    }
    checking = true;
    window.setTimeout(function () {
        var newWidth = $(window).width(),
            newHeight = $(window).height();
        if (newWidth === curWidth &&
            newHeight === curHeight) {
            resize(newWidth, newHeight);
        }
        checking = false;
    }, resizeDelay);
}

$(window).bind('resize', onWindowResize);