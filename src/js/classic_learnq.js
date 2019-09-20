var title = $('h1.gpillow-hreg.gpillow-title2').html();
var itemId = $('#mattress-size :selected').text().toLowerCase();
var price = $('#dprice').html();
var discount = $('#discount').html();
var url = $(location).attr('href');

var rgularprice = $('#dprice-linethru').html();
var _learnq = _learnq || [];

_learnq.push(['track', 'Viewed Product', {
  Title: title,
  ItemId: itemId,
  Url: url,
  Metadata: {
    Price: price,
    DiscountAmount: discount,
    RegularPrice: rgularprice
  }
}]);
