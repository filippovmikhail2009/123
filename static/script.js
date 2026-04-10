$(document).ready(function(){
    $('#registr_form').on('submit',function(e){
        e.preventDefault();
        err=0;
        if($('#username').val().trim() == '' || $('#password').val() != $('#confirmPassword').val() || $('#password').val().trim() == ''){
            err=1;
        }else{
            err=0;
        }

        $.ajax({
            method: "POST",
            url: "/register",
            contentType: "application/json", 
            data: JSON.stringify({
                email: $('#email').val(),
                password: $('#password').val(),
                name: $('#username').val()
            })
        })
        .done(function(){
            alert(123);
        })
            
    })
});
