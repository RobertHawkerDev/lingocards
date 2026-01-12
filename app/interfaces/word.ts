import IWordTerm from "./word-term";

export default interface IWord {
  id: string;
  word: string;
  icon_png: string;
  icon_svg: string;
  word_terms: IWordTerm[];
}
