function light_on(){
    setCookie(1, 'theme_type', 'light', 1);
}

function light_off(){
    setCookie(2, 'theme_type', '', 1);
}

function setCookie(cookie_type, cookie_name, cookie_value,reload){
	$.post( location.origin+"/light/cookie.php", { theme_light: 1, cookie_type: cookie_type, cookie_name: cookie_name, cookie_value: cookie_value }, function( data ) {
		if(reload == 1){window.location.reload(true);}
	});

}

function fontHeight(height) {
    let size = 1;

    if (height == 2) size = 1.5;
    if (height == 3) size = 2;

    $('#font_height div').removeClass('act');
    $('#font_height_' + height).addClass('act');

    document.querySelectorAll('body *:not(#tools):not(#tools *)').forEach(function(el) {
        if (
            el.tagName !== 'IMG' &&
            el.tagName !== 'SVG' &&
            el.tagName !== 'VIDEO' &&
            el.tagName !== 'CANVAS'
        ) {
            el.style.setProperty('line-height', size, 'important');
        }
    });

    setCookie(1, 'theme_type_height', height);
}

function fontKern(kern){
    $('#font_kern div').removeClass('act');
    $('#font_kern div#kern_font_'+kern).addClass('act');
    $('body').css('letter-spacing',+kern+'px');
	if(kern==4){$('#header_contacts').css('letter-spacing','2.5px');}else{$('#header_contacts').css('letter-spacing',+kern+'px');}

    setCookie(1, 'theme_type_kern', kern);
}

function imgOffOn(type){
    setCookie(1, 'theme_type_img', type);
    if(type == 1){
       $('#hold').show();
       $('body img, .img').not('.tools').show();
       $('.alt').detach();
       $('#img_out').removeClass('act');
	   $('#img_in').addClass('act');
    }
    if(type == 0){
	   $('#hold').hide();
	   $('body img, .img').not('.tools, #logo_img img, .vk img').each(function(){
		var alt=$(this).attr('alt');
		if(alt){$(this).after('<p class="alt">'+alt+'</p>');}
		$(this).hide();
	   });
	   $('#img_in').removeClass('act');
	   $('#img_out').addClass('act');
    }
}
function fontSize(kof){
    setCookie(1, 'theme_type_font_kof', kof);

    $('.font_plus div').removeClass('act');
    $('#font_plus_' + kof).addClass('act');

    let size = 16;
    if (kof == 2) size = 22;
    if (kof == 3) size = 26;

    document.querySelectorAll('body *:not(#tools):not(#tools *)').forEach(function(el) {
        if (
            el.tagName !== 'IMG' &&
            el.tagName !== 'SVG' &&
            el.tagName !== 'VIDEO' &&
            el.tagName !== 'CANVAS'
        ) {
            el.style.setProperty('font-size', size + 'px', 'important');
        }
    });

    $('.menu.content table a').css('font-size', '18px');

    setCookie(1, 'theme_type_font_size', size);
}
function fontFamily(kof){

    $('#family div').removeClass('act');
    $('#family_' + kof).addClass('act');

    let family = 'Arial';
    if (kof == 2) {
        family = 'Times New Roman';
    }

    document.querySelectorAll('body *:not(#tools):not(#tools *)').forEach(function(el) {
        if (
            el.tagName !== 'IMG' &&
            el.tagName !== 'SVG' &&
            el.tagName !== 'VIDEO' &&
            el.tagName !== 'CANVAS'
        ) {
            el.style.setProperty('font-family', family, 'important');
        }
    });

    setCookie(1, 'theme_type_family', kof);
}
function fontColor(col){
	$('#font_color div').removeClass('act');
	$('#font_color div#tools_font_'+col).addClass('act');
if(col==1){var color='000'; var bg='fff'; var bg_rgb = '255,255,255'; var b;
		   $('.h-logo_img').attr('src','/light/logo.png');
           $('a#webanatomy div').addClass('white');
           $('a#webanatomy div').removeClass('black');
					 $('.nav-lv2').css('border','1px solid #'+color);
					 $('.media-block').each(function(i){
						 b = i+1;
						 $(this).find('img').attr('src','/light/icon'+b+'_black.svg');
					 })
          }
if(col==2){var color='fff'; var bg='000'; var bg_rgb = '0,0,0'; var b;
$('.h-logo_img').attr('src','/assets/development/images/logo.svg');
           $('a#webanatomy div').addClass('black');
           $('a#webanatomy div').removeClass('white');
					 $('.nav-lv2').css('border','1px solid #'+color);
					 $('.media-block').each(function(i){
						 b = i+1;
						 $(this).find('img').attr('src','/light/icon'+b+'.svg');
					 })
          }
if(col==3){var color='063462'; var bg='9dd1ff'; var bg_rgb='157,209,255'; var b;
$('.h-logo_img').attr('src','/light/logo.png');
           $('a#webanatomy div').addClass('white');
           $('a#webanatomy div').removeClass('black');
					 $('.nav-lv2').css('border','1px solid #'+color);
					 $('.media-block').each(function(i){
						 b = i+1;
						 $(this).find('img').attr('src','/light/icon'+b+'_black.svg');
					 })
          }

	/**/

	$('ol,ul,p').css('color','#'+color);
	$('font').css('color','#'+color);
	$('body').css('color','#'+color);
	$('body a').css('color','#'+color);
	/*setTimeout(function(){$('#begun a').css('color','#'+color);},1000);*/

	// Фон страницы
	$('body').css({
		'background-color':'#'+bg,
		'color':'#'+color
	});

	// Фон только блока кнопок
	$('.block-buttons, .genric-btn').css({
		'background-color':'#'+bg,
		'color':'#'+color
	});

	$('body').css('border-color','#'+color);
	$('th, hr').css('border-color','#'+bg);
    /**/
	$('h2 span, .fancybox-wrap table tr, .forma_obrah #zag').css('color','#'+color);
	$('span, dd, b, strong, .forma_obrah #pre_text').css('color','#'+color);
	$('span').css('background','#'+bg);

	$('.b-horizontal-sub-menu, input, textarea').css('border-color','#'+color);
	$('#header_contacts').css('background','rgba('+bg_rgb+',0.35)');
	$('.menu.content .child, .fancybox-skin, #menu_table ul li ul, #main_nav a.activeSlide').css('background','#'+bg);
	$('#main_nav a').css('background','#'+color);

	$('section, header, .header, footer, .footer, main, .menu, header div, footer div, .menu div').css({'background':'#'+bg,'color':'#'+color,'opacity':1});
	$('section, header, .header, footer, .footer, main, .menu, header div, footer div, .menu div').css({'background-color':'#'+bg,'color':'#'+color,'opacity':1});

	$('.tabs-head_item.active,.tabs-head_item.active').css({'color':'#'+color+' !important'});

	$('.nav-bar').css('border','1px solid #'+color);
	$('.aside-nav_item').css('border-bottom','1px solid #'+color);
	$('.logo-item').css('border','1px solid #'+color);
	$('.submenu').css('background','#'+bg);
	$('.btn-w-arrow').css('background','#'+bg);
	$('.logo-item').css('background','#'+bg);

	setCookie(1, 'theme_type_color', color);
	setCookie(1, 'theme_type_bg', bg);
	setCookie(1, 'theme_type_sheme', col);
}

$(function(){
$.post( location.origin+"/light/light.php",{},function(data){
    $('body').prepend(data);
});
})
