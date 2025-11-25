$(document).ready(function() {
  var clickCount = 0;
  var state = "center"; 


  $("#moveBtn").css({
    position: "fixed",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)"
  });
  $("#counter").css({
    position: "fixed",
    left: "50%",
    top: "60%",
    transform: "translate(-50%, 0)"
  });

  $("#moveBtn").on("click", function() {
    clickCount++;
    $("#counter").text("تعداد کلیک: " + clickCount);

    if (state === "center" || state === "left") {
 
      $("#moveBtn").css({
        left: "auto",
        right: "30px",
        top: "30px",
        transform: "none"
      });
      $("#counter").css({
        left: "auto",
        right: "40px",
        top: "80px",
        transform: "none"
      });
      state = "right";
    } else if (state === "right") {
    
      $("#moveBtn").css({
        left: "30px",
        right: "auto",
        top: "30px",
        transform: "none"
      });
      $("#counter").css({
        left: "40px",
        right: "auto",
        top: "80px",
        transform: "none"
      });
      state = "left";
    }
  });
});
