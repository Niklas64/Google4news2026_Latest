// map-interactions.js
$(window).on('load', function () {
    console.log("== TESTVERSION MOBILFIX KÖR ==");

    var $mapImage = $('#world');

    // Initiera Mapster med data-popupmenu som nyckel
    $mapImage.mapster({
        mapKey: 'data-popupmenu',
        fillColor: 'ff0000',
        fillOpacity: 0.6,
        stroke: true,
        strokeColor: '000000',
        strokeWidth: 2,
        singleSelect: true,
        clickNavigate: false,
        onClick: function (data) {
            console.log("Klick på state:", data.key);
            handleStateSelection(data.key);
        }
    });

    // Hantera klick från searchState-listan (din befintliga struktur)
    $('.searchState a').on('click', function (e) {
        e.preventDefault();
        var stateKey = $(this).attr('id') || $(this).data('popupmenu');
        console.log("Klick från searchState-lista:", stateKey);
        handleStateSelection(stateKey);
    });

    // Om orientation ändras
    $(window).on('orientationchange', function () {
        if (window.matchMedia("(orientation: landscape)").matches) {
            alert("För bästa upplevelse, använd portrait-läge.");
        }
    });

    function handleStateSelection(stateKey) {
        // Avmarkera alla
        $mapImage.mapster('set', false, 'all');

        // Dubbelblink
        $mapImage.mapster('set', true, , { fillColstateKeyor: 'ffff00', fillOpacity: 0.8 });
        setTimeout(() => $mapImage.mapster('set', true, stateKey, { fillColor: 'ff0000', fillOpacity: 0.6 }), 300);
        setTimeout(() => $mapImage.mapster('set', true, stateKey, { fillColor: 'ffff00', fillOpacity: 0.8 }), 600);
        setTimeout(() => $mapImage.mapster('set', true, stateKey, { fillColor: 'ff0000', fillOpacity: 0.6 }), 900);

        // Öppna dropdown för staten via din befintliga logik
        openStateDropdown(stateKey);
    }

    function openStateDropdown(stateKey) {
        console.log("Försöker öppna dropdown för:", stateKey);
        $('.state-dropdown').stop(true, true).fadeOut(200);

        var $dropdown = $('#dropdown-' + stateKey);
        if ($dropdown.length) {
            $dropdown.stop(true, true).fadeIn(300, function () {
                if (window.innerWidth <= 915) { // mobil/liten skärm
                    this.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            });

            // Auto-close
            $(document).off('click.dropdown').on('click.dropdown', function (e) {
                if (!$(e.target).closest('.state-dropdown').length &&
                    !$(e.target).is('#world') &&
                    !$(e.target).closest('.searchState').length) {
                    console.log("Klick utanför dropdown, stänger...");
                    $('.state-dropdown').fadeOut(200);
                    $('#world').mapster('set', false, 'all');
                    $(document).off('click.dropdown');
                }
            });
        } else {
            console.log("Ingen dropdown hittad för:", stateKey);
        }
    }
});
