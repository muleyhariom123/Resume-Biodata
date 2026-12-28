$(document).ready(function() {

    $(".hero h2").hide().fadeIn(1500);

    $(".btn").hover(
        function() {
            $(this).css("background", "#172554");
        },
        function() {
            $(this).css("background", "#2563eb");
        }
    );

});