(function() {
  var pageId = prompt("Enter Page ID:");
  if (pageId) {
    pageId = pageId.trim();
    var newUrl = "https://iq-dist-2.com/d/r/" + pageId;
    window.location.href = newUrl;
  }
})();
