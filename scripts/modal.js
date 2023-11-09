$("#xbutton").addClass("hidden")
$("#largemap").addClass("hidden")

$(document).ready(function() {
    $("#pressed").click(function() {
        $("#xbutton").removeClass("hidden")
        $("#largemap").removeClass("hidden")
        $(".seethrough").addClass("opaque")
    })

    $("#xbutton").click(function() {
        $("#xbutton").addClass("hidden")
        $("#largemap").addClass("hidden")
        $(".seethrough").removeClass("opaque")
    })

  });
