(function () {
  var shareCopy = document.getElementById('share-copy');
  var shareNative = document.getElementById('share-native');
  var shareUrl = document.getElementById('share-url');
  var shareStatus = document.getElementById('share-status');
  if (shareUrl && shareStatus && shareCopy) {
    shareCopy.hidden = false;
    shareCopy.addEventListener('click', async function () {
      try {
        await navigator.clipboard.writeText(shareUrl.value);
        shareStatus.textContent = '官网地址已复制。';
      } catch (error) {
        shareUrl.focus();
        shareUrl.select();
        shareStatus.textContent = '已选中官网地址，请手动复制。';
      }
    });
  }
  if (shareUrl && shareStatus && shareNative && navigator.share) {
    shareNative.hidden = false;
    shareNative.addEventListener('click', function () {
      shareStatus.textContent = '';
      navigator.share({ title: document.title, url: shareUrl.value })
        .catch(function (error) {
          if (error.name !== 'AbortError') shareStatus.textContent = '系统分享不可用，请复制官网地址或下载二维码卡片。';
        });
    });
  }

})();
