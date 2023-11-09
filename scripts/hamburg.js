$(document).ready(function() {
    $("#close").addClass("hidden");
    $(".menurow").addClass("hidden");
    $(".menuvertical").addClass("hidden");

    $("#bar").click(function() {
        $(".menurow").removeClass("hidden")
        $("#bar").addClass("hidden");
        $("#close").removeClass("hidden");
    })

    $("#close").click(function() {
        $(".menurow").addClass("hidden")
        $("#close").addClass("hidden")
        $("#bar").removeClass("hidden")
    })

    if ($(window).width() > 700) {
        $(".menurow").removeClass("hidden")
        $("#close").addClass("hidden")
        $("#bar").addClass("hidden")
    }

    $(window).resize(function() {
        if ($(window).width() < 700) {
            $(".menurow").addClass("hidden")
            $("#bar").removeClass("hidden")
        } else {
            $(".menurow").removeClass("hidden")
            $("#bar").addClass("hidden")
            $("#close").addClass("hidden")
        }
    })
});
