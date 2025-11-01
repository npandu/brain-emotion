// Small ambient types if needed for importing SVGs or other assets later.
declare module "*.svg" {
  const content: string;
  export default content;
}