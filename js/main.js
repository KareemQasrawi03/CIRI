$( document ).ready(function() {
  //smart wizard 
 $('#smartwizard').smartWizard({
    theme: 'arrows',
    keyboardSettings: {
      keyNavigation: true,
      keyLeft: [74], // J key code
      keyRight: [75] // K key code
    } 
  });


    //change Nav Color
    $('body').find('#ChangeColor').addClass('bg-NewNav sticky-nav w-100');


    
    //change Btn-backTOp
  $(window).scroll(function(){ 
      if ($(this).scrollTop() > 100) { 
          $('#Btn-backTOp').fadeIn(); 
          $('button').fadeIn(); 

      } else { 
          $('#Btn-backTOp').fadeOut(); 
          $('button').fadeIn(); 
      } 
  }); 
  $('#Btn-backTOp').click(function(){ 
      $("html, body").animate({ scrollTop: 0 }, 600); 
      return false; 
  }); 




});

