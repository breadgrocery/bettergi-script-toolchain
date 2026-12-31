import { type BuildOptions, build, watch } from "rolldown";
import { ConfigManager } from "./config/index.js";
import CodeFormatter from "./plugins/code-formatter.js";
import FileWatcher from "./plugins/file-watcher.js";
import AssetsLoader from "./plugins/loaders/assets-loader.js";
import ImageMatLoader from "./plugins/loaders/image-mat-loader.js";
import JSONLoader from "./plugins/loaders/json-loader.js";
import TextLoader from "./plugins/loaders/text-loader.js";
import PostBuildProcessor from "./plugins/post-build-processor.js";

(async () => {
  const manager = await ConfigManager.create();
  const { config } = manager.configData;

  // 配置构建选项
  const buildOptions: BuildOptions = {
    /******************************** 输入选项 ********************************/
    input: config.main,
    plugins: [
      // loaders
      AssetsLoader(manager), // 资源文件加载器
      TextLoader(), // 文本文件加载器
      JSONLoader(), // JSON 文件加载器
      ImageMatLoader(manager), // 图像文件加载器
      // build pipeline
      CodeFormatter(), // 代码格式化
      FileWatcher(manager), // 监听文件变更
      PostBuildProcessor(manager) // 构建后处理
    ],
    treeshake: config.treeshake,
    optimization: {
      inlineConst: false
    },
    checks: {
      couldNotCleanDirectory: false,
      bundlerTimings: false
    },
    tsconfig: true,
    /******************************** 输出选项 ********************************/
    output: {
      dir: config.outDir,
      format: "esm",
      sourcemap: false,
      banner: ({ isEntry }) => (isEntry ? config.banner : ""),
      chunkFileNames: "libs/[name].js",
      sanitizeFileName(name) {
        return name
          .replace(/[\u0000-\u001F\u007F]/g, "_")
          .replace(/["#$%&*,:;<=>?\[\]^`{|}]/g, "_");
      },
      minify: config.minify,
      codeSplitting: config.codeSplitting ? config.manualCodeSplitting : false,
      comments: {
        legal: !config.minify,
        annotation: false,
        jsdoc: !config.minify
      },
      preserveModules: false, // 不保留原始模块结构
      topLevelVar: false, // ESM 顶层不使用 var 声明
      minifyInternalExports: false, // 禁用导出重命名
      cleanDir: true, // 清理输出目录
      keepNames: false // 不注入 __name 运行时辅助函数
    }
  };

  // 根据命令行参数决定是否启用监听模式
  if (process.argv.includes("--watch")) {
    const watcher = watch({
      ...buildOptions,
      watch: {
        buildDelay: 500 // 防抖
      }
    });
    watcher.on("event", async event => {
      if (event.code === "START") {
        console.info("👀 Watching for changes...");
      } else if (event.code === "BUNDLE_END") {
        await event.result.close();
      } else if (event.code === "ERROR") {
        console.error(event.error);
        await event.result.close();
      }
    });

    const shutdown = async () => {
      await watcher.close();
      process.exit(0);
    };
    process.once("SIGINT", shutdown);
    process.once("SIGTERM", shutdown);
  } else {
    await build(buildOptions);
    console.info("✅ Build completed.");
  }
})();
