import { nativeDemo } from "./src/demos/native.js";

(async function () {
  /** 返回主界面 */
  await genshin.returnMainUi();

  /** 原生JS代码示例 */
  await nativeDemo();
})();
