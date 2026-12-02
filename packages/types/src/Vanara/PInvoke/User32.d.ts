import type { ClrEnum, ClrHostType, ClrObject } from "../../Microsoft/ClearScript";
import type { DrawingSize } from "../../System/Drawing/Pen";

/** `Vanara.PInvoke.SIZE` */
export interface VanaraSize extends ClrObject {
  cx: number;
  cy: number;
  width: number;
  height: number;
  readonly isEmpty: boolean;
  toSize(): DrawingSize;
}

/** `Vanara.PInvoke.POINT` */
export interface VanaraPoint extends ClrObject {
  x: number;
  y: number;
  readonly isEmpty: boolean;
  /**
   * 按坐标增量平移
   * @param dx X 轴偏移量
   * @param dy Y 轴偏移量
   */
  offset(dx: number, dy: number): void;
  /**
   * 按点偏移平移
   * @param p 偏移点
   */
  offset(p: VanaraPoint): void;
}

/** `Vanara.PInvoke.RECT` */
export interface VanaraRect extends ClrObject {
  left: number;
  top: number;
  right: number;
  bottom: number;
  x: number;
  y: number;
  width: number;
  height: number;
  location: VanaraPoint;
  size: VanaraSize;
  readonly isEmpty: boolean;
}

/** `Vanara.PInvoke.User32.VK` 虚拟键枚举值 */
export type User32VK = ClrEnum<"Vanara.PInvoke.User32.VK">;

