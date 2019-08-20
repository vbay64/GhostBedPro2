
(function(){
    document.addEventListener("zibbyjs-init", function(e) {
        zibby.checkout.set(window.zibbyCart);
        zibby.checkout.load();
    });
})();
