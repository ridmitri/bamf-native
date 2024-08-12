import data from "@/data.json";
import { clone } from "remeda";

export type Entity = {
  id: string;
  checkId: string | null;
  question: string;
  options: string[];
  correct: number;
};

const getInitialData = () => clone(data) as Entity[];

export default getInitialData;
