// Глобальные объявления типов для решения проблем со строгой проверкой TypeScript
declare global {
  type Boolean = boolean;
  type Number = number;
  type Object = Record<string, any>;
  type CallableFunction = (...args: any[]) => any;
  type NewableFunction = new (...args: any[]) => any;
  type IArguments = {
    [index: number]: any;
    length: number;
    callee: Function;
  };
}

export {};
