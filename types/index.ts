export type Gridlayout = {
  id: string;
  name: string;
  shape?: "rect" | "heart" | "clover" | "hexagon" | "cricle";
  row: number;
  cols: number;
  layout: number[][];
};
export type Template = {
  id: string;
  name: string;
  image: string;
  placeholders: { x: number; y: number; width: number; height: number }[];
};
export type DesignOption = {
  id: string;
  name: string;
  icon: string;
};