/** `Vanara.PInvoke.User32.VK` 静态成员（非默认全局对象，脚本按键请传 `KeyCode` 字符串） */
export interface User32VKStatic extends ClrHostType<User32VK> {
  readonly VK_LBUTTON: User32VK;
  readonly VK_RBUTTON: User32VK;
  readonly VK_CANCEL: User32VK;
  readonly VK_MBUTTON: User32VK;
  readonly VK_XBUTTON1: User32VK;
  readonly VK_XBUTTON2: User32VK;
  readonly VK_BACK: User32VK;
  readonly VK_TAB: User32VK;
  readonly VK_CLEAR: User32VK;
  readonly VK_RETURN: User32VK;
  readonly VK_SHIFT: User32VK;
  readonly VK_CONTROL: User32VK;
  readonly VK_MENU: User32VK;
  readonly VK_PAUSE: User32VK;
  readonly VK_CAPITAL: User32VK;
  readonly VK_KANA: User32VK;
  readonly VK_HANGUEL: User32VK;
  readonly VK_HANGUL: User32VK;
  readonly VK_IME_ON: User32VK;
  readonly VK_JUNJA: User32VK;
  readonly VK_FINAL: User32VK;
  readonly VK_HANJA: User32VK;
  readonly VK_KANJI: User32VK;
  readonly VK_IME_OFF: User32VK;
  readonly VK_ESCAPE: User32VK;
  readonly VK_CONVERT: User32VK;
  readonly VK_NONCONVERT: User32VK;
  readonly VK_ACCEPT: User32VK;
  readonly VK_MODECHANGE: User32VK;
  readonly VK_SPACE: User32VK;
  readonly VK_PRIOR: User32VK;
  readonly VK_NEXT: User32VK;
  readonly VK_END: User32VK;
  readonly VK_HOME: User32VK;
  readonly VK_LEFT: User32VK;
  readonly VK_UP: User32VK;
  readonly VK_RIGHT: User32VK;
  readonly VK_DOWN: User32VK;
  readonly VK_SELECT: User32VK;
  readonly VK_PRINT: User32VK;
  readonly VK_EXECUTE: User32VK;
  readonly VK_SNAPSHOT: User32VK;
  readonly VK_INSERT: User32VK;
  readonly VK_DELETE: User32VK;
  readonly VK_HELP: User32VK;
  readonly VK_0: User32VK;
  readonly VK_1: User32VK;
  readonly VK_2: User32VK;
  readonly VK_3: User32VK;
  readonly VK_4: User32VK;
  readonly VK_5: User32VK;
  readonly VK_6: User32VK;
  readonly VK_7: User32VK;
  readonly VK_8: User32VK;
  readonly VK_9: User32VK;
  readonly VK_A: User32VK;
  readonly VK_B: User32VK;
  readonly VK_C: User32VK;
  readonly VK_D: User32VK;
  readonly VK_E: User32VK;
  readonly VK_F: User32VK;
  readonly VK_G: User32VK;
  readonly VK_H: User32VK;
  readonly VK_I: User32VK;
  readonly VK_J: User32VK;
  readonly VK_K: User32VK;
  readonly VK_L: User32VK;
  readonly VK_M: User32VK;
  readonly VK_N: User32VK;
  readonly VK_O: User32VK;
  readonly VK_P: User32VK;
  readonly VK_Q: User32VK;
  readonly VK_R: User32VK;
  readonly VK_S: User32VK;
  readonly VK_T: User32VK;
  readonly VK_U: User32VK;
  readonly VK_V: User32VK;
  readonly VK_W: User32VK;
  readonly VK_X: User32VK;
  readonly VK_Y: User32VK;
  readonly VK_Z: User32VK;
  readonly VK_LWIN: User32VK;
  readonly VK_RWIN: User32VK;
  readonly VK_APPS: User32VK;
  readonly VK_SLEEP: User32VK;
  readonly VK_NUMPAD0: User32VK;
  readonly VK_NUMPAD1: User32VK;
  readonly VK_NUMPAD2: User32VK;
  readonly VK_NUMPAD3: User32VK;
  readonly VK_NUMPAD4: User32VK;
  readonly VK_NUMPAD5: User32VK;
  readonly VK_NUMPAD6: User32VK;
  readonly VK_NUMPAD7: User32VK;
  readonly VK_NUMPAD8: User32VK;
  readonly VK_NUMPAD9: User32VK;
  readonly VK_MULTIPLY: User32VK;
  readonly VK_ADD: User32VK;
  readonly VK_SEPARATOR: User32VK;
  readonly VK_SUBTRACT: User32VK;
  readonly VK_DECIMAL: User32VK;
  readonly VK_DIVIDE: User32VK;
  readonly VK_F1: User32VK;
  readonly VK_F2: User32VK;
  readonly VK_F3: User32VK;
  readonly VK_F4: User32VK;
  readonly VK_F5: User32VK;
  readonly VK_F6: User32VK;
  readonly VK_F7: User32VK;
  readonly VK_F8: User32VK;
  readonly VK_F9: User32VK;
  readonly VK_F10: User32VK;
  readonly VK_F11: User32VK;
  readonly VK_F12: User32VK;
  readonly VK_F13: User32VK;
  readonly VK_F14: User32VK;
  readonly VK_F15: User32VK;
  readonly VK_F16: User32VK;
  readonly VK_F17: User32VK;
  readonly VK_F18: User32VK;
  readonly VK_F19: User32VK;
  readonly VK_F20: User32VK;
  readonly VK_F21: User32VK;
  readonly VK_F22: User32VK;
  readonly VK_F23: User32VK;
  readonly VK_F24: User32VK;
  readonly VK_NUMLOCK: User32VK;
  readonly VK_SCROLL: User32VK;
  readonly VK_OEM_NEC_EQUAL: User32VK;
  readonly VK_OEM_FJ_JISHO: User32VK;
  readonly VK_OEM_FJ_MASSHOU: User32VK;
  readonly VK_OEM_FJ_TOUROKU: User32VK;
  readonly VK_OEM_FJ_LOYA: User32VK;
  readonly VK_OEM_FJ_ROYA: User32VK;
  readonly VK_LSHIFT: User32VK;
  readonly VK_RSHIFT: User32VK;
  readonly VK_LCONTROL: User32VK;
  readonly VK_RCONTROL: User32VK;
  readonly VK_LMENU: User32VK;
  readonly VK_RMENU: User32VK;
  readonly VK_BROWSER_BACK: User32VK;
  readonly VK_BROWSER_FORWARD: User32VK;
  readonly VK_BROWSER_REFRESH: User32VK;
  readonly VK_BROWSER_STOP: User32VK;
  readonly VK_BROWSER_SEARCH: User32VK;
  readonly VK_BROWSER_FAVORITES: User32VK;
  readonly VK_BROWSER_HOME: User32VK;
  readonly VK_VOLUME_MUTE: User32VK;
  readonly VK_VOLUME_DOWN: User32VK;
  readonly VK_VOLUME_UP: User32VK;
  readonly VK_MEDIA_NEXT_TRACK: User32VK;
  readonly VK_MEDIA_PREV_TRACK: User32VK;
  readonly VK_MEDIA_STOP: User32VK;
  readonly VK_MEDIA_PLAY_PAUSE: User32VK;
  readonly VK_LAUNCH_MAIL: User32VK;
  readonly VK_LAUNCH_MEDIA_SELECT: User32VK;
  readonly VK_LAUNCH_APP1: User32VK;
  readonly VK_LAUNCH_APP2: User32VK;
  readonly VK_OEM_1: User32VK;
  readonly VK_OEM_PLUS: User32VK;
  readonly VK_OEM_COMMA: User32VK;
  readonly VK_OEM_MINUS: User32VK;
  readonly VK_OEM_PERIOD: User32VK;
  readonly VK_OEM_2: User32VK;
  readonly VK_OEM_3: User32VK;
  readonly VK_GAMEPAD_A: User32VK;
  readonly VK_GAMEPAD_B: User32VK;
  readonly VK_GAMEPAD_X: User32VK;
  readonly VK_GAMEPAD_Y: User32VK;
  readonly VK_GAMEPAD_RIGHT_SHOULDER: User32VK;
  readonly VK_GAMEPAD_LEFT_SHOULDER: User32VK;
  readonly VK_GAMEPAD_LEFT_TRIGGER: User32VK;
  readonly VK_GAMEPAD_RIGHT_TRIGGER: User32VK;
  readonly VK_GAMEPAD_DPAD_UP: User32VK;
  readonly VK_GAMEPAD_DPAD_DOWN: User32VK;
  readonly VK_GAMEPAD_DPAD_LEFT: User32VK;
  readonly VK_GAMEPAD_DPAD_RIGHT: User32VK;
  readonly VK_GAMEPAD_MENU: User32VK;
  readonly VK_GAMEPAD_VIEW: User32VK;
  readonly VK_GAMEPAD_LEFT_THUMBSTICK_BUTTON: User32VK;
  readonly VK_GAMEPAD_RIGHT_THUMBSTICK_BUTTON: User32VK;
  readonly VK_GAMEPAD_LEFT_THUMBSTICK_UP: User32VK;
  readonly VK_GAMEPAD_LEFT_THUMBSTICK_DOWN: User32VK;
  readonly VK_GAMEPAD_LEFT_THUMBSTICK_RIGHT: User32VK;
  readonly VK_GAMEPAD_LEFT_THUMBSTICK_LEFT: User32VK;
  readonly VK_GAMEPAD_RIGHT_THUMBSTICK_UP: User32VK;
  readonly VK_GAMEPAD_RIGHT_THUMBSTICK_DOWN: User32VK;
  readonly VK_GAMEPAD_RIGHT_THUMBSTICK_RIGHT: User32VK;
  readonly VK_GAMEPAD_RIGHT_THUMBSTICK_LEFT: User32VK;
  readonly VK_OEM_4: User32VK;
  readonly VK_OEM_5: User32VK;
  readonly VK_OEM_6: User32VK;
  readonly VK_OEM_7: User32VK;
  readonly VK_OEM_8: User32VK;
  readonly VK_OEM_AX: User32VK;
  readonly VK_OEM_102: User32VK;
  readonly VK_PROCESSKEY: User32VK;
  readonly VK_ICO_CLEAR: User32VK;
  readonly VK_PACKET: User32VK;
  readonly VK_OEM_RESET: User32VK;
  readonly VK_OEM_JUMP: User32VK;
  readonly VK_OEM_PA1: User32VK;
  readonly VK_OEM_PA2: User32VK;
  readonly VK_OEM_PA3: User32VK;
  readonly VK_OEM_WSCTRL: User32VK;
  readonly VK_OEM_CUSEL: User32VK;
  readonly VK_OEM_ATTN: User32VK;
  readonly VK_OEM_FINISH: User32VK;
  readonly VK_OEM_COPY: User32VK;
  readonly VK_OEM_AUTO: User32VK;
  readonly VK_OEM_ENLW: User32VK;
  readonly VK_OEM_BACKTAB: User32VK;
  readonly VK_ATTN: User32VK;
  readonly VK_CRSEL: User32VK;
  readonly VK_EXSEL: User32VK;
  readonly VK_EREOF: User32VK;
  readonly VK_PLAY: User32VK;
  readonly VK_ZOOM: User32VK;
  readonly VK_NONAME: User32VK;
  readonly VK_PA1: User32VK;
  readonly VK_OEM_CLEAR: User32VK;
}
