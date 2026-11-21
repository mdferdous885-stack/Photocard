function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('১৬ ডিসেম্বর ফটো কার্ড - FKL Spinning Ltd.')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}
