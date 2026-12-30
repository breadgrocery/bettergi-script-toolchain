(async function () {
  /** 返回主界面 */
  await genshin.returnMainUi();

  /** 在这里编写您的脚本逻辑 */
  if (settings.welcome && settings.username) {
    log.info("你好，{username}！", settings.username);
  }
})();
