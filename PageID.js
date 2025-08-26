(function() {
  var pageId = prompt("Enter Page ID:");
  if (pageId) {
    pageId = pageId.trim();
    var newUrl = "https://mypagehere" + pageId;
    window.location.href = newUrl;
  }
})();
