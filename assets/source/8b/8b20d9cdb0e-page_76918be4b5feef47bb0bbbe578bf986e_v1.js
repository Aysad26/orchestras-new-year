
; /* Start:"a:4:{s:4:"full";s:93:"/local/templates/chaikovsky/components/bitrix/news.list/afisha-index/script.js?17822059383383";s:6:"source";s:78:"/local/templates/chaikovsky/components/bitrix/news.list/afisha-index/script.js";s:3:"min";s:0:"";s:3:"map";s:0:"";}"*/
$( function() {

	let typeId,
		answer,
		monthName,
		month,
		count;

	$("body").on("click", ".afishaLoadMore", function(e) {
		e.preventDefault();

		count = $(this).attr("data-page");

		console.log(count);

		$.ajax({
			type: "POST",
			url: "/ajax/components/bitrix/news.list/afisha-index/template.php",
			data: {
				count: count
			},
			success: function(data) {
				$("#afisha-list").html(data);
			}
		});
	});

	$("body").on("click", ".select-type .custom-select_item", function() {
		month = $(".select-month").find(".custom-select_item.active").data("month");
		typeId = $(this).data("id");
		name = $(this).text();
		monthName = $(".select-month").find(".custom-select_item.active").text();
		
		console.log(month);
		$.ajax({
			type: "POST",
			url: "/ajax/components/bitrix/news.list/afisha-index/template.php",
			data: {
				id: typeId,
				name: name,
				month: month,
				monthName: monthName
			},
			success: function(data) {
				$("#afisha-list").html(data);
				if (window.innerWidth >= 769) {
				  // createCalendar();
				} else {
				  var sliderCalendarMob = new Swiper(".slider-calendar", {
				    spaceBetween: 0,
				    slidesPerView: 4,
				    speed: 600,
				    direction: 'vertical',
				    navigation: {
				      nextEl: ".slider-calendar_next",
				      prevEl: ".slider-calendar_prev"
				    }
				  });
				}
			}
		});
	});

	$("body").on("click", ".select-month .custom-select_item", function() {
		month = $(this).data("month");
		monthName = $(this).text();
		typeId = $(".select-type").find(".custom-select_item.active").data("id");
		name = $(".select-type").find(".custom-select_item.active").text();
		$.ajax({
			type: "POST",
			url: "/ajax/components/bitrix/news.list/afisha-index/template.php",
			data: {
				name: name,
				month: month,
				id: typeId,
				monthName: monthName
			},
			success: function(data) {
				$("#afisha-list").html(data);
				if (window.innerWidth >= 769) {
				  // createCalendar();
				} else {
				  var sliderCalendarMob = new Swiper(".slider-calendar", {
				    spaceBetween: 0,
				    slidesPerView: 4,
				    speed: 600,
				    direction: 'vertical',
				    navigation: {
				      nextEl: ".slider-calendar_next",
				      prevEl: ".slider-calendar_prev"
				    }
				  });
				}
			}
		});
	});

	$("body").on("click", "#clean", function() {
		$.ajax({
			type: "POST",
			url: "/ajax/components/bitrix/news.list/afisha-index/template.php",
			data: {
				name: "",
				month: "",
				id: "",
				monthName: ""
			},
			success: function(data) {
				$("#afisha-list").html(data);
				if (window.innerWidth >= 769) {
				  // createCalendar();
				} else {
				  var sliderCalendarMob = new Swiper(".slider-calendar", {
				    spaceBetween: 0,
				    slidesPerView: 4,
				    speed: 600,
				    direction: 'vertical',
				    navigation: {
				      nextEl: ".slider-calendar_next",
				      prevEl: ".slider-calendar_prev"
				    }
				  });
				}
			}
		});
	});

	$("body").on("click", ".custom-select", function() {
		$(this).toggleClass("active");
	});



	// Чтобы не дергать фронта на комментирование кода, который мешает фильтру
	$("#clean").trigger("click");

});
/* End */
;; /* /local/templates/chaikovsky/components/bitrix/news.list/afisha-index/script.js?17822059383383*/
